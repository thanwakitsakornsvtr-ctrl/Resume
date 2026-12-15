import { useId, useMemo } from 'react'
import { useContent } from '../hooks/useContent'
import {
  buildEdgeGeometry,
  edgePalette,
  estimatePillWidth,
  getEdgeKind,
  getNodeRect,
} from '../lib/architectureGeometry'
import type {
  ArchEdge,
  ArchEdgeKind,
  ArchNode,
  ProjectArchitecture,
} from '../types/content'
import type { Locale } from '../store/useLocaleStore'

interface ComputedEdge {
  edge: ArchEdge
  kind: ArchEdgeKind
  geometry: { path: string; midX: number; midY: number }
  isConnected: boolean
  isHighlighted: boolean
}

function getNodeDotFill(tone: ArchNode['tone']) {
  if (tone === 'client') return 'var(--text-primary)'
  if (tone === 'data') return 'var(--text-muted)'
  return 'var(--accent-primary)'
}

function ArchMarkerPair({
  endId,
  startId,
  color,
}: {
  endId: string
  startId: string
  color: string
}) {
  return (
    <g>
      <marker
        id={endId}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6.5"
        markerHeight="6.5"
        orient="auto"
      >
        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={color} />
      </marker>
      <marker
        id={startId}
        viewBox="0 0 10 10"
        refX="1.5"
        refY="5"
        markerWidth="6.5"
        markerHeight="6.5"
        orient="auto"
      >
        <path d="M 9 1.5 L 1.5 5 L 9 8.5 z" fill={color} />
      </marker>
    </g>
  )
}

function ArchNodeItem({
  node,
  locale,
  isSelected,
  isActive,
  isNeighbor,
  onHoverNode,
  onTogglePinNode,
}: {
  node: ArchNode
  locale: Locale
  isSelected: boolean
  isActive: boolean
  isNeighbor: boolean
  onHoverNode: (id: string | null) => void
  onTogglePinNode: (id: string) => void
}) {
  const { x, y, w, h } = getNodeRect(node)
  const isCore = node.tone === 'core'
  const subText = node.sublabel[locale]
  const cls = `arch-node tone-${node.tone}${isActive ? ' is-active' : ''}${
    !isNeighbor ? ' is-dimmed' : ''
  }`

  function handleKeyDown(event: React.KeyboardEvent<SVGGElement>) {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    onTogglePinNode(node.id)
  }

  return (
    <g
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      aria-label={`${node.label}: ${subText}`}
      transform={`translate(${x}, ${y})`}
      className={cls}
      onMouseEnter={() => onHoverNode(node.id)}
      onMouseLeave={() => onHoverNode(null)}
      onFocus={() => onHoverNode(node.id)}
      onBlur={() => onHoverNode(null)}
      onClick={() => onTogglePinNode(node.id)}
      onKeyDown={handleKeyDown}
    >
      <rect x="0" y="0" width={w} height={h} rx="10" className="arch-node-box" />
      {node.badge && (
        <text
          x="14"
          y="20"
          className="arch-node-badge"
          fill={isCore ? 'var(--text-muted-on-dark)' : 'var(--accent-primary)'}
        >
          {node.badge}
        </text>
      )}
      <circle cx={w - 14} cy="16" r="3.2" fill={getNodeDotFill(node.tone)} />
      <text
        x="14"
        y="39"
        className="arch-node-title"
        fill={isCore ? 'var(--text-on-dark)' : 'var(--text-primary)'}
      >
        {node.label}
      </text>
      <text
        x="14"
        y="57"
        className="arch-node-sub"
        fill={isCore ? 'var(--text-muted-on-dark)' : 'var(--text-secondary)'}
      >
        {subText}
      </text>
    </g>
  )
}

function ArchEdgeLabel({
  item,
  locale,
}: {
  item: ComputedEdge
  locale: Locale
}) {
  const palette = edgePalette[item.kind]
  const labelText = item.edge.label[locale]
  const pillW = estimatePillWidth(labelText)
  const pillH = 22
  const cls = `arch-edge-pill${item.isHighlighted ? ' is-active' : ''}${
    !item.isConnected ? ' is-dimmed' : ''
  }`

  return (
    <g
      transform={`translate(${item.geometry.midX}, ${item.geometry.midY})`}
      className={cls}
    >
      <rect
        x={-pillW / 2}
        y={-pillH / 2}
        width={pillW}
        height={pillH}
        rx="6"
        fill={item.isHighlighted ? 'var(--accent-surface)' : palette.pillBg}
        stroke={item.isHighlighted ? 'var(--accent-primary)' : palette.pillBorder}
        strokeWidth={item.isHighlighted ? 1.5 : 1}
      />
      <text
        textAnchor="middle"
        dominantBaseline="central"
        className="arch-edge-label"
        fill={item.isHighlighted ? 'var(--accent-primary)' : palette.pillText}
      >
        {labelText}
      </text>
    </g>
  )
}

