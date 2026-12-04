import type {
  CaseStudy,
  FeaturedProject,
  NavigationItem,
  Practice,
  Profile,
  Project,
} from '../types/content'
import { projectAssets } from './project-assets'

// Working copy based on the owner's supplied portfolio brief.
// Unconfirmed ownership, live feature availability, and evidence remain explicit.
export const profile: Profile = {
  contentStatus: 'draft',
  name: 'Thanwa Kitsakorn',
  role: 'Junior Software Engineer',
  email: 'contactkitsakorn@gmail.com',
  headline: ['Practical software.', 'Built for real use.'],
  introduction:
    'I’m Thanwa, a Software Engineering student focused on backend and full-stack development. I work across APIs, data models, and deployment to turn practical problems into usable systems.',
  focus: [
    'Backend & system design',
    'Full-stack development',
    'Docker & deployment',
  ],
  about:
    'I’m studying Software Engineering and developing experience through practical projects. My interests span backend architecture, database design, and the interface between an application and the people using it.',
  interests:
    'Across BCG Platform, Thanwa SDLC, SEAI, Thanwa POS, and Nong C, I bring together Go and TypeScript modular monoliths, PostgreSQL and SQLite/MongoDB data models, Zero-Trust media and auth, and Docker deployments behind Nginx or Cloudflare Tunnel. I enjoy tracing root causes through logs and understanding how every layer fits together.',
  principles: [
    'Follow the evidence.',
    'Keep responsibilities clear.',
    'Make delivery repeatable.',
  ],
  education: { field: 'Software Engineering', status: 'Currently studying' },
  copyrightYear: 2026,
  links: [],
  resumeUrl: undefined,
}

export const architectureLayers = [
  {
    number: '01',
    name: 'People & interfaces',
    detail: 'Frontend experiences for four user roles',
    tags: ['Customers', 'Merchants', 'Municipalities', 'Admins'],
  },
  {
    number: '02',
    name: 'Application & domain',
    detail: 'Node.js · TypeScript · Express · Modular monolith',
    tags: ['API', 'Business logic', 'Access control'],
  },
  {
    number: '03',
    name: 'Data & persistence',
    detail: 'Prisma ORM · PostgreSQL',
    tags: ['Schema', 'Relations', 'Migrations'],
  },
]

export const architecture = {
  caption: 'BCG PLATFORM / SYSTEM OVERVIEW',
  connectors: ['API requests & responses', 'Queries & migrations'],
  deployment: ['Cloudflare / HTTPS', 'Apache reverse proxy', 'Docker / VPS'],
  note: 'System overview. Detailed deployment configuration is being documented.',
}

export const navigation: NavigationItem[] = [
  { id: 'featured-project', label: 'Work' },
  { id: 'case-studies', label: 'Thinking' },
  { id: 'practices', label: 'Practices' },
  { id: 'about', label: 'About' },
]

