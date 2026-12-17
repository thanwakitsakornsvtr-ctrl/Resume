import { useEffect, useRef } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Lightbulb,
  ListChecks,
  Mail,
  Menu,
  UserRound,
  X,
  type LucideIcon,
} from 'lucide-react'
import { useContent } from '../hooks/useContent'
import { usePortfolioStore } from '../store/usePortfolioStore'
import { useActiveSection } from '../hooks/usePortfolioEffects'
import { Brand } from '../components/Brand'
import { MusicToggle } from '../components/MusicToggle'
import { LanguageDropdown } from '../components/LanguageDropdown'

const navIcons: Record<string, LucideIcon> = {
  'featured-project': BriefcaseBusiness,
  'case-studies': Lightbulb,
  practices: ListChecks,
  about: UserRound,
}

function NavIcon({ id, size = 16 }: { id: string; size?: number }) {
  const Icon = navIcons[id]
  if (!Icon) return null
  return (
    <Icon
      className="nav-icon"
      size={size}
      strokeWidth={1.75}
      aria-hidden="true"
    />
  )
}

export function SiteHeader({
  homeHref = '',
  pagePath = '/',
}: {
  homeHref?: string
  pagePath?: string
}) {
  const { navigation, t } = useContent()
  const menuOpen = usePortfolioStore((state) => state.menuOpen)
  const setMenuOpen = usePortfolioStore((state) => state.setMenuOpen)
  const activeSection = usePortfolioStore((state) => state.activeSection)
  const menuButton = useRef<HTMLButtonElement>(null)
  useActiveSection(homeHref)
  const currentSection = homeHref ? '' : activeSection

  useEffect(() => {
    setMenuOpen(false)
  }, [pagePath, setMenuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    const media = window.matchMedia('(min-width: 1024px)')
    const onResize = () => {
      if (media.matches) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    media.addEventListener('change', onResize)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
      media.removeEventListener('change', onResize)
    }
  }, [menuOpen, setMenuOpen])

  return (
    <>
      <a className="skip-link" href="#main">
        {t('Skip to content')}
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <Brand href={`${homeHref}#home`} onClick={() => setMenuOpen(false)} />
          <nav aria-label={t('Main navigation')} className="desktop-nav">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`${homeHref}#${item.id}`}
                aria-current={
                  currentSection === item.id ? 'location' : undefined
                }
              >
                <NavIcon id={item.id} />
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <MusicToggle />
            <LanguageDropdown />
            <span className="header-divider" aria-hidden="true" />
            <a
              className="header-contact"
              href={`${homeHref}#contact`}
              aria-label={t('Let’s talk')}
            >
              <span className="header-contact-label">{t('Let’s talk')}</span>
              <ArrowRight
                className="desktop-contact-icon"
                size={14}
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <Mail
                className="mobile-contact-icon"
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
            <button
              ref={menuButton}
              className="menu-toggle"
              type="button"
              aria-label={
                menuOpen ? t('Close navigation') : t('Open navigation')
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? (
                <X size={18} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu size={18} strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        <nav
          id="mobile-navigation"
          aria-label={t('Mobile navigation')}
          className="mobile-nav"
          data-open={menuOpen}
          aria-hidden={!menuOpen}
          inert={!menuOpen}
        >
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`${homeHref}#${item.id}`}
              aria-current={currentSection === item.id ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <span className="mobile-nav-label">
                <NavIcon id={item.id} size={17} />
                {item.label}
              </span>
              <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </a>
          ))}
          <a
            className="mobile-menu-contact"
            href={`${homeHref}#contact`}
            onClick={() => setMenuOpen(false)}
          >
            {t('Let’s talk')}
            <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </nav>
      </header>
      <div
        className="mobile-nav-backdrop"
        data-open={menuOpen}
        aria-hidden="true"
        onClick={() => {
          setMenuOpen(false)
          menuButton.current?.focus()
        }}
      />
    </>
  )
}
