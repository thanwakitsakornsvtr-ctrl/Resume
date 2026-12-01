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
    'BCG Platform brings those interests together: frontend and API work, role-based access, Prisma and PostgreSQL, and deployment with Docker on a VPS. I enjoy following the evidence behind an error and understanding how the layers of a system fit together.',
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
      'An IoT monitoring and control project for an oyster-mushroom greenhouse, connecting environmental readings with fan and misting controls.',
    tags: ['ESP32', 'MicroPython', 'SCD40', 'Node.js'],
    contentStatus: 'draft',
    stage: 'Live website',
    contribution:
      'The project connects environmental telemetry, device/server communication, and automatic equipment control. The public website presents readings, equipment status, history, and control rules; individual firmware and server contributions are being documented.',
    decision:
      'Separate monitoring from actuation: the website explains conditions and control rules while the greenhouse controller handles automatic operation. Display the time and availability of readings alongside their values.',
    limitation:
      'Screenshots document the public monitoring and automation pages at capture time. Sensor values and device availability change; individual and team contributions are still being documented.',
  },
  {
    id: 'lifelong-learning',
    ...projectAssets.lifelong,
    title: 'Lifelong Learning',
    category: 'Course discovery and online learning',
    preview: 'services',
    description:
      'An online learning platform for exploring courses, comparing fees, and reviewing lessons and activities before enrollment. The project includes frontend and backend services with PostgreSQL, Redis, and SeaweedFS.',
    tags: ['Docker Compose', 'PostgreSQL', 'Redis', 'SeaweedFS'],
    contentStatus: 'draft',
    stage: 'Live website',
    contribution:
      'Project experience across course discovery, course-information interfaces, and a multi-service application environment. Exact feature ownership and individual versus team contributions are still being documented.',
    decision:
      'Make course content, fees, dates, and learning activities discoverable before sign-in, while keeping enrollment and classroom access tied to a learner account.',
    limitation:
      'Screenshots cover public course discovery and detail pages. Some course content is marked as an example; authenticated classroom and enrollment workflows were outside this screenshot review.',
  },
  {
    id: 'sisaket-flood',
    ...projectAssets.flood,
    title: 'Sisaket Prompt',
    category: 'Water information and flood readiness',
    preview: 'flood',
    description:
      'A water-information platform developed in collaboration with Sisaket Municipality, providing station readings, rainfall and reservoir information, interactive maps, and preparedness and assistance resources.',
    tags: ['Water information', 'Interactive maps', 'Data freshness'],
    contentStatus: 'draft',
    stage: 'Live website',
    contribution:
      'Developed in collaboration with Sisaket Municipality, the public system brings station readings, map layers, and preparedness information into connected views. Detailed ownership of individual features and data integrations is still being documented.',
    decision:
      'Keep measurement times, data availability, and map legends close to the information they explain. Offer both map-based exploration and a text-oriented water-information page.',
    limitation:
      'The live public pages are documented here. Data freshness and layer availability vary by source; screenshots represent the capture time. Staff workflows and alert delivery were outside this screenshot review.',
  },
  {
    id: 'thanwa-pos',
    ...projectAssets.thanwaPos,
    title: 'Thanwa POS & Store Platform',
    category: 'Multi-tenant POS & real-time inventory',
    preview: 'pos',
    description:
      'Enterprise multi-tenant Point-of-Sale and real-time inventory platform built as a Go Modular Monolith, separating the Store POS Terminal (Expo / React Native Web PWA) and Platform Admin Console (Angular 22), and served from a university machine via Cloudflare Tunnel.',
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
    contribution:
      'Architected and built the Go Modular Monolith backend (auth, store, product, order, report, health modules via explicit interface bridges), the Expo React 19 PWA store portal with barcode scan-on-enter and EMVCo PromptPay QR, the Angular 22 admin console, and Docker Distroless deployment exposed through Cloudflare Tunnel.',
    decision:
      'Prevent overselling and precision loss using MongoDB conditional atomic $inc (stock >= qty) with Saga compensating rollback, server-authoritative integer satang (int64) arithmetic, idempotent daily sales rollups, JWT-derived store_id for IDOR prevention, magic-byte media validation, and Cloudflare Tunnel instead of a VPS.',
    limitation:
      'Hosted on a university workstation and exposed publicly via Cloudflare Tunnel (app.kitsakorn.com) rather than a dedicated VPS. Screenshots show the live store portal and POS terminal using a demo store account.',
  },
  {
    id: 'nong-c',
    ...projectAssets.nongC,
    title: 'Nong C — Hybrid RAG AI Assistant',
    category: 'Zero-hallucination educational AI assistant',
    preview: 'ai',
    description:
      'Enterprise-grade Hybrid RAG AI assistant for Software Engineering academic services, built as a Go Modular Monolith with unified PostgreSQL 18 (pgvector + pg_trgm + RRF), local Ollama models (Gemma 4 & EmbeddingGemma), and a 5-stage anti-hallucination pipeline served via Cloudflare Tunnel.',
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
    contribution:
      'Designed the Go standard-library Modular Monolith (retrieval, generation, conversation, contacts, knowledge, messaging), unified PostgreSQL 18 hybrid search (768-dim pgvector + pg_trgm with RRF), async document ingestion (FOR UPDATE SKIP LOCKED), deterministic contact directory bypass (<5ms), Meta Messenger HMAC webhook, and local GPU deployment.',
    decision:
      'Enforce zero-hallucination via strict grounding and abstention: combine query rewrite, token budgeting, citation/regex verification, LLM-as-a-Judge fact checking, and real-time source recheck—running 100% on-premise via Ollama ($0 cloud API cost) and exposed publicly through Cloudflare Tunnel.',
    limitation:
      'Runs on an on-premise university GPU server exposed via Cloudflare Tunnel (chatbot.kitsakorn.com) instead of a cloud VPS. Passed 25/25 acceptance RAG benchmark scenarios; public demo focuses on web trial before Meta Messenger integration.',
  },
  {
    id: 'operation-phoenix',
    ...projectAssets.phoenix,
    title: 'Operation Phoenix',
    category: 'Self-healing Wi-Fi & captive portal daemon',
    preview: 'daemon',
    description:
      'Lightweight Linux systemd background service in Rust that monitors university Wi-Fi and FortiGate Captive Portal sessions every 30 seconds, automatically re-authenticating and restarting Cloudflare Tunnel so local apps stay online 24/7.',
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
    contribution:
      'Built a single-binary trait-based Rust modular monolith (monitor, detector, auth, recovery, notify, state & web) with a deterministic decision table, exponential backoff with jitter, embedded Axum status dashboard, async SMTP alerts, and 25 unit/integration tests including a mock FortiGate server.',
    decision:
      'Choose HTTP-first form parsing (reqwest + scraper) over a headless browser to keep the daemon lightweight with minimal memory footprint, force IPv4 for captive-portal probes, protect secrets with secrecy::SecretString, halt on BadCredentials/CAPTCHA to avoid account lockouts, and use Polkit least-privilege rules for nmcli and cloudflared.service.',
    limitation:
      'Internal Linux infrastructure daemon running on the university host with a local Axum status dashboard on port 8080; adapts to different captive portals via layered TOML profiles and the dump-portal CLI.',
  },
  {
    id: 'thanwa-sdlc',
    ...projectAssets.thanwaSdlc,
    title: 'Thanwa SDLC Enterprise Platform',
    category: 'End-to-end SDLC & architecture workspace',
    preview: 'sdlc',
    description:
      'Enterprise SDLC & Architecture Management Platform built with pure Go 1.23 (net/http Modular Monolith across 10 domains and 82 route handlers), Angular 19 (Signals), PostgreSQL 16 (26 tables), and SeaweedFS Private S3 with custom AWS SigV4 Presigned URLs and A4 Executive PDF reporting.',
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
    contribution:
      'Architected a Domain-Driven Modular Monolith in pure Go 1.23 standard library (10 domains: auth, users, projects, requirements, designsystem, execution, deploy, maintenance, calendar, media; 82 handlers; 26 PostgreSQL tables via pgx/v5 atomic transactions; 11 unit test files) paired with a Role-Isolated Angular 19 frontend (11 user pages, 4 admin pages, 10 Signal stores, 5 categorized design token files, interactive Tree/ER/Topology SVG diagrams, and A4 Executive PDF export) across 5 Docker Compose containers.',
    decision:
      'Enforced Zero-Trust security and production resilience without external Go web frameworks: custom AWS SigV4 (HMAC-SHA256) signer for Private SeaweedFS S3 storing only bucket and object_key, PBKDF2-HMAC-SHA256 (120,000 iterations) + Dual-Token JWT in HttpOnly SameSite=Strict cookies, automatic PII JSON log redaction, proxy-aware sliding-window rate limiting, and Nginx /s3/ Host and X-Forwarded-* header normalization to resolve multi-hop reverse proxy SigV4 403 SignatureDoesNotMatch.',
    limitation:
      'Deployed via Docker Compose (5 containers inside sdlc_internal_net behind Cloudflare and Nginx reverse proxy at software.kitsakorn.com). The live sign-in portal provides Quick Access demo accounts for both User and Admin roles.',
  },
  {
    id: 'seai',
    ...projectAssets.seai,
    title: 'SEAI — On-Premise AI Coding Platform',
    category: 'On-premise AI coding gateway & multi-agent backend',
    preview: 'seai',
    description:
      'On-premise Local LLM gateway and multi-agent coding orchestrator for Software Engineering teams, serving Ollama/vLLM via an OpenAI-compatible SSE streaming API for VS Code (Cline) with zero external framework dependencies and 100% source-code privacy.',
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
    contribution:
      'Architected a zero-framework Go 1.27 Domain-Driven Modular Monolith (11 modules across 73 Go files, 8,040 LoC) with Pure-Go SQLite (modernc.org/sqlite WAL mode, CGO_ENABLED=0), a 6-page SSR management dashboard (html/template), OpenAI-compatible multimodal & tool-calling SSE endpoints, real-time GPU/Ollama telemetry (nvidia-smi + /api/ps), and a non-root Distroless container verified by 19 unit and E2E tests under go test -race.',
    decision:
      'Built self-healing agentic middleware (XML tool-tag repair, workspace indentation alignment, duplicate tool-call breaker, auto-continue loop guard), an SDLC state machine with SQLite checkpointing and KV-cache-preserving context compaction (110K/65K), a 4-stage Multi-Agent pipeline gated by go vet and go test -race, SHA-256 + AES-256-GCM API key vaulting, PII log redaction, and a single-slot GPU semaphore (gpuSem = 1) to prevent VRAM thrashing.',
    limitation:
      'Designed for trusted localhost/LAN academic environments (6 SSR /ui/* pages run without separate admin login, and Multi-Agent run history keeps up to 20 runs in memory). Single-slot GPU queuing and SQLite WAL prioritize single-node stability and can swap to vLLM/PostgreSQL via repository interfaces.',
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
      'BCG Platform: investigate the frontend error and missing data behind a blank screen, then distinguish an empty result from an actual failure.',
  },
  {
    number: '02',
    icon: 'layers',
    title: 'Give the backend clear responsibilities.',
    description:
      'Keep API handling, business logic, data access, and role-based decisions understandable as the application grows.',
    example:
      'BCG Platform: Node.js, TypeScript, and Express organized as a modular monolith, with role-based access across four kinds of users.',
  },
  {
    number: '03',
    icon: 'code',
    title: 'Treat data changes as system changes.',
    description:
      'Review schema relationships and the meaning of existing records before extending the model. A new requirement can affect more than one query or screen.',
    example:
      'BCG Platform: Prisma and PostgreSQL migrations, with province expansion treated as a design task that must account for existing data.',
  },
  {
    number: '04',
    icon: 'git',
    title: 'Understand the delivery path.',
    description:
      'Be able to trace how a request reaches the application—from the HTTPS entry point through the reverse proxy to the container and its service.',
    example:
      'Project experience with Docker, a VPS, Cloudflare-facing HTTPS, Apache reverse proxy configuration, and container/network log investigation.',
  },
  {
    number: '05',
    icon: 'check',
    title: 'Verify the paths that can fail.',
    description:
      'Prioritize missing data, access boundaries, and post-deployment behavior. Keep the distinction between a proposed check and a recorded test result clear.',
    example:
      'Verification priorities: missing or malformed data, HTTP/HTTPS responses after deployment, and compatibility after schema migrations. Recorded examples will be added.',
  },
]
