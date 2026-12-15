import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useContent } from '../hooks/useContent'
import { SystemIllustration } from '../components/SystemIllustration'

export function Hero() {
  const { profile, featuredProject, projects, t } = useContent()
  const quickProjects = projects.slice(0, 3)

  return (
    <section
      id="home"
      className="hero-banner-stage"
      aria-labelledby="hero-title"
    >
      <div className="hero-scrim" aria-hidden="true" />

      <div className="hero-section container">
        <div className="hero-grid">
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow" data-hero-reveal>
              <span>{profile.role.toUpperCase()}</span>
              <span className="eyebrow-divider" aria-hidden="true">
                /
              </span>
              <span>
                {profile.contentStatus === 'sample'
                  ? t('SAMPLE PROFILE')
                  : profile.name.toUpperCase()}
              </span>
            </p>
            <h1 id="hero-title" data-hero-reveal>
              {profile.headline[0]}
              <br />
              <span>{profile.headline[1]}</span>
            </h1>
            <p className="hero-description" data-hero-reveal>
              {profile.introduction}
            </p>
            <div className="hero-actions" data-hero-reveal>
              <a href="#featured-project" className="button button-primary">
                {t('Explore my work')}
                <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a href="#contact" className="button button-secondary">
                {t('Get in touch')}
                <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
            <div className="hero-focus" data-hero-reveal>
              {profile.focus.map((focus) => (
                <span key={focus} className="hero-focus-pill">
                  {focus}
                </span>
              ))}
            </div>
          </div>

          <SystemIllustration />
        </div>
      </div>

      <nav
        className="hero-evidence-bar"
        aria-label={t('Quick jump to systems')}
        data-hero-reveal
      >
        <div className="container">
          <div className="hero-evidence-grid">
            <a href="#featured-project" className="hero-evidence-cell">
              <div className="hero-evidence-top">
                <span className="hero-evidence-index">01</span>
                <ArrowUpRight
                  className="hero-evidence-arrow"
                  size={14}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </div>
              <strong>{featuredProject.title}</strong>
              <span>{featuredProject.scope}</span>
            </a>
            {quickProjects.map((project, index) => (
              <a
                key={project.id}
                href={`/projects/${project.id}/`}
                className="hero-evidence-cell"
              >
                <div className="hero-evidence-top">
                  <span className="hero-evidence-index">
                    {String(index + 2).padStart(2, '0')}
                  </span>
                  <ArrowUpRight
                    className="hero-evidence-arrow"
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
                <strong>{project.title}</strong>
                <span>{project.category}</span>
              </a>
            ))}
          </div>
        </div>
      </nav>
    </section>
  )
}
