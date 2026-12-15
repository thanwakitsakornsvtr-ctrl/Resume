import type {
  ArchEdge,
  ArchEdgeKind,
  ArchNode,
  ArchSide,
} from '../types/content'

const DEFAULT_NODE_WIDTH = 196
const DEFAULT_NODE_HEIGHT = 72

export interface Point {
  x: number
  y: number
}

export interface EdgeStyleTokens {
  stroke: string
  pillBg: string
  pillBorder: string
  pillText: string
}

export const edgePalette: Record<ArchEdgeKind, EdgeStyleTokens> = {
  request: {
    stroke: 'var(--text-primary)',
    pillBg: 'var(--bg-surface)',
    pillBorder: 'var(--border-strong)',
    pillText: 'var(--text-primary)',
  },
  data: {
    stroke: 'var(--accent-primary)',
    pillBg: 'var(--accent-surface)',
    pillBorder: 'var(--accent-border)',
    pillText: 'var(--accent-primary)',
  },
  infra: {
    stroke: 'var(--text-muted)',
    pillBg: 'var(--bg-surface)',
    pillBorder: 'var(--border-subtle)',
    pillText: 'var(--text-secondary)',
  },
}

export function getNodeRect(node: ArchNode) {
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

function bezierPoint(
  p0: Point,
  c1: Point,
  c2: Point,
  p3: Point,
  t: number,
): Point {
  const mt = 1 - t
  const mt2 = mt * mt
  const t2 = t * t
  return {
    x:
      mt2 * mt * p0.x + 3 * mt2 * t * c1.x + 3 * mt * t2 * c2.x + t2 * t * p3.x,
    y:
      mt2 * mt * p0.y + 3 * mt2 * t * c1.y + 3 * mt * t2 * c2.y + t2 * t * p3.y,
  }
}

export function buildEdgeGeometry(
  edge: ArchEdge,
  from: ArchNode,
  to: ArchNode,
) {
  const [inferredFrom, inferredTo] = inferSides(from, to)
  const fromSide = edge.fromSide ?? inferredFrom
  const toSide = edge.toSide ?? inferredTo

  const p0 = getAnchor(from, fromSide)
  const p3 = getAnchor(to, toSide)
  const dx = p3.x - p0.x
  const dy = p3.y - p0.y
  const dist = Math.hypot(dx, dy) || 1
  const tension = Math.max(44, Math.min(110, dist * 0.44))

  const vFrom = sideVector(fromSide)
  const vTo = sideVector(toSide)
  const curveOffset = edge.curve ?? 0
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
  const labelT = Math.min(0.82, Math.max(0.18, edge.labelT ?? 0.5))
  const labelPos = bezierPoint(p0, c1, c2, p3, labelT)

  return { path, midX: labelPos.x, midY: labelPos.y }
}

export function estimatePillWidth(text: string) {
  let units = 0
  for (const ch of text) {
    units += /[\u0E00-\u0E7F]/.test(ch) ? 6.6 : 6.0
  }
  return Math.max(66, Math.ceil(units + 20))
}

export function getEdgeKind(edge: ArchEdge): ArchEdgeKind {
  if (edge.kind) return edge.kind
  return edge.style === 'dashed' ? 'infra' : 'request'
}
