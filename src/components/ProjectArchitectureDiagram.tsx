import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from 'react'
import { ArrowRight, Maximize2, Minimize2, X } from 'lucide-react'
import { useContent } from '../hooks/useContent'
import type {
  ArchEdge,
  ArchNode,
  ArchSide,
  ProjectArchitecture,
} from '../types/content'
import './screenshot-viewer.css'
import './project-architecture.css'

const DEFAULT_NODE_WIDTH = 182
const DEFAULT_NODE_HEIGHT = 68

interface Point {
  x: number
  y: number
}

function getNodeRect(node: ArchNode) {
  return {
    x: node.x,
    y: node.y,
    w: node.width ?? DEFAULT_NODE_WIDTH,
    h: node.height ?? DEFAULT_NODE_HEIGHT,
  }
}

function inferSides(from: ArchNode, to: ArchNode): [ArchSide, ArchSide] {
  const f = getNodeRect(from)
  const t = getNodeRect(to)
  const dx = t.x + t.w / 2 - (f.x + f.w / 2)
  const dy = t.y + t.h / 2 - (f.y + f.h / 2)
  if (Math.abs(dx) >= Math.abs(dy)) {
    return dx >= 0 ? ['right', 'left'] : ['left', 'right']
  }
  return dy >= 0 ? ['bottom', 'top'] : ['top', 'bottom']
}

function getAnchor(node: ArchNode, side: ArchSide): Point {
  const { x, y, w, h } = getNodeRect(node)
  switch (side) {
    case 'top':
      return { x: x + w / 2, y }
    case 'right':
      return { x: x + w, y: y + h / 2 }
    case 'bottom':
      return { x: x + w / 2, y: y + h }
    case 'left':
      return { x, y: y + h / 2 }
  }
}

function sideVector(side: ArchSide): Point {
  switch (side) {
    case 'top':
      return { x: 0, y: -1 }
    case 'right':
      return { x: 1, y: 0 }
    case 'bottom':
      return { x: 0, y: 1 }
    case 'left':
      return { x: -1, y: 0 }
  }
}

function buildEdgeGeometry(edge: ArchEdge, from: ArchNode, to: ArchNode) {
  const [inferredFrom, inferredTo] = inferSides(from, to)
  const fromSide = edge.fromSide ?? inferredFrom
  const toSide = edge.toSide ?? inferredTo

  const p0 = getAnchor(from, fromSide)
  const p3 = getAnchor(to, toSide)
  const dx = p3.x - p0.x
  const dy = p3.y - p0.y
  const dist = Math.hypot(dx, dy) || 1
  const tension = Math.max(36, Math.min(92, dist * 0.42))

  const vFrom = sideVector(fromSide)
  const vTo = sideVector(toSide)
  const curveOffset = edge.curve ?? 0
  // Perpendicular unit vector for optional curve separation
  const nx = -dy / dist
  const ny = dx / dist

  const c1: Point = {
    x: p0.x + vFrom.x * tension + nx * curveOffset,
    y: p0.y + vFrom.y * tension + ny * curveOffset,
  }
  const c2: Point = {
    x: p3.x + vTo.x * tension + nx * curveOffset,
    y: p3.y + vTo.y * tension + ny * curveOffset,
  }

  const path = `M ${p0.x} ${p0.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${p3.x} ${p3.y}`
  // Exact cubic Bezier midpoint at t = 0.5
  const midX = 0.125 * p0.x + 0.375 * c1.x + 0.375 * c2.x + 0.125 * p3.x
  const midY = 0.125 * p0.y + 0.375 * c1.y + 0.375 * c2.y + 0.125 * p3.y

  return { path, midX, midY }
}

function estimatePillWidth(text: string) {
  let units = 0
  for (const ch of text) {
    // Thai base/vowels tend to be slightly wider than narrow Latin glyphs
    units += /[\u0E00-\u0E7F]/.test(ch) ? 6.4 : 5.7
  }
  return Math.max(58, Math.ceil(units + 16))
}

