import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { useContent } from '../hooks/useContent'
import { SectionHeading, Tag } from '../components/ui'
import { BrandEmblem } from '../components/Brand'
import { useCopyEmail } from '../hooks/usePortfolioEffects'

export function AboutContact() {
  const { profile, t } = useContent()
  const { status, copy } = useCopyEmail(profile.email)

  return (
    <section
      id="about"
      className="section section-about"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <SectionHeading
          number="05"
          label={t('ABOUT & CONTACT')}
          title={
            <span id="about-heading">
              {t('A little about')}
              <br />
              {t('the person behind the code.')}
            </span>
          }
        />

        <div className="about-bento-grid">
          <aside className="about-identity-card" data-reveal>
            <div className="profile-art">
              <BrandEmblem size={52} framed />
              <div className="profile-caption">
                <strong>{profile.name}</strong>
                <span>
                  {profile.role}
                  {profile.contentStatus === 'sample'
                    ? t(' · Sample profile')
                    : ''}
                </span>
              </div>
            </div>

            <div className="about-identity-body">
              {profile.education && (
                <div className="about-meta-block">
                  <div className="about-meta-label">{t('Education')}</div>
                  <div className="about-education-row">
                    <strong>{profile.education.field}</strong>
                    <span>{profile.education.status}</span>
                  </div>
                  {profile.education.institution && (
                    <p>{profile.education.institution}</p>
                  )}
                </div>
              )}

              <div className="about-meta-block">
                <div className="about-meta-label">{t('CORE FOCUS')}</div>
                <div className="about-focus-pills">
                  {profile.focus.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </div>
              </div>

              <div className="about-meta-block">
                <div className="about-meta-label">
                  {t('WORKING PRINCIPLES')}
                </div>
                <ul className="about-principles">
                  {profile.principles.map((principle) => (
                    <li key={principle}>
                      <span aria-hidden="true">→</span>
                      {principle}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          <div className="about-right-column">
            <div className="about-story-card" data-reveal>
              <p className="about-lead">
                {t('Curious by nature.')}
                <br />
                <span>{t('Deliberate by practice.')}</span>
              </p>
              <div className="about-story-paragraphs">
                <p>{profile.about}</p>
                <p>{profile.interests}</p>
              </div>
              {(profile.links.length > 0 || profile.resumeUrl) && (
                <div className="flex flex-wrap gap-4 mt-4">
                  {profile.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      {link.label}
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                  {profile.resumeUrl && (
                    <a href={profile.resumeUrl} className="text-link" download>
                      {t('Download resume')}
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              )}
            </div>

            <div id="contact" className="contact-panel" data-reveal>
              <p className="eyebrow">
                {t('LET’S BUILD SOMETHING WORTH BUILDING.')}
              </p>
              <h3>
                {t('Good work starts')} <span>{t('with a conversation.')}</span>
              </h3>

              <div className="contact-actions">
                <div className="contact-email-bar">
                  <a
                    href={`mailto:${profile.email}`}
                    className="contact-email-link"
                  >
                    <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
                    <span>{profile.email}</span>
                  </a>
                  <button
                    type="button"
                    className="copy-button"
                    onClick={() => void copy()}
                  >
                    {status === 'copied' ? (
                      <Check size={14} strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                    )}
                    {status === 'copied' ? t('Copied!') : t('Copy email')}
                  </button>
                </div>
                <div className="contact-secondary">
                  <a
                    className="button button-primary"
                    href={`mailto:${profile.email}`}
                  >
                    <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
                    {t('Say hello')}
                  </a>
                  <a
                    className="button button-secondary"
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t('Open in Gmail')}
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                </div>
                <p className="copy-status" role="status" aria-live="polite">
                  {status === 'error'
                    ? t(
                        'Copy unavailable. Select the email above or choose Say hello.',
                      )
                    : status === 'copied'
                      ? t('Email address copied to clipboard.')
                      : t('A direct line. No forms, no friction.')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