export const featuredProject: FeaturedProject = {
  ...projectAssets.bcg,
  title: 'BCG Platform',
  eyebrow: 'Low-carbon choices. Everyday environmental action.',
  description:
    'A BCG Old Town platform developed in collaboration with Yasothon Municipality and Nakhon Phanom Municipality for Old Town and Livable City districts—connecting low-carbon products, eco-friendly actions, point collection, and shop rewards across four user roles.',
  contentStatus: 'draft',
  stage: 'Deployed project',
  tags: ['Node.js', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL', 'Docker'],
  scope: 'Full-stack project experience',
  problem:
    'Environmental participation across Yasothon and Nakhon Phanom Old Town districts involves different people and responsibilities: customers join activities, merchants manage points and transactions, municipalities evaluate activities, and administrators oversee the platform.',
  responsibility:
    'Frontend integration and error states; API and business-logic development; role-based access; Prisma/PostgreSQL schema and migrations; Docker deployment on a VPS with HTTPS and a reverse proxy. Detailed ownership and team contributions are being documented.',
  decisions: [
    {
      title: 'Different roles. Clear boundaries.',
      description:
        'Model customer, merchant, municipality, and admin responsibilities with role-based access.',
    },
    {
      title: 'A backend with structure.',
      description:
        'Organize API and business logic as a TypeScript modular monolith, with Prisma managing the data model.',
    },
    {
      title: 'Beyond the development machine.',
      description:
        'Work through Docker, VPS deployment, HTTPS, reverse-proxy configuration, and logs.',
    },
  ],
  limitations:
    'Screenshots show the current application in the development environment, including some test data. External demo links and a detailed breakdown of individual and team contributions are still being documented.',
}

export const workspace = {
  name: 'BCG Platform',
  description: 'Environmental participation across four user roles.',
  label: 'PROJECT SCOPE / ILLUSTRATIVE OVERVIEW',
  roles: [
    {
      id: 'customers',
      title: 'Customers',
      description: 'Activities & point collection',
    },
    {
      id: 'merchants',
      title: 'Merchants',
      description: 'Transactions & point management',
    },
    {
      id: 'municipalities',
      title: 'Municipalities',
      description: 'Environmental activity evaluation',
    },
    {
      id: 'admins',
      title: 'Administrators',
      description: 'Platform & data management',
    },
  ],
  flow: [
    'Participation',
    'Activities & transactions',
    'Evaluation & oversight',
  ],
  note: 'An illustrative overview of the roles and workflow within the platform.',
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'bcg-blank-screen',
    number: '01',
    category: 'BCG Platform / Debugging',
    icon: 'search',
    title: 'Making a blank screen explain itself.',
    summary:
      'Investigating missing frontend data and replacing an unexplained blank screen with a meaningful state.',
    tags: ['Error handling', 'Data boundaries'],
    recordLabel: 'Project retrospective',
    problem:
      'A BCG screen did not display the expected information when some data was absent or did not match the shape expected by the frontend.',
    constraints:
      'Missing data can represent a legitimate empty result, a response-shape problem, or a failed operation. The interface needs to distinguish these situations instead of hiding all of them behind an empty screen.',
    alternatives:
      'An empty state suits valid but absent data; an error state suits a failed request or invalid response. A generic fallback is simpler but can obscure the cause.',
    decision:
      'Investigate the frontend error and incoming data, handle absent values explicitly, and provide an understandable message instead of leaving the page blank.',
    tradeoff:
      'Defensive rendering prevents a confusing screen, but overly broad defaults can conceal a real defect. Keep valid empty states separate from failures that need attention.',
    validation:
      'Verification plan: compare the original error with the updated behavior for present, missing, and malformed data. The code example and recorded results will be added.',
    lesson:
      'Start with the symptom, inspect the evidence, then make the failure understandable to the person using the system.',
  },
  {
    id: 'bcg-deployment',
    number: '02',
    category: 'BCG Platform / Deployment',
    icon: 'terminal',
    title: 'From localhost to a deployed application.',
    summary:
      'Connecting application containers, a VPS, a reverse proxy, and HTTPS into a working delivery path.',
    tags: ['Docker', 'VPS', 'Reverse proxy'],
    recordLabel: 'Project retrospective',
    problem:
      'The application needed to move from a development environment to a VPS where it could be reached through the intended HTTPS entry point.',
    constraints:
      'The application process, container port mapping, server network, reverse proxy, and TLS-facing service must agree. A failure in one layer can look like an application problem elsewhere.',
    alternatives:
      'A process-based deployment has fewer container concepts; a Docker-based deployment makes the application environment explicit. The project uses Docker with an Apache reverse proxy and Cloudflare-facing HTTPS.',
    decision:
      'Package the application with Docker, deploy it on the VPS, and investigate container status, port mapping, network behavior, and logs when connectivity fails.',
    tradeoff:
      'Containers make the environment more explicit, but introduce network and operational boundaries that need separate checks and documentation.',
    validation:
      'Verification plan: document the deployment diagram, sanitized configuration, container status, HTTP/HTTPS responses, and relevant logs.',
    lesson:
      'Follow the request across each boundary. Verify the route to the application as well as the application itself.',
  },
  {
    id: 'bcg-province-design',
    number: '03',
    category: 'BCG Platform / Data modeling',
    icon: 'layers',
    title: 'Making province context explicit.',
    summary:
      'A design exploration of extending a platform rooted in Nakhon Phanom to support additional provinces.',
    tags: ['Schema design', 'Migrations', 'Backward compatibility'],
    recordLabel: 'Design exploration',
    problem:
      'The platform started with Nakhon Phanom as its original context. Supporting another province, such as Yasothon, requires examining assumptions embedded in both data and application behavior.',
    constraints:
      'Existing records and relationships must remain understandable. New province data can affect migrations, queries, access boundaries, and behavior that previously assumed a single context.',
    alternatives:
      'Province-specific branching is quick for an isolated case but spreads assumptions through the application. A data-driven province model makes the context explicit, with additional migration work.',
    decision:
      'Proposed direction: represent province context in the data model, review affected relationships and queries, and plan how existing records retain their original meaning.',
    tradeoff:
      'A more general model adds migration and compatibility work now, while reducing the need to hard-code another province later.',
    validation:
      'Proposed checks: add another province, confirm the correct records are read, and verify the original province still behaves correctly after migration. Implementation status and results remain to be confirmed.',
    lesson:
      'Growing a system means revisiting its assumptions, not just adding another screen.',
  },
]

