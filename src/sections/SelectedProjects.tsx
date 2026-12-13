import { useContent } from '../hooks/useContent'
import { ProjectLinks } from '../components/ProjectLinks'
import { ProjectMedia } from '../components/ProjectMedia'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading, Tag } from '../components/ui'
import { ProjectPreview } from '../components/ProjectPreview'

export function SelectedProjects() {
  const { projects, t } = useContent()
  return (
    <section
      id="selected-projects"
      className="section section-projects"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <SectionHeading
          number="03"
          label={t('SELECTED PROJECTS')}
          title={
            <span id="projects-heading">
              {t('Different problems.')}
              <br />
              {t('The same attention to detail.')}
            </span>
          }
          description={t(
            'Live websites, AI assistants, POS systems, and infrastructure tools built for real-world use.',
          )}
        />
        <div className="projects-grid">
          {projects.map((project, index) => {
            const visibleTags = project.tags.slice(0, 3)
            const hiddenTagCount = project.tags.length - visibleTags.length
            const isOnline = Boolean(project.demoUrl)

            return (
              <article
                className="project-card"
                key={project.id}
                data-reveal
                data-hover-card
              >
                <div className="project-card-media">
                  <ProjectMedia image={project.image} variant="selected">
                    <ProjectPreview type={project.preview} />
                  </ProjectMedia>
                </div>

                <div className="project-card-body">
                  <div className="project-card-meta">
                    <span className="project-card-index" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`status-pill project-card-stage ${
                        isOnline ? 'is-online' : 'is-neutral'
                      }`}
                    >
                      {isOnline && (
                        <span className="status-pill-dot" aria-hidden="true" />
                      )}
                      {project.stage ?? t('Project')}
                    </span>
                  </div>
                  <p className="project-category">{project.category}</p>
                  <h3 className="project-card-title">{project.title}</h3>
                  <p className="project-description">{project.summary}</p>

                  <div className="project-tags">
                    {visibleTags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                    {hiddenTagCount > 0 && (
                      <span className="tag tag-overflow">
                        +{hiddenTagCount}
                      </span>
                    )}
                  </div>

                  <div className="project-card-footer">
                    <div className="project-card-external">
                      <ProjectLinks assets={project} title={project.title} />
                    </div>
                    <a
                      className="project-detail-link"
                      href={`/projects/${project.id}/`}
                      aria-label={`${t('Explore project')}: ${project.title}`}
                    >
                      <span>{t('Explore project')}</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
