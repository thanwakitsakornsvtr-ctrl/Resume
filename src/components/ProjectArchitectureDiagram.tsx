import { useEffect, useId, useMemo, useRef, useState, type RefObject } from 'react'
import { ArrowRight, Maximize2, Minimize2, X } from 'lucide-react'
import { useContent } from '../hooks/useContent'
import type { ProjectArchitecture } from '../types/content'
import { ArchitectureSvg } from './ArchitectureSvg'
import './screenshot-viewer.css'
import './project-architecture.css'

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
            <Minimize2 size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>{locale === 'th' ? 'ย่อกลับ' : 'Return to page'}</span>
          </button>
        </div>
      </header>
      <div className="screenshot-viewer-canvas arch-viewer-canvas">
        <ArchitectureSvg
          architecture={architecture}
          activeNodeId={hoveredId ?? pinnedId}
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
          <Maximize2 size={14} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <div className="project-arch-legend-bar" aria-hidden="true">
        <div className="project-arch-legend">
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

        <div className="project-arch-line-legend">
          <span>
            <i className="legend-line is-request" />
            {t('Primary flow')}
          </span>
          <span>
            <i className="legend-line is-data" />
            {t('Data path')}
          </span>
          <span>
            <i className="legend-line is-infra" />
            {t('Control & proxy')}
          </span>
        </div>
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
                  <X size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>{t('Close')}</span>
                </button>
              )}
            </div>
            <div className="arch-relations-list">
              {activeEdges.map((edge) => (
                <span key={edge.id} className="arch-relation-pill">
                  <span>{nodeLabelMap.get(edge.from)}</span>
                  <ArrowRight size={12} strokeWidth={1.75} aria-hidden="true" />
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