export const projects: Project[] = [
  {
    id: 'mushroom-o',
    ...projectAssets.mushroom,
    title: 'Mushroom-O',
    category: 'Software meets the growing environment',
    preview: 'iot',
    description:
      'IoT greenhouse monitoring and automated fan and misting control for oyster-mushroom cultivation.',
    summary:
      'Connects ESP32/SCD40 telemetry with automated fan and misting rules in a public monitoring dashboard.',
    tags: ['ESP32', 'MicroPython', 'SCD40', 'Node.js'],
    contentStatus: 'draft',
    stage: 'Live website',
    specs: [
      { label: 'Hardware', value: 'ESP32 · SCD40 (CO₂, °C, %RH)' },
      { label: 'Actuation', value: 'Automated fan & misting rules' },
      { label: 'Hosting', value: 'Public dashboard (mushroom.kitsakorn.com)' },
    ],
    contribution:
      'Connected greenhouse telemetry, server communication, and automated equipment control.',
    decision:
      'Decoupled public monitoring from on-device actuation for safe, deterministic operation.',
    limitation:
      'Captures public monitoring and automation views; readings vary live.',
    highlights: {
      contribution: [
        'Integrated ESP32 + SCD40 sensor telemetry with Node.js server endpoints.',
        'Built public views for live readings, equipment status, history, and control rules.',
        'Documenting detailed split between firmware and server ownership.',
      ],
      decision: [
        'Separated web visibility from local controller actuation so rules run reliably.',
        'Displayed measurement timestamps and sensor availability beside every value.',
      ],
      limitation: [
        'Screenshots reflect public monitoring and automation pages at capture time.',
        'Live sensor values and hardware connectivity fluctuate in real greenhouse operation.',
      ],
    },
  },
  {
    id: 'lifelong-learning',
    ...projectAssets.lifelong,
    title: 'Lifelong Learning',
    category: 'Course discovery and online learning',
    preview: 'services',
    description:
      'Online course discovery platform built across PostgreSQL, Redis, SeaweedFS, and Docker Compose.',
    summary:
      'Lets learners search courses, compare fees, and preview syllabi before signing in, backed by a multi-service stack.',
    tags: ['Docker Compose', 'PostgreSQL', 'Redis', 'SeaweedFS'],
    contentStatus: 'draft',
    stage: 'Live website',
    specs: [
      { label: 'Data & Storage', value: 'PostgreSQL · Redis · SeaweedFS' },
      { label: 'Orchestration', value: 'Multi-service Docker Compose' },
      { label: 'Access Model', value: 'Public catalog / Auth classroom' },
    ],
    contribution:
      'Built course discovery interfaces and worked across the multi-service application stack.',
    decision:
      'Kept course discovery public before sign-in while gating enrollment to learner accounts.',
    limitation:
      'Captures public catalog and detail pages; authenticated classroom flows excluded.',
    highlights: {
      contribution: [
        'Developed course catalog search, fee filtering, and course-detail views.',
        'Worked across frontend/backend services backed by PostgreSQL, Redis, and SeaweedFS.',
        'Documenting exact feature ownership across team contributions.',
      ],
      decision: [
        'Exposed syllabi, lesson/quiz counts, fees, and schedules prior to authentication.',
        'Isolated enrollment and classroom progress behind authenticated learner accounts.',
      ],
      limitation: [
        'Screenshots cover public discovery and detail routes at capture time.',
        'Some courses hold sample content; authenticated enrollment was outside capture scope.',
      ],
    },
  },
  {
    id: 'sisaket-flood',
    ...projectAssets.flood,
    title: 'Sisaket Prompt',
    category: 'Water information and flood readiness',
    preview: 'flood',
    description:
      'Municipal water-information and flood-readiness platform built with Sisaket Municipality.',
    summary:
      'Unifies station levels, rainfall, reservoir data, and interactive maps alongside public emergency resources.',
    tags: ['Water information', 'Interactive maps', 'Data freshness'],
    contentStatus: 'draft',
    stage: 'Live website',
    specs: [
      { label: 'Partner', value: 'Sisaket Municipality' },
      { label: 'Views', value: 'Interactive map + text station index' },
      { label: 'Transparency', value: 'Inline timestamps & data status' },
    ],
    contribution:
      'Co-developed connected public views for stations, map layers, and preparedness resources.',
    decision:
      'Paired measurement timestamps and legends directly with data in both map and text views.',
    limitation:
      'Documents live public pages; staff workflows and alert delivery remain internal.',
    highlights: {
      contribution: [
        'Developed with Sisaket Municipality to unify station, rainfall, and reservoir views.',
        'Connected interactive map layers with shelter and emergency assistance resources.',
        'Documenting individual ownership across feature modules and data feeds.',
      ],
      decision: [
        'Placed measurement timestamps, layer availability, and legends inline with readings.',
        'Provided both spatial map exploration and a fast text-oriented station view.',
      ],
      limitation: [
        'Data freshness and layer availability depend on upstream monitoring sources.',
        'Internal staff workflows and alert dispatch were outside this public capture.',
      ],
    },
  },
  {
    id: 'thanwa-pos',
    ...projectAssets.thanwaPos,
    title: 'Thanwa POS & Store Platform',
    category: 'Multi-tenant POS & real-time inventory',
    preview: 'pos',
    description:
      'Multi-tenant POS and real-time inventory platform powered by Go Modular Monolith, Expo PWA, and Angular 22.',
    summary:
      'Separates the Store POS Terminal (Expo PWA) from the Admin Console (Angular 22) over an atomic-stock Go Modular Monolith.',
    tags: [
      'Go',
      'Expo PWA',
      'Angular 22',
      'MongoDB',
      'Redis',
      'SeaweedFS',
      'Cloudflare Tunnel',
    ],
    contentStatus: 'draft',
    stage: 'Live via Cloudflare Tunnel',
    specs: [
      { label: 'Architecture', value: 'Go Modular Monolith (6 modules)' },
      { label: 'Consistency', value: 'Atomic $inc + Saga · int64 Satang' },
      { label: 'Delivery', value: 'Distroless · Cloudflare Tunnel' },
    ],
    contribution:
      'Architected the Go backend, Expo React 19 PWA terminal, Angular 22 console, and Distroless deployment.',
    decision:
      'Enforced atomic inventory, integer satang math, JWT tenant isolation, and Cloudflare Tunnel delivery.',
    limitation:
      'Hosted on a university workstation via Cloudflare Tunnel using demo store credentials.',
    highlights: {
      contribution: [
        'Built Go Modular Monolith (auth, store, product, order, report, health via interface bridges).',
        'Developed Expo React 19 PWA (barcode scan-on-enter, EMVCo PromptPay QR) & Angular 22 admin console.',
        'Packaged in Docker Distroless containers served through Cloudflare Tunnel.',
      ],
      decision: [
        'Prevented overselling and float drift via MongoDB atomic $inc (stock >= qty), Saga rollback, and int64 satang math.',
        'Enforced JWT-derived store_id (IDOR defense), idempotent daily rollups, and magic-byte media checks.',
      ],
      limitation: [
        'Served publicly via Cloudflare Tunnel (app.kitsakorn.com) from a university host instead of a VPS.',
        'Screenshots show the live store portal and terminal using a demo store account.',
      ],
    },
  },
  {
    id: 'nong-c',
    ...projectAssets.nongC,
    title: 'Nong C — Hybrid RAG AI Assistant',
    category: 'Zero-hallucination educational AI assistant',
    preview: 'ai',
    description:
      'Zero-hallucination Hybrid RAG assistant in Go and PostgreSQL 18 (pgvector + RRF) running local Gemma 4 models.',
    summary:
      'Combines 768-dim pgvector + pg_trgm RRF retrieval with a 5-stage verification pipeline running 100% on-premise via Ollama.',
    tags: [
      'Go',
      'PostgreSQL 18',
      'pgvector',
      'Ollama',
      'Gemma 4',
      'Docker',
      'Cloudflare Tunnel',
    ],
    contentStatus: 'draft',
    stage: 'Live via Cloudflare Tunnel',
    specs: [
      { label: 'Retrieval', value: 'pgvector (768d) + pg_trgm · RRF' },
      { label: 'Accuracy Gate', value: '5-stage verification · 25/25 pass' },
      { label: 'Runtime', value: 'Local Ollama ($0 API) · Tunnel' },
    ],
    contribution:
      'Built the Go Modular Monolith, PostgreSQL 18 hybrid search, async worker queue, and Messenger webhook.',
    decision:
      'Enforced strict grounding and abstention through a 5-stage pipeline running 100% on local GPU.',
    limitation:
      'Served from an on-premise university GPU via Cloudflare Tunnel; passed 25/25 RAG benchmarks.',
    highlights: {
      contribution: [
        'Engineered Go stdlib Modular Monolith (retrieval, generation, conversation, contacts, knowledge, messaging).',
        'Implemented PostgreSQL 18 hybrid RRF search, FOR UPDATE SKIP LOCKED ingestion, and <5ms contact bypass.',
        'Integrated Meta Messenger HMAC webhook and local GPU Ollama deployment.',
      ],
      decision: [
        'Built 5-stage anti-hallucination gate: query rewrite, token budget, citation/regex check, LLM-as-a-Judge, and source recheck.',
        'Ran Gemma 4 & EmbeddingGemma 100% on-premise ($0 cloud API cost) via Cloudflare Tunnel.',
      ],
      limitation: [
        'Hosted on a university GPU server (chatbot.kitsakorn.com) via Cloudflare Tunnel rather than a cloud VPS.',
        'Passed 25/25 acceptance RAG scenarios; public demo highlights web chat prior to Messenger page link.',
      ],
    },
  },
  {
    id: 'operation-phoenix',
    ...projectAssets.phoenix,
    title: 'Operation Phoenix',
    category: 'Self-healing Wi-Fi & captive portal daemon',
    preview: 'daemon',
    description:
      'Lightweight Rust systemd daemon that auto-authenticates FortiGate captive portals and heals Cloudflare Tunnel 24/7.',
    summary:
      'Polls university Wi-Fi every 30s, parses FortiGate portals via HTTP without a browser, and restarts cloudflared automatically.',
    tags: [
      'Rust',
      'Tokio',
      'Axum',
      'Reqwest',
      'Hickory DNS',
      'Systemd',
      'Polkit',
    ],
    contentStatus: 'draft',
    stage: 'Background service',
    specs: [
      { label: 'Architecture', value: 'Single-binary Rust (7 modules)' },
      { label: 'Reliability', value: '30s probe · Backoff + 25 tests' },
      { label: 'Interface', value: 'Embedded Axum dashboard (:8080)' },
    ],
    contribution:
      'Built a single-binary trait-based Rust modular monolith with embedded Axum monitoring and 25 tests.',
    decision:
      'Replaced headless browsers with lightweight HTTP parsing, IPv4 probes, SecretString, and Polkit rules.',
    limitation:
      'Runs internally on the university Linux host (:8080) with TOML profile support.',
    highlights: {
      contribution: [
        'Structured 7-module Rust binary (monitor, detector, auth, recovery, notify, state, web).',
        'Implemented deterministic decision table, exponential backoff + jitter, and async SMTP alerts (lettre).',
        'Verified with 25 unit/integration tests including a mock FortiGate server.',
      ],
      decision: [
        'Used HTTP-first form parsing (reqwest + scraper) over headless browsers for minimal memory.',
        'Forced IPv4 probes, wrapped secrets in secrecy::SecretString, halted on BadCredentials/CAPTCHA, and scoped Polkit for nmcli/cloudflared.',
      ],
      limitation: [
        'Internal Linux systemd daemon exposing status on localhost:8080 rather than a public site.',
        'Adapts to new captive portals via layered TOML profiles and the dump-portal CLI.',
      ],
    },
  },
  {
    id: 'thanwa-sdlc',
    ...projectAssets.thanwaSdlc,
    title: 'Thanwa SDLC Enterprise Platform',
    category: 'End-to-end SDLC & architecture workspace',
    preview: 'sdlc',
    description:
      'Zero-Trust SDLC & Architecture platform built with pure Go 1.23, Role-Isolated Angular 19, PostgreSQL 16, and SeaweedFS S3.',
    summary:
      'Unifies 10 Go domains (82 handlers, 26 tables) with Role-Isolated Angular 19 portals, custom AWS SigV4 S3 signing, and A4 PDF reports.',
    tags: [
      'Go 1.23',
      'Angular 19',
      'PostgreSQL 16',
      'SeaweedFS S3',
      'AWS SigV4',
      'Docker Compose',
      'Nginx',
    ],
    contentStatus: 'draft',
    stage: 'Live website',
    specs: [
      { label: 'Backend', value: 'Go 1.23 stdlib · 10 domains · 82 routes' },
      { label: 'Frontend', value: 'Role-Isolated Angular 19 Signals' },
      { label: 'Security', value: 'Custom AWS SigV4 · PBKDF2 120k' },
    ],
    contribution:
      'Architected a pure Go 1.23 Modular Monolith paired with a Role-Isolated Angular 19 workspace across 5 containers.',
    decision:
      'Implemented Zero-Trust security without external Go frameworks, including custom AWS SigV4 and Nginx proxy fixes.',
    limitation:
      'Deployed on VPS via 5 Docker containers behind Cloudflare & Nginx with Quick Access demo logins.',
    highlights: {
      contribution: [
        'Built Go 1.23 stdlib backend (10 domains, 82 handlers, 26 pgx/v5 PostgreSQL tables, 11 test files).',
        'Developed Role-Isolated Angular 19 frontend (11 user & 4 admin pages, 10 Signal stores, 5 token files, SVG Tree/ER/Topology diagrams, A4 PDF export).',
        'Orchestrated 5 Docker Compose containers inside isolated sdlc_internal_net.',
      ],
      decision: [
        'Signed Private SeaweedFS S3 URLs with custom AWS SigV4 (HMAC-SHA256) storing only bucket + object_key.',
        'Enforced PBKDF2-HMAC-SHA256 (120,000 rounds), Dual-Token HttpOnly SameSite=Strict JWT, PII log redaction, rate limiting, and Nginx /s3/ header normalization to fix SigV4 403.',
      ],
      limitation: [
        'Live at software.kitsakorn.com behind Cloudflare and Nginx reverse proxy.',
        'Sign-in portal includes Quick Access demo accounts for both User and Admin roles.',
      ],
    },
  },
  {
    id: 'seai',
    ...projectAssets.seai,
    title: 'SEAI — On-Premise AI Coding Platform',
    category: 'On-premise AI coding gateway & multi-agent backend',
    preview: 'seai',
    description:
      'On-premise Local LLM gateway and multi-agent coding orchestrator in pure Go 1.27 for VS Code (Cline) with 100% source privacy.',
    summary:
      'Zero-framework Go 1.27 gateway (8,040 LoC, SQLite WAL) providing self-healing tool repair, 4-stage multi-agent pipelines, and $0 cloud cost.',
    tags: [
      'Go 1.27',
      'SQLite WAL',
      'Ollama / vLLM',
      'OpenAI SSE',
      'Multi-Agent',
      'Distroless Docker',
    ],
    contentStatus: 'draft',
    stage: 'Internal service',
    specs: [
      { label: 'Core', value: 'Go 1.27 stdlib · 11 modules · 8,040 LoC' },
      { label: 'Pipeline', value: '4-stage Multi-Agent + race gate' },
      { label: 'Verification', value: '19 Unit/E2E tests (go test -race)' },
    ],
    contribution:
      'Architected an 11-domain Go 1.27 gateway with Pure-Go SQLite WAL, 6 SSR pages, GPU telemetry, and Distroless builds.',
    decision:
      'Built self-healing tool-call middleware, KV-cache compaction, AES-256-GCM key vaulting, and gpuSem=1 queuing.',
    limitation:
      'Scoped for trusted LAN/academic environments with swappable repository interfaces for future scaling.',
    highlights: {
      contribution: [
        'Built zero-framework Go 1.27 Modular Monolith (11 modules, 73 files, 8,040 LoC) with Pure-Go SQLite WAL (CGO_ENABLED=0).',
        'Delivered OpenAI multimodal/tool-calling SSE API, 6-page SSR dashboard (html/template), and live nvidia-smi + /api/ps telemetry.',
        'Packaged as non-root Distroless container verified by 19 tests under go test -race.',
      ],
      decision: [
        'Added self-healing middleware (XML tag repair, indentation alignment, duplicate-call breaker, auto-continue guard) and SDLC checkpointing with KV-cache compaction (110K/65K).',
        'Enforced 4-stage Multi-Agent gate (go vet + go test -race), SHA-256 + AES-256-GCM vault, PII redaction, and gpuSem = 1 semaphore.',
      ],
      limitation: [
        'Targets trusted localhost/LAN academic use (6 /ui/* SSR pages omit separate admin login; keeps up to 20 runs in memory).',
        'Single-node SQLite WAL and gpuSem=1 prioritize stability and swap cleanly to PostgreSQL/vLLM via interfaces.',
      ],
    },
  },
]