function ArchitectureSvg({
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
  const arrowId = `arch-arrow-${rawUid}`
  const arrowActiveId = `arch-arrow-active-${rawUid}`
  const arrowStartId = `arch-arrow-start-${rawUid}`
  const arrowStartActiveId = `arch-arrow-start-active-${rawUid}`

  const width = architecture.width ?? 760
  const height = architecture.height ?? 420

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

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="project-arch-svg"
      role="img"
      aria-label={architecture.caption[locale]}
    >
      <defs>
        <pattern
          id={gridId}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="#e8eaef"
            strokeWidth="0.75"
          />
        </pattern>
        <marker
          id={arrowId}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#7c818f" />
        </marker>
        <marker
          id={arrowActiveId}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto"
        >
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#b88a28" />
        </marker>
        <marker
          id={arrowStartId}
          viewBox="0 0 10 10"
          refX="1.5"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto"
        >
          <path d="M 9 1.5 L 1.5 5 L 9 8.5 z" fill="#7c818f" />
        </marker>
        <marker
          id={arrowStartActiveId}
          viewBox="0 0 10 10"
          refX="1.5"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto"
        >
          <path d="M 9 1.5 L 1.5 5 L 9 8.5 z" fill="#b88a28" />
        </marker>
      </defs>

      <rect width={width} height={height} fill="#fafafc" rx="12" />
      <rect width={width} height={height} fill={`url(#${gridId})`} rx="12" />

      {/* Relationship lines */}
      <g className="project-arch-edges">
        {architecture.edges.map((edge) => {
          const from = nodeMap.get(edge.from)
          const to = nodeMap.get(edge.to)
          if (!from || !to) return null
          const { path, midX, midY } = buildEdgeGeometry(edge, from, to)
          const isConnected =
            !activeNodeId ||
            edge.from === activeNodeId ||
            edge.to === activeNodeId
          const isHighlighted =
            Boolean(activeNodeId) &&
            (edge.from === activeNodeId || edge.to === activeNodeId)

          const labelText = edge.label[locale]
          const pillW = estimatePillWidth(labelText)
          const pillH = 20

          return (
            <g
              key={edge.id}
              className={`arch-edge${isHighlighted ? ' is-active' : ''}${
                !isConnected ? ' is-dimmed' : ''
              }`}
            >
              <path
                d={path}
                fill="none"
                className="arch-edge-path"
                stroke={isHighlighted ? '#c59b38' : '#8b909e'}
                strokeWidth={isHighlighted ? 2.1 : 1.45}
                strokeDasharray={edge.style === 'dashed' ? '5 4' : undefined}
                markerEnd={`url(#${isHighlighted ? arrowActiveId : arrowId})`}
                markerStart={
                  edge.bidirectional
                    ? `url(#${isHighlighted ? arrowStartActiveId : arrowStartId})`
                    : undefined
                }
              />
              <g transform={`translate(${midX}, ${midY})`}>
                <rect
                  x={-pillW / 2}
                  y={-pillH / 2}
                  width={pillW}
                  height={pillH}
                  rx="10"
                  fill={isHighlighted ? '#faf6eb' : '#ffffff'}
                  stroke={isHighlighted ? '#c59b38' : '#d6d9e2'}
                  strokeWidth="1"
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="arch-edge-label"
                  fill={isHighlighted ? '#7c5b14' : '#4e525d'}
                >
                  {labelText}
                </text>
              </g>
            </g>
          )
        })}
      </g>

      {/* Architecture nodes */}
      <g className="project-arch-nodes">
        {architecture.nodes.map((node) => {
          const { x, y, w, h } = getNodeRect(node)
          const isSelected = pinnedNodeId === node.id
          const isActive = activeNodeId === node.id
          const isNeighbor = !activeNodeId || connectedNodeIds.has(node.id)
          const isCore = node.tone === 'core'
          const subText = node.sublabel[locale]

          return (
            <g
              key={node.id}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              aria-label={`${node.label}: ${subText}`}
              transform={`translate(${x}, ${y})`}
              className={`arch-node tone-${node.tone}${
                isActive ? ' is-active' : ''
              }${!isNeighbor ? ' is-dimmed' : ''}`}
              onMouseEnter={() => onHoverNode(node.id)}
              onMouseLeave={() => onHoverNode(null)}
              onFocus={() => onHoverNode(node.id)}
              onBlur={() => onHoverNode(null)}
              onClick={() => onTogglePinNode(node.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  onTogglePinNode(node.id)
                }
              }}
            >
              <rect
                x="0"
                y="0"
                width={w}
                height={h}
                rx="13"
                className="arch-node-box"
              />
              {node.badge && (
                <text
                  x="13"
                  y="19"
                  className="arch-node-badge"
                  fill={isCore ? '#dfc070' : '#7c5b14'}
                >
                  {node.badge}
                </text>
              )}
              <circle
                cx={w - 15}
                cy="16"
                r="3.2"
                fill={
                  isCore
                    ? '#dfc070'
                    : node.tone === 'client'
                      ? '#111216'
                      : node.tone === 'data'
                        ? '#666b78'
                        : '#c59b38'
                }
              />
              <text
                x="13"
                y="37"
                className="arch-node-title"
                fill={isCore ? '#f7f7f9' : '#111216'}
              >
                {node.label}
              </text>
              <text
                x="13"
                y="54"
                className="arch-node-sub"
                fill={isCore ? '#b4b9c5' : '#5b606d'}
              >
                {subText}
              </text>
            </g>
          )
        })}
      </g>
    </svg>
  )
}

