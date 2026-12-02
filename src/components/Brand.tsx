import { useId } from 'react'
import { useContent } from '../hooks/useContent'

export function BrandEmblem({
  size = 38,
  className = 'brand-emblem',
}: {
  size?: number
  className?: string
}) {
  const uid = useId().replaceAll(':', '')
  const bgId = `emblem-bg-${uid}`
  const sheenId = `emblem-sheen-${uid}`
  const goldId = `emblem-gold-${uid}`
  const rimId = `emblem-rim-${uid}`
  const glowId = `emblem-glow-${uid}`

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={bgId}
          x1="6"
          y1="2"
          x2="42"
          y2="46"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#2b2e38" />
          <stop offset="48%" stopColor="#121318" />
          <stop offset="100%" stopColor="#07080a" />
        </linearGradient>
        <linearGradient
          id={sheenId}
          x1="24"
          y1="2"
          x2="24"
          y2="24"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={glowId} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#e5c16c" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#e5c16c" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id={goldId}
          x1="12"
          y1="10"
          x2="36"
          y2="38"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#fff4c8" />
          <stop offset="32%" stopColor="#e5c16c" />
          <stop offset="70%" stopColor="#c59b38" />
          <stop offset="100%" stopColor="#946c19" />
        </linearGradient>
        <linearGradient
          id={rimId}
          x1="4"
          y1="4"
          x2="44"
          y2="44"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#f5e1a4" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#c59b38" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#f5e1a4" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {/* Glossy obsidian housing */}
      <rect x="2" y="2" width="44" height="44" rx="12" fill={`url(#${bgId})`} />
      <rect
        x="2.5"
        y="2.5"
        width="43"
        height="43"
        rx="11.5"
        stroke={`url(#${rimId})`}
        strokeWidth="1"
      />
      <rect
        x="5"
        y="5"
        width="38"
        height="38"
        rx="9"
        stroke="#e5c16c"
        strokeOpacity="0.16"
        strokeWidth="0.75"
      />

      {/* Top specular gloss arc + warm center ambient */}
      <path
        d="M5 13C5 7.477 9.477 3 15 3H33C38.523 3 43 7.477 43 13V17C35 21 13 21 5 17V13Z"
        fill={`url(#${sheenId})`}
      />
      <circle cx="24" cy="24" r="15" fill={`url(#${glowId})`} />

      {/* Hexagonal executive emblem */}
      <polygon
        points="24,10 35.5,16.75 35.5,31.25 24,38 12.5,31.25 12.5,16.75"
        fill="#14151a"
        fillOpacity="0.72"
        stroke={`url(#${goldId})`}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <polygon
        points="24,13.4 32.6,18.4 32.6,29.6 24,34.6 15.4,29.6 15.4,18.4"
        stroke={`url(#${goldId})`}
        strokeOpacity="0.32"
        strokeWidth="0.75"
        strokeDasharray="2 2"
      />

      {/* Stylized glossy gold 'T' core + nodes */}
      <path
        d="M17.5 18.5H30.5M24 18.5V31.5"
        stroke={`url(#${goldId})`}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="24" cy="10" r="1.4" fill="#fff4c8" />
      <circle cx="35.5" cy="16.75" r="1.2" fill="#e5c16c" />
      <circle cx="12.5" cy="31.25" r="1.2" fill="#e5c16c" />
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