export const practices: Practice[] = [
  {
    number: '01',
    icon: 'search',
    title: 'Debug with evidence.',
    description:
      'Follow the symptom through errors, logs, and the data crossing each boundary. Make the fix explain the cause rather than just hide the symptom.',
    example:
      'BCG Platform & Thanwa SDLC: traced blank-screen states to missing API shapes and resolved multi-hop Nginx X-Forwarded-Host overrides causing AWS SigV4 403 errors.',
  },
  {
    number: '02',
    icon: 'layers',
    title: 'Give the backend clear responsibilities.',
    description:
      'Keep API handling, business logic, data access, and role-based decisions understandable as the application grows.',
    example:
      'Modular Monoliths in pure Go (10 domains in SDLC, 11 in SEAI, 6 in POS) and TypeScript/Express (BCG), communicating strictly across module interfaces.',
  },
  {
    number: '03',
    icon: 'code',
    title: 'Treat data changes as system changes.',
    description:
      'Review schema relationships and the meaning of existing records before extending the model. A new requirement can affect more than one query or screen.',
    example:
      'PostgreSQL migrations (BCG & 26 SDLC tables), pgvector + pg_trgm RRF retrieval (Nong C), SQLite WAL (SEAI), and atomic MongoDB $inc with Saga rollback (POS).',
  },
  {
    number: '04',
    icon: 'git',
    title: 'Understand the delivery path.',
    description:
      'Be able to trace how a request reaches the application—from the HTTPS entry point through the reverse proxy to the container and its service.',
    example:
      'Docker Compose & Distroless containers on VPS and university servers behind Cloudflare, Apache/Nginx reverse proxies, Cloudflare Tunnel, and a Rust systemd daemon.',
  },
  {
    number: '05',
    icon: 'check',
    title: 'Verify the paths that can fail.',
    description:
      'Prioritize missing data, access boundaries, and post-deployment behavior. Keep the distinction between a proposed check and a recorded test result clear.',
    example:
      'Verified with go test -race (19 SEAI tests, 11 SDLC suites), 25/25 Nong C RAG benchmarks, and 25 Operation Phoenix tests with a mock FortiGate server.',
  },
]