function ArchitectureViewerDialog({
  architecture,
  projectName,
  onDismiss,
  returnFocus,
}: {
  architecture: ProjectArchitecture
  projectName: string
  onDismiss: () => void
  returnFocus: RefObject<HTMLButtonElement | null>
}) {
  const { locale, t } = useContent()
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [pinnedId, setPinnedId] = useState<string | null>(null)

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    const trigger = returnFocus.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    element.showModal()
    return () => {
      element.close()
      document.body.style.overflow = previousOverflow
      trigger?.focus({ preventScroll: true })
    }
  }, [returnFocus])

  const activeNodeId = hoveredId ?? pinnedId

  return (
    <dialog
      ref={dialog}
      className="screenshot-viewer arch-viewer"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onDismiss()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss()
      }}
    >
      <header className="screenshot-viewer-header">
        <div>
          <p>{projectName}</p>
          <h2 id={titleId}>{t('Architecture diagram')}</h2>
        </div>
        <div className="screenshot-viewer-actions">
          <button
            type="button"
            className="screenshot-viewer-close"
            onClick={onDismiss}
            aria-label={
              locale === 'th' ? 'ย่อกลับไปยังหน้าโปรเจกต์' : 'Return to project'
            }
          >
            <Minimize2 size={18} aria-hidden="true" />
            <span>{locale === 'th' ? 'ย่อกลับ' : 'Return to page'}</span>
          </button>
        </div>
      </header>
      <div className="screenshot-viewer-canvas arch-viewer-canvas">
        <ArchitectureSvg
          architecture={architecture}
          activeNodeId={activeNodeId}
          pinnedNodeId={pinnedId}
          onHoverNode={setHoveredId}
          onTogglePinNode={(id) =>
            setPinnedId((prev) => (prev === id ? null : id))
          }
        />
      </div>
      <footer className="screenshot-viewer-footer arch-viewer-footer">
        <p>{architecture.summary[locale]}</p>
      </footer>
    </dialog>
  )
}

export function ProjectArchitectureDiagram({
  architecture,
  projectName,
}: {
  architecture: ProjectArchitecture
  projectName: string
}) {
  const { locale, t } = useContent()
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [pinnedId, setPinnedId] = useState<string | null>(null)
  const [expanded, setExpanded] = useState(false)
  const expandButton = useRef<HTMLButtonElement>(null)

  const activeNodeId = hoveredId ?? pinnedId

  const nodeLabelMap = useMemo(() => {
    const map = new Map<string, string>()
    for (const node of architecture.nodes) map.set(node.id, node.label)
    return map
  }, [architecture.nodes])

  const activeEdges = useMemo(() => {
    if (!activeNodeId) return []
    return architecture.edges.filter(
      (edge) => edge.from === activeNodeId || edge.to === activeNodeId,
    )
  }, [activeNodeId, architecture.edges])

  return (
    <div className="project-arch">
      <div className="project-arch-heading">
        <span className="project-arch-caption">
          {architecture.caption[locale]}
        </span>
        <button
          ref={expandButton}
          type="button"
          className="project-arch-expand"
          aria-haspopup="dialog"
          aria-expanded={expanded}
          onClick={() => setExpanded(true)}
        >
          <span>{t('Expand diagram')}</span>
          <Maximize2 size={14} aria-hidden="true" />
        </button>
      </div>

      <div className="project-arch-legend" aria-hidden="true">
        <span>
          <i className="legend-swatch is-client" />
          {t('Client')}
        </span>
        <span>
          <i className="legend-swatch is-core" />
          {t('Core')}
        </span>
        <span>
          <i className="legend-swatch is-service" />
          {t('Service / Infra')}
        </span>
        <span>
          <i className="legend-swatch is-data" />
          {t('Data')}
        </span>
      </div>

      <div className="project-arch-stage">
        <ArchitectureSvg
          architecture={architecture}
          activeNodeId={activeNodeId}
          pinnedNodeId={pinnedId}
          onHoverNode={setHoveredId}
          onTogglePinNode={(id) =>
            setPinnedId((prev) => (prev === id ? null : id))
          }
        />
      </div>

      <div className="project-arch-inspector" aria-live="polite">
        {activeNodeId ? (
          <div className="arch-relations-active">
            <div className="arch-relations-header">
              <span className="arch-relations-title">
                <strong>{nodeLabelMap.get(activeNodeId)}</strong> ·{' '}
                {t('Relationships')}
              </span>
              {pinnedId && (
                <button
                  type="button"
                  className="arch-clear-btn"
                  onClick={() => setPinnedId(null)}
                >
                  <X size={13} aria-hidden="true" />
                  <span>{t('Close')}</span>
                </button>
              )}
            </div>
            <div className="arch-relations-list">
              {activeEdges.map((edge) => (
                <span key={edge.id} className="arch-relation-pill">
                  <span>{nodeLabelMap.get(edge.from)}</span>
                  <ArrowRight size={12} aria-hidden="true" />
                  <span>{nodeLabelMap.get(edge.to)}</span>
                  <em>{edge.label[locale]}</em>
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="arch-relations-idle">
            <p className="arch-summary">{architecture.summary[locale]}</p>
            <p className="arch-hint">
              {t('Hover or select a node to trace relationships.')}
            </p>
          </div>
        )}
      </div>

      {expanded && (
        <ArchitectureViewerDialog
          architecture={architecture}
          projectName={projectName}
          onDismiss={() => setExpanded(false)}
          returnFocus={expandButton}
        />
      )}
    </div>
  )
}
