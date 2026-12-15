import { useContent } from '../hooks/useContent'

export function BrandEmblem({
  size = 32,
  framed = false,
  className = 'brand-emblem',
}: {
  size?: number
  framed?: boolean
  className?: string
}) {
  if (framed) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="16"
          fill="var(--bg-surface)"
          stroke="var(--border-subtle)"
          strokeWidth="3"
        />
        <g transform="translate(8 8)">
          <path
            d="M 35.5 12.29 A 17.5 17.5 0 1 0 35.5 35.71"
            stroke="var(--text-primary)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M 14.5 16.5 H 28.5 M 21.5 16.5 V 33"
            stroke="var(--text-primary)"
            strokeWidth="3.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 34.5 18.5 L 40.2 24 L 34.5 29.5"
            stroke="var(--accent-primary)"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    )
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M 35.5 12.29 A 17.5 17.5 0 1 0 35.5 35.71"
        stroke="var(--text-primary)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M 14.5 16.5 H 28.5 M 21.5 16.5 V 33"
        stroke="var(--text-primary)"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 34.5 18.5 L 40.2 24 L 34.5 29.5"
        stroke="var(--accent-primary)"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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
      {showMark && <BrandEmblem size={32} />}
      <span className="brand-wordmark" lang="en">
        <span className="brand-first">THANWA</span>
        <span className="brand-last">PORTFOLIO</span>
      </span>
    </a>
  )
}
