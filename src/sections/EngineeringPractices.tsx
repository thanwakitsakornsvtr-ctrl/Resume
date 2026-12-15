import { ArrowUpRight } from 'lucide-react'
import { useContent } from '../hooks/useContent'
import { SectionHeading } from '../components/ui'

const workflowTags = [
  'Go (stdlib)',
  'TypeScript · Angular · React',
  'PostgreSQL · SQLite',
  'Docker · Nginx',
  'AWS SigV4 · Local AI',
] as const

export function EngineeringPractices() {
  const { practices, t } = useContent()
  return (
    <section
      id="practices"
      className="section section-practices"
      aria-labelledby="practices-heading"
    >
      <div className="container">
        <SectionHeading
          number="04"
          label={t('ENGINEERING PRACTICES')}
          title={
            <span id="practices-heading">
              {t('The work behind')}
              <br />
              {t('work that lasts.')}
            </span>
          }
          description={t(
            'Good software is more than its happy path. These are the principles behind the way I approach building.',
          )}
        />

        <div className="practices-bento-grid" data-reveal>
          {practices.map((practice) => (
            <article className="practice-card" key={practice.number}>
              <div className="practice-card-top">
                <span className="practice-kicker">
                  {t('WORKING PRINCIPLES')}
                </span>
                <span className="practice-number" aria-hidden="true">
                  {practice.number}
                </span>
              </div>
              <h3>{practice.title}</h3>
              <p className="practice-card-desc">{practice.description}</p>
              <div className="practice-evidence-box">
                <span className="practice-evidence-label">
                  {t('In practice')}
                </span>
                <p>{practice.example}</p>
              </div>
            </article>
          ))}

          <aside
            className="practice-summary-card"
            aria-label={t('SYSTEM WORKFLOW')}
          >
            <div className="practice-summary-top">
              <span className="practice-summary-badge">
                {t('SYSTEM WORKFLOW')}
              </span>
              <span className="practice-number" aria-hidden="true">
                06
              </span>
            </div>
            <h3>
              {t('Principles are useful.')}
              <br />
              <span>{t('Putting them into practice is better.')}</span>
            </h3>
            <p className="practice-summary-desc">
              {t('From root-cause analysis to production delivery.')}
            </p>
            <div className="practice-summary-tags">
              {workflowTags.map((tag) => (
                <span key={tag} className="practice-summary-tag">
                  {tag}
                </span>
              ))}
            </div>
            <a className="practice-summary-link" href="#featured-project">
              <span>{t('Explore my work')}</span>
              <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </aside>
        </div>
      </div>
    </section>
  )
}
