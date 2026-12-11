import { useContent } from '../hooks/useContent'

export function BrandEmblem({
  size = 38,
  className = 'brand-emblem',
}: {
  size?: number
  className?: string
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="44" height="44" rx="12" fill="#111216" />
      <path d="M14 16h20v4H26v14h-4V20h-8z" fill="#e5c16c" fillRule="evenodd" />
      <path d="M34 32h2v2h-2z" fill="#f5e1a4" />
    </svg>
  )
}

export function Brand({
  showMark = true,
  href = '#home',
  onClick,
}: {
  showMark?: boolean
  href?: string
  onClick?: () => void
}) {
  const { t } = useContent()
  return (
    <a
      href={href}
      className="brand"
      aria-label={t('Thanwa Kitsakorn, home')}
      onClick={onClick}
    >
      {showMark && <BrandEmblem size={36} />}
      <span className="brand-wordmark" lang="en">
        <span className="brand-first">Thanwa</span>
        <span className="brand-last">
          Kitsakorn<span className="brand-period">.</span>
        </span>
      </span>
    </a>
  )
}
