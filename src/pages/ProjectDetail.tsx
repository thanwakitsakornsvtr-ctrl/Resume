import { useState, type KeyboardEvent } from 'react'
import { ArrowLeft, ArrowUpRight, Monitor, Network } from 'lucide-react'
import { useContent } from '../hooks/useContent'
import { ProjectLinks } from '../components/ProjectLinks'
import { ProjectMedia } from '../components/ProjectMedia'
import { ProjectPreview } from '../components/ProjectPreview'
import { ProjectGallery } from '../components/ProjectGallery'
import { ProjectArchitectureDiagram } from '../components/ProjectArchitectureDiagram'
import { getProjectArchitecture } from '../content/project-architectures'
import { Tag } from '../components/ui'
import type { Project } from '../types/content'

export function ProjectDetail({ project }: { project: Project }) {
  const { projects, locale, t } = useContent()
  const otherProjects = projects.filter((item) => item.id !== project.id)
  const isOnline = Boolean(project.demoUrl)
  const architecture = getProjectArchitecture(project.id)
  const [visualTab, setVisualTab] = useState<'preview' | 'architecture'>(() => {
    if (!architecture || typeof window === 'undefined') return 'preview'
    return new URLSearchParams(window.location.search).get('view') ===
      'architecture'
      ? 'architecture'
      : 'preview'
  })

  function changeVisualTab(next: 'preview' | 'architecture') {
    setVisualTab(next)
    const url = new URL(window.location.href)
    if (next === 'architecture') {
      url.searchParams.set('view', 'architecture')
    } else {
      url.searchParams.delete('view')
    }
    window.history.replaceState(null, '', url.pathname + url.search + url.hash)
  }

  function onVisualTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (
      !architecture ||
      !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)
    )
      return
    event.preventDefault()
    const next =
      event.key === 'Home'
        ? 'preview'
        : event.key === 'End'
          ? 'architecture'
          : visualTab === 'preview'
            ? 'architecture'
            : 'preview'
    changeVisualTab(next)
    document.getElementById(`project-tab-${next}`)?.focus()
  }

  const breakdownItems = [
    {
      title: t('Contribution'),
      lead: project.contribution,
      bullets: project.highlights.contribution,
    },
    {
      title: t('Design decision'),
      lead: project.decision,
      bullets: project.highlights.decision,
    },
    {
      title: t('Scope'),
      lead: project.limitation,
      bullets: project.highlights.limitation,
    },
  ] as const

  return (
    <article
      className="project-page container"
      aria-labelledby="project-heading"
    >
      <nav className="project-breadcrumb" aria-label={t('Breadcrumb')}>
        <a className="project-back-pill" href="/#selected-projects">
          <ArrowLeft size={15} strokeWidth={1.75} aria-hidden="true" />
          {t('Back to projects')}
        </a>
        <span className={`status-pill ${isOnline ? 'is-online' : 'is-live'}`}>
          {isOnline && <span className="status-pill-dot" aria-hidden="true" />}
          {project.stage ?? t('Project')}
        </span>
      </nav>

      <div className="project-hero-shell" data-hero-reveal>
        <div className="project-hero-grid">
          <header className="project-page-heading">
            <p className="eyebrow project-eyebrow">
              <span>{project.category}</span>
            </p>
            <h1 id="project-heading">{project.title}</h1>
            <p className="project-page-introduction">{project.summary}</p>

            {project.specs.length > 0 && (
              <dl
                className="project-specs-strip"
                aria-label={t('Key specifications')}
              >
                {project.specs.map((spec) => (
                  <div key={spec.label} className="project-spec-item">
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="project-stack-box">
              <span className="project-stack-label">
                {t('Tech stack & capabilities')}
              </span>
              <div className="project-page-tags">
                {project.tags.slice(0, 4).map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
                {project.tags.length > 4 && (
                  <Tag>+{project.tags.length - 4}</Tag>
                )}
              </div>
            </div>

            <ProjectLinks assets={project} title={project.title} />
          </header>

          <div
            className={`project-page-visual${
              visualTab === 'preview' && project.screenshots?.length
                ? ' project-page-gallery'
                : ''
            }`}
          >
            {architecture && (
              <div className="project-visual-header">
                <div
                  className="project-visual-tabs"
                  role="tablist"
                  aria-label={t('Project visual view')}
                >
                  <button
                    type="button"
                    id="project-tab-preview"
                    role="tab"
                    aria-selected={visualTab === 'preview'}
                    aria-controls="project-panel-preview"
                    tabIndex={visualTab === 'preview' ? 0 : -1}
                    onKeyDown={onVisualTabKey}
                    onClick={() => changeVisualTab('preview')}
                  >
                    <Monitor size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>{t('Product view')}</span>
                  </button>
                  <button
                    type="button"
                    id="project-tab-architecture"
                    role="tab"
                    aria-selected={visualTab === 'architecture'}
                    aria-controls="project-panel-architecture"
                    tabIndex={visualTab === 'architecture' ? 0 : -1}
                    onKeyDown={onVisualTabKey}
                    onClick={() => changeVisualTab('architecture')}
                  >
                    <Network size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>{t('Architecture diagram')}</span>
                  </button>
                </div>
              </div>
            )}

            <div
              id="project-panel-preview"
              role="tabpanel"
              aria-labelledby={architecture ? 'project-tab-preview' : undefined}
              hidden={Boolean(architecture) && visualTab !== 'preview'}
            >
              {project.screenshots?.length ? (
                <ProjectGallery
                  screenshots={project.screenshots}
                  projectName={project.title}
                  note={project.screenshotNote?.[locale]}
                >
                  <ProjectPreview type={project.preview} />
                </ProjectGallery>
              ) : (
                <ProjectMedia image={project.image} variant="featured">
                  <ProjectPreview type={project.preview} />
                </ProjectMedia>
              )}
            </div>

            {architecture && (
              <div
                id="project-panel-architecture"
                role="tabpanel"
                aria-labelledby="project-tab-architecture"
                hidden={visualTab !== 'architecture'}
              >
                <ProjectArchitectureDiagram
                  architecture={architecture}
                  projectName={project.title}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      <section
        className="project-breakdown-section"
        aria-labelledby="breakdown-heading"
      >
        <div className="project-section-header">
          <p className="eyebrow">
            <span className="section-number">01</span>
            <span>{t('ENGINEERING BREAKDOWN')}</span>
          </p>
          <h2 id="breakdown-heading">
            {t('Architecture, ownership, and scope')}
          </h2>
        </div>

        <div className="project-page-notes">
          {breakdownItems.map((item, index) => (
            <section
              className="project-page-note"
              key={item.title}
              aria-labelledby={`note-${index}`}
            >
              <div className="project-note-top">
                <span className="decision-number" aria-hidden="true">
                  0{index + 1}
                </span>
              </div>
              <h3 id={`note-${index}`}>{item.title}</h3>
              <p className="project-note-lead">{item.lead}</p>
              {item.bullets.length > 0 && (
                <details className="project-note-more">
                  <summary>{t('More details')}</summary>
                  <ul className="project-note-bullets">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </details>
              )}
            </section>
          ))}
        </div>
      </section>

      <details className="project-page-more" aria-labelledby="more-projects">
        <summary className="project-more-trigger">
          <span className="project-more-trigger-label">
            <span className="eyebrow">
              <span className="section-number">02</span>
              <span>{t('SELECTED PROJECTS')}</span>
            </span>
            <strong id="more-projects">{t('More projects')}</strong>
          </span>
          <span className="project-more-trigger-action">
            {t('Show other projects')}
            <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
          </span>
        </summary>
        <p className="project-more-subtitle">
          {t(
            'All other projects in the portfolio, kept concise for quick comparison.',
          )}
        </p>

        <div className="related-projects-ledger">
          {otherProjects.map((item, index) => {
            const topTags = item.tags.slice(0, 3)
            const extraCount = item.tags.length - topTags.length
            const itemOnline = Boolean(item.demoUrl)

            return (
              <a
                key={item.id}
                href={`/projects/${item.id}/`}
                className="related-project-row"
              >
                <span className="related-row-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="related-row-main">
                  <div className="related-row-head">
                    <strong>{item.title}</strong>
                    {item.stage && (
                      <span
                        className={`status-pill ${
                          itemOnline ? 'is-online' : 'is-neutral'
                        }`}
                      >
                        {itemOnline && (
                          <span
                            className="status-pill-dot"
                            aria-hidden="true"
                          />
                        )}
                        {item.stage}
                      </span>
                    )}
                  </div>
                  <span className="related-row-category">{item.category}</span>
                  <p className="related-row-summary">{item.summary}</p>
                </div>

                <div className="related-row-tags" aria-hidden="true">
                  {topTags.map((tag) => (
                    <span key={tag} className="related-row-tag">
                      {tag}
                    </span>
                  ))}
                  {extraCount > 0 && (
                    <span className="related-row-tag is-count">
                      +{extraCount}
                    </span>
                  )}
                </div>

                <span className="related-row-arrow" aria-hidden="true">
                  <ArrowUpRight size={16} strokeWidth={1.75} />
                </span>
              </a>
            )
          })}
        </div>
      </details>

      <div className="project-page-bottom">
        <a className="text-link" href="/#selected-projects">
          <ArrowLeft size={15} strokeWidth={1.75} aria-hidden="true" />
          {t('Back to projects')}
        </a>
        <a className="text-link" href="/#contact">
          {t('Discuss this project')}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}