export function ArchitectureSvg({
  architecture,
  activeNodeId,
  pinnedNodeId,
  onHoverNode,
  onTogglePinNode,
}: {
  architecture: ProjectArchitecture
  activeNodeId: string | null
  pinnedNodeId: string | null
  onHoverNode: (id: string | null) => void
  onTogglePinNode: (id: string) => void
}) {
  const { locale } = useContent()
  const rawUid = useId().replace(/:/g, '')
  const gridId = `arch-grid-${rawUid}`

  const markerIds = {
    request: { end: `arch-end-req-${rawUid}`, start: `arch-start-req-${rawUid}` },
    data: { end: `arch-end-data-${rawUid}`, start: `arch-start-data-${rawUid}` },
    infra: { end: `arch-end-infra-${rawUid}`, start: `arch-start-infra-${rawUid}` },
    active: { end: `arch-end-active-${rawUid}`, start: `arch-start-active-${rawUid}` },
  } as const

  const width = architecture.width ?? 960
  const height = architecture.height ?? 440

  const nodeMap = useMemo(() => {
    const map = new Map<string, ArchNode>()
    for (const node of architecture.nodes) map.set(node.id, node)
    return map
  }, [architecture.nodes])

  const connectedNodeIds = useMemo(() => {
    const set = new Set<string>()
    if (!activeNodeId) return set
    set.add(activeNodeId)
    for (const edge of architecture.edges) {
      if (edge.from === activeNodeId) set.add(edge.to)
      if (edge.to === activeNodeId) set.add(edge.from)
    }
    return set
  }, [activeNodeId, architecture.edges])

  const computedEdges = useMemo<ComputedEdge[]>(() => {
    const items: ComputedEdge[] = []
    for (const edge of architecture.edges) {
      const from = nodeMap.get(edge.from)
      const to = nodeMap.get(edge.to)
      if (!from || !to) continue
      const isMatch = edge.from === activeNodeId || edge.to === activeNodeId
      items.push({
        edge,
        kind: getEdgeKind(edge),
        geometry: buildEdgeGeometry(edge, from, to),
        isConnected: !activeNodeId || isMatch,
        isHighlighted: Boolean(activeNodeId) && isMatch,
      })
    }
    return items
  }, [activeNodeId, architecture.edges, nodeMap])

  const markerDefs: Array<{ key: keyof typeof markerIds; color: string }> = [
    { key: 'request', color: edgePalette.request.stroke },
    { key: 'data', color: edgePalette.data.stroke },
    { key: 'infra', color: edgePalette.infra.stroke },
    { key: 'active', color: 'var(--accent-primary)' },
  ]

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="project-arch-svg"
      role="img"
      aria-label={architecture.caption[locale]}
    >
      <defs>
        <pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse">
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth="0.75"
          />
        </pattern>
        {markerDefs.map(({ key, color }) => (
          <ArchMarkerPair
            key={key}
            endId={markerIds[key].end}
            startId={markerIds[key].start}
            color={color}
          />
        ))}
      </defs>

      <rect width={width} height={height} fill="var(--bg-canvas)" rx="10" />
      <rect width={width} height={height} fill={`url(#${gridId})`} rx="10" />

      <g className="project-arch-paths">
        {computedEdges.map((item) => {
          const stroke = item.isHighlighted
            ? 'var(--accent-primary)'
            : edgePalette[item.kind].stroke
          const markers = item.isHighlighted
            ? markerIds.active
            : markerIds[item.kind]
          return (
            <path
              key={item.edge.id}
              d={item.geometry.path}
              fill="none"
              className={`arch-edge-path${item.isHighlighted ? ' is-active' : ''}${
                !item.isConnected ? ' is-dimmed' : ''
              }`}
              stroke={stroke}
              strokeWidth={item.isHighlighted ? 2.2 : 1.5}
              strokeDasharray={item.edge.style === 'dashed' ? '5 4' : undefined}
              markerEnd={`url(#${markers.end})`}
              markerStart={
                item.edge.bidirectional ? `url(#${markers.start})` : undefined
              }
            />
          )
        })}
      </g>

      <g className="project-arch-nodes">
        {architecture.nodes.map((node) => (
          <ArchNodeItem
            key={node.id}
            node={node}
            locale={locale}
            isSelected={pinnedNodeId === node.id}
            isActive={activeNodeId === node.id}
            isNeighbor={!activeNodeId || connectedNodeIds.has(node.id)}
            onHoverNode={onHoverNode}
            onTogglePinNode={onTogglePinNode}
          />
        ))}
      </g>

      <g className="project-arch-labels" aria-hidden="true">
        {computedEdges.map((item) => (
          <ArchEdgeLabel
            key={`${item.edge.id}-label`}
            item={item}
            locale={locale}
          />
        ))}
      </g>
    </svg>
  )
}
