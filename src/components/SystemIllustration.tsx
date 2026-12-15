import { ArrowUpRight } from 'lucide-react'
import { useContent } from '../hooks/useContent'
import { usePortfolioStore } from '../store/usePortfolioStore'

export function SystemIllustration() {
  const { locale, t } = useContent()
  const setProjectView = usePortfolioStore((state) => state.setProjectView)
  const isThai = locale === 'th'

  return (
    <div className="hero-diagram-card" data-hero-reveal>
      <div className="hero-diagram-bar">
        <span>{isThai ? 'สถาปัตยกรรมระบบ' : 'SYSTEM PIPELINE'}</span>
        <span className="hero-diagram-badge">01 → 04</span>
      </div>
      <svg
        viewBox="0 0 460 256"
        className="hero-pipeline-svg"
        role="img"
        aria-label={
          isThai
            ? 'แผนภาพกระบวนการพัฒนาระบบตั้งแต่หน้าบ้าน API ฐานข้อมูล จนถึงการติดตั้ง'
            : 'Engineering pipeline from client interfaces and domain APIs to data models and container delivery'
        }
      >
        <path
          d="M 196 52 H 264 M 354 88 V 146 M 264 182 H 196"
          className="pipeline-flow-line"
        />
        <path
          d="M 106 146 V 88"
          className="pipeline-return-line"
        />

        {/* Node 01: Interfaces */}
        <g transform="translate(16 16)">
          <rect width="180" height="72" rx="8" className="pipeline-node-box" />
          <text x="14" y="22" className="pipeline-node-index">
            01 · CLIENT
          </text>
          <text x="14" y="42" className="pipeline-node-title">
            {isThai ? 'หน้าจอตามบทบาท' : 'Role-Aware UI'}
          </text>
          <text x="14" y="59" className="pipeline-node-sub">
            React · Angular · PWA
          </text>
        </g>

        {/* Node 02: Core Domain & API */}
        <g transform="translate(264 16)">
          <rect
            width="180"
            height="72"
            rx="8"
            className="pipeline-node-box is-core"
          />
          <text x="14" y="22" className="pipeline-node-index">
            02 · DOMAIN API
          </text>
          <text x="14" y="42" className="pipeline-node-title">
            {isThai ? 'โมดูลาร์ โมโนลิธ' : 'Modular Monolith'}
          </text>
          <text x="14" y="59" className="pipeline-node-sub">
            Go · TypeScript · RBAC
          </text>
        </g>

        {/* Node 03: Persistence */}
        <g transform="translate(264 146)">
          <rect width="180" height="72" rx="8" className="pipeline-node-box" />
          <text x="14" y="22" className="pipeline-node-index">
            03 · DATA LAYER
          </text>
          <text x="14" y="42" className="pipeline-node-title">
            {isThai ? 'แบบจำลองข้อมูล' : 'ACID & Schema'}
          </text>
          <text x="14" y="59" className="pipeline-node-sub">
            PostgreSQL · SQLite · S3
          </text>
        </g>

        {/* Node 04: Delivery */}
        <g transform="translate(16 146)">
          <rect
            width="180"
            height="72"
            rx="8"
            className="pipeline-node-box is-terminal"
          />
          <text x="14" y="22" className="pipeline-node-index is-light">
            04 · DELIVERY
          </text>
          <text x="14" y="42" className="pipeline-node-title is-light">
            {isThai ? 'ติดตั้งขึ้นใช้งานจริง' : 'Container Deploy'}
          </text>
          <text x="14" y="59" className="pipeline-node-sub is-light">
            Docker · Nginx · Tunnel
          </text>
        </g>
      </svg>
      <div className="hero-diagram-footer">
        <span>{t('Clarity at every layer.')}</span>
        <a
          href="#featured-project"
          className="text-link"
          onClick={() => setProjectView('architecture')}
        >
          {t('View Architecture')}
          <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
