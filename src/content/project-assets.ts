import type { ProjectAssets, ProjectScreenshot } from '../types/content'

const mushroomScreenshots: ProjectScreenshot[] = [
  {
    id: 'dashboard',
    src: '/projects/mushroom-o/mushroom-dashboard.jpg',
    width: 1265,
    height: 712,
    title: { en: 'Greenhouse conditions', th: 'ติดตามสภาพโรงเรือน' },
    alt: {
      en: 'Redesigned Mushroom-O greenhouse dashboard showing temperature (23.9°C), relative humidity (84.3%), CO₂ (2382 ppm), and clear stale-data freshness indicators.',
      th: 'หน้าสภาพโรงเรือนเห็ดโฉมใหม่ แสดงอุณหภูมิ (23.9°C), ความชื้นสัมพัทธ์ (84.3%), ก๊าซ CO₂ (2382 ppm) พร้อมป้ายเตือนความสดใหม่ของข้อมูล',
    },
    caption: {
      en: 'Displays temperature, humidity, and CO₂ with explicit freshness timestamps and stale-sensor alerts when the greenhouse controller goes offline.',
      th: 'แสดงค่าอุณหภูมิ ความชื้นสัมพัทธ์ และ CO₂ พร้อมเวลาอัปเดตล่าสุดและป้ายเตือนข้อมูลเก่าชัดเจนเมื่อกล่องควบคุมขาดการติดต่อ',
    },
  },
  {
    id: 'simulation',
    src: '/projects/mushroom-o/mushroom-simulation.jpg',
    width: 1265,
    height: 712,
    title: {
      en: 'Interior greenhouse visualization',
      th: 'ภาพจำลองภายในโรงเรือน',
    },
    alt: {
      en: 'Interactive Mushroom-O greenhouse interior visualization (2.0 × 2.0 m) showing misting nozzles, mushroom shelves, 84.3% humidity overlay, and a 23.9°C thermometer gauge.',
      th: 'ภาพจำลองภายในโรงเรือนเห็ดขนาด 2.0 × 2.0 ม. แสดงหัวพ่นหมอก ชั้นก้อนเห็ด ค่าความชื้น 84.3% และปรอทวัดอุณหภูมิ 23.9°C',
    },
    caption: {
      en: 'Visualizes greenhouse dimensions (2.0 × 2.0 m), rack layout, misting nozzle state, humidity, and a live thermometer gauge for quick farmer inspection.',
      th: 'จำลองมิติโรงเรือน (2.0 × 2.0 ม.) ตำแหน่งชั้นเห็ด สถานะหัวพ่นหมอก ความชื้น และระดับปรอทอุณหภูมิให้เกษตรกรเข้าใจได้ทันที',
    },
  },
  {
    id: 'automation',
    src: '/projects/mushroom-o/mushroom-automation.jpg',
    width: 1265,
    height: 712,
    title: {
      en: 'Technician monitoring & runbook',
      th: 'หน้า Monitoring & คู่มือแก้ปัญหา',
    },
    alt: {
      en: 'Mushroom-O technician monitoring view showing ESP32 controller status (esp32-scd40-01), Tapo smart plug status, SHT40/SCD40 sensor readings, hysteresis thresholds, and troubleshooting runbooks.',
      th: 'หน้า Monitoring สำหรับช่างและทีมพัฒนา แสดงสถานะกล่อง ESP32 (esp32-scd40-01), ปลั๊กเครื่องพ่นน้ำ Tapo, ค่า SHT40/SCD40, เกณฑ์ Hysteresis และคู่มือรับมือเหตุผิดปกติ',
    },
    caption: {
      en: 'Separates technical telemetry (ESP32 offline threshold, Tapo plug state, SHT40/SCD40 hysteresis rules, and 6 troubleshooting cases) from the farmer dashboard.',
      th: 'แยกข้อมูลเชิงเทคนิค (สถานะ ESP32, ปลั๊ก Tapo, เกณฑ์ Hysteresis ของ SHT40/SCD40 และคู่มือแก้เหตุผิดปกติ 6 กรณี) ออกจากหน้าหลักของเกษตรกร',
    },
  },
]

const lifelongScreenshots: ProjectScreenshot[] = [
  {
    id: 'courses',
    src: '/projects/lifelong-learning/lifelong-courses.jpg',
    width: 1274,
    height: 717,
    title: { en: 'Find a course', th: 'ค้นหาหลักสูตรที่สนใจ' },
    alt: {
      en: 'SSKRU Lifelong course catalog with search, category and fee filters, sorting, and course cards.',
      th: 'หน้ารวมหลักสูตร SSKRU Lifelong มีช่องค้นหา ตัวกรองหมวดหมู่และค่าเรียน การเรียงลำดับ และการ์ดหลักสูตร',
    },
    caption: {
      en: 'Learners explore available courses using search, categories, fee filters, and sorting before opening a course’s details.',
      th: 'ผู้เรียนค้นหาหลักสูตร เลือกหมวดหมู่ กรองหลักสูตรฟรีหรือมีค่าเรียน และเรียงลำดับก่อนเปิดดูรายละเอียด',
    },
  },
  {
    id: 'course-detail',
    src: '/projects/lifelong-learning/lifelong-course-detail.jpg',
    width: 1274,
    height: 717,
    title: { en: 'Explore course details', th: 'ดูรายละเอียดก่อนสมัครเรียน' },
    alt: {
      en: 'An online course detail page showing the introduction, lesson and quiz counts, fee, course schedule, and account access for enrollment.',
      th: 'หน้ารายละเอียดหลักสูตรออนไลน์ แสดงคำอธิบาย จำนวนบทเรียนและแบบทดสอบ ค่าเรียน กำหนดการ และทางเข้าสู่ระบบเพื่อสมัครเรียน',
    },
    caption: {
      en: 'Course information, learning activities, fees, and dates are grouped before enrollment. Classroom access requires a learner account.',
      th: 'จัดข้อมูลหลักสูตร กิจกรรมการเรียน ค่าเรียน และช่วงเวลาไว้ก่อนสมัคร ส่วนการเข้าเรียนใช้บัญชีผู้เรียน',
    },
  },
]

const floodScreenshots: ProjectScreenshot[] = [
  {
    id: 'overview',
    src: '/projects/sisaket-flood/flood-overview.jpg',
    width: 1265,
    height: 712,
    title: {
      en: 'Water information near you',
      th: 'ติดตามสถานการณ์น้ำในพื้นที่',
    },
    alt: {
      en: 'Sisaket Prompt home page with a water-station selector, measurement timestamps, provincial trends, and links to maps and support information.',
      th: 'หน้าแรกศรีสะเกษพร้อม แสดงตัวเลือกสถานีวัดน้ำ เวลาตรวจวัด แนวโน้มระดับน้ำ และทางลัดสู่แผนที่กับข้อมูลช่วยเหลือ',
    },
    caption: {
      en: 'Visitors select a station and review water-level context and measurement times, with nearby links to maps, shelters, and assistance information.',
      th: 'ผู้ใช้เลือกสถานีเพื่อดูบริบทระดับน้ำและเวลาตรวจวัด พร้อมทางลัดไปยังแผนที่ ศูนย์พักพิง และข้อมูลขอความช่วยเหลือ',
    },
  },
  {
    id: 'map',
    src: '/projects/sisaket-flood/flood-map.jpg',
    width: 1265,
    height: 712,
    title: { en: 'Explore water map layers', th: 'สำรวจข้อมูลน้ำบนแผนที่' },
    alt: {
      en: 'Water-information map with station and reservoir markers, waterways, layer controls, and a legend.',
      th: 'แผนที่ข้อมูลน้ำ มีหมุดสถานีและอ่างเก็บน้ำ แนวลำน้ำ เครื่องมือเลือกชั้นข้อมูล และคำอธิบายสัญลักษณ์',
    },
    caption: {
      en: 'The map brings stations, reservoirs, waterways, and optional layers into one view. Layer availability and data status remain visible in the interface.',
      th: 'รวมสถานี อ่างเก็บน้ำ แนวลำน้ำ และชั้นข้อมูลที่เลือกเปิดดูได้ พร้อมแสดงสถานะและความพร้อมของข้อมูลในหน้าจอ',
    },
  },
]

const thanwaPosScreenshots: ProjectScreenshot[] = [
  {
    id: 'pos-terminal',
    src: '/projects/thanwa-pos/pos-terminal.jpg',
    width: 1265,
    height: 712,
    title: {
      en: 'Smart POS terminal & real-time stock',
      th: 'หน้าจอจุดขายหน้าร้านและสต็อกเรียลไทม์',
    },
    alt: {
      en: 'Thanwa POS terminal showing product cards with SKUs and remaining stock counts, barcode search, category filters, and the current bill summary.',
      th: 'หน้าจอจุดขาย Thanwa POS แสดงการ์ดสินค้า รหัส SKU จำนวนคงเหลือ ช่องสแกนบาร์โค้ด ตัวกรองหมวดหมู่ และสรุปรายการขายปัจจุบัน',
    },
    caption: {
      en: 'The cashier terminal displays live stock counts, supports barcode scan-on-enter, discount modes, VAT calculation, and multi-channel checkout.',
      th: 'หน้าจอแคชเชียร์แสดงสต็อกคงเหลือแบบเรียลไทม์ รองรับการสแกนบาร์โค้ด ส่วนลด ภาษี และสรุปยอดชำระหลายช่องทาง',
    },
  },
  {
    id: 'pos-portal',
    src: '/projects/thanwa-pos/pos-portal.jpg',
    width: 1265,
    height: 712,
    title: {
      en: 'Multi-tenant store portal',
      th: 'พอร์ทัลเข้าสู่ระบบร้านค้าแบบ Multi-Tenant',
    },
    alt: {
      en: 'Thanwa POS multi-tenant store portal sign-in screen with PWA install option, terminal status badge, and store account login form.',
      th: 'หน้าเข้าสู่ระบบ Thanwa POS แบบ Multi-Tenant พร้อมปุ่มติดตั้งแอป PWA สถานะจุดขาย และฟอร์มเข้าสู่ระบบร้านค้า',
    },
    caption: {
      en: 'Each store signs in to an isolated tenant workspace, installable as a standalone PWA and served publicly via Cloudflare Tunnel.',
      th: 'แต่ละสาขาเข้าสู่ระบบแยกข้อมูลอิสระแบบ Multi-Tenant รองรับการติดตั้งเป็น PWA และเปิดให้เข้าถึงผ่าน Cloudflare Tunnel',
    },
  },
]

const nongCScreenshots: ProjectScreenshot[] = [
  {
    id: 'nong-c-home',
    src: '/projects/nong-c/nong-c-home.jpg',
    width: 1265,
    height: 712,
    title: {
      en: 'SE AI assistant & suggested queries',
      th: 'หน้าหลักผู้ช่วย AI น้องซีและคำถามแนะนำ',
    },
    alt: {
      en: 'Nong C Software Engineering chatbot interface with development status, suggested questions, and chat input.',
      th: 'หน้าหลักแชตบอตน้องซีของสาขาวิศวกรรมซอฟต์แวร์ แสดงสถานะการพัฒนา คำถามแนะนำที่มีข้อมูลรองรับ และช่องพิมพ์ข้อความ',
    },
    caption: {
      en: 'A grounded RAG assistant for Software Engineering academic services, running local Gemma 4 and EmbeddingGemma models via Ollama.',
      th: 'ผู้ช่วยอัจฉริยะด้านบริการการศึกษาของสาขา SE รันโมเดล Gemma 4 และ EmbeddingGemma แบบ On-Premise ผ่าน Ollama',
    },
  },
  {
    id: 'nong-c-reply',
    src: '/projects/nong-c/nong-c-reply.jpg',
    width: 1265,
    height: 712,
    title: {
      en: 'Grounded Hybrid RAG response',
      th: 'การตอบคำถามจากหลักฐานด้วย Hybrid RAG',
    },
    alt: {
      en: 'Nong C chatbot answering a student question about the 500-baht damage deposit refund using verified university documents.',
      th: 'หน้าจอแชตบอตน้องซีตอบคำถามเรื่องค่าประกันของเสียหาย 500 บาท โดยอ้างอิงจากเอกสารทางการของสาขา',
    },
    caption: {
      en: 'Hybrid retrieval (pgvector + pg_trgm with RRF) and a 5-stage verification pipeline ensure answers stay strictly grounded in official documents.',
      th: 'ค้นหาแบบไฮบริด (pgvector + pg_trgm ด้วย RRF) ร่วมกับไปป์ไลน์ตรวจสอบ 5 ขั้น เพื่อให้คำตอบตรงตามเอกสารอ้างอิงจริง',
    },
  },
]

const phoenixScreenshots: ProjectScreenshot[] = [
  {
    id: 'phoenix-dashboard',
    src: '/projects/operation-phoenix/phoenix-dashboard.jpg',
    width: 1265,
    height: 712,
    title: {
      en: 'Embedded Axum status & incident dashboard',
      th: 'หน้าแดชบอร์ดติดตามสถานะและประวัติเหตุการณ์',
    },
    alt: {
      en: 'Operation Phoenix web dashboard showing healthy Wi-Fi status on @SSKRUNET, online connectivity, authentication state, uptime, and recent incident logs.',
      th: 'หน้าเว็บแดชบอร์ด Operation Phoenix แสดงสถานะ Wi-Fi @SSKRUNET การเชื่อมต่ออินเทอร์เน็ต การยืนยันตัวตน Uptime และตารางประวัติเหตุการณ์ล่าสุด',
    },
    caption: {
      en: 'The embedded Axum dashboard on localhost:8080 displays real-time Wi-Fi, internet, and captive-portal state alongside recent recovery incidents.',
      th: 'หน้าแดชบอร์ด Axum ที่ฝังมากับบริการบน localhost:8080 แสดงสถานะ Wi-Fi อินเทอร์เน็ต Captive Portal และบันทึกการกู้คืนย้อนหลังแบบเรียลไทม์',
    },
  },
]

const thanwaSdlcScreenshots: ProjectScreenshot[] = [
  {
    id: 'sdlc-workspace',
    src: '/projects/thanwa-sdlc/sdlc-workspace.jpg',
    width: 1024,
    height: 536,
    title: {
      en: 'SDLC sequential pipeline workspace',
      th: 'พื้นที่ทำงาน SDLC แบบลำดับขั้น (Sequential Pipeline)',
    },
    alt: {
      en: 'Thanwa SDLC Enterprise Platform sequential pipeline workspace showing project summary metrics (12 requirements, 6 tables / 10 APIs, 2 completed phases), PDF export, and ordered stages 01 through 06 with status pills.',
      th: 'หน้าพื้นที่ทำงาน Thanwa SDLC Enterprise Platform แบบ Sequential Pipeline (01..07) แสดงตัวชี้วัด (ความต้องการ 12 ข้อ, ตาราง 6 / API 10, เฟสเสร็จสมบูรณ์ 2 เฟส) ปุ่ม Export PDF และรายการขั้นตอน 01–06',
    },
    caption: {
      en: 'Unified 7-stage sequential SDLC ledger covering Requirements, Design System, Implementation, Testing & QA, Completed delivery, and Deploy & VPS with PDF export and strategic brief actions.',
      th: 'มุมมองลำดับขั้น SDLC (01..07) แบบสะอาดตา ไล่ตั้งแต่ Requirements, Design System, Implementation, Testing & QA, Completed ไปจนถึง Deploy & VPS พร้อมปุ่มออกรายงาน PDF',
    },
  },
  {
    id: 'sdlc-portal',
    src: '/projects/thanwa-sdlc/sdlc-portal.jpg',
    width: 1265,
    height: 712,
    title: {
      en: 'Role-isolated executive portal',
      th: 'พอร์ทัลเข้าสู่ระบบแบบแยกบทบาท (Role-Isolated)',
    },
    alt: {
      en: 'Thanwa SDLC Enterprise Platform sign-in screen featuring corporate email login, quick demo access for User and Admin accounts, and Cupertino Obsidian & Gold styling.',
      th: 'หน้าเข้าสู่ระบบ Thanwa SDLC Enterprise Platform พร้อมการยืนยันตัวตนบัญชีองค์กร ปุ่มทดสอบ User และ Admin Account ในดีไซน์ Cupertino Obsidian & Gold',
    },
    caption: {
      en: 'Role-isolated Angular 19 build targets (:4200 user / :4201 admin) backed by Dual-Token JWT (PBKDF2-HMAC-SHA256) and served behind Nginx reverse proxy.',
      th: 'แยกพอร์ทัล Angular 19 ตามบทบาท (:4200 User / :4201 Admin) ยืนยันตัวตนด้วย Dual-Token JWT (PBKDF2-HMAC-SHA256) ผ่าน Nginx Reverse Proxy',
    },
  },
]

const publicCaptureNote = {
  en: 'Captured from the public website on 26 October 2026. Screenshots show the data available at capture time.',
  th: 'บันทึกจากหน้าเว็บสาธารณะเมื่อ 26 ต.ค. 2569 ภาพแสดงข้อมูล ณ เวลาที่บันทึก',
}

const tunnelCaptureNote = {
  en: 'Captured from the live application served via Cloudflare Tunnel on 15 November 2026.',
  th: 'บันทึกจากระบบจริงที่เผยแพร่ผ่าน Cloudflare Tunnel เมื่อ 15 พ.ย. 2569',
}

// Shared by English and Thai. Omit external links until their URLs are confirmed.
export const projectAssets: Record<
  | 'bcg'
  | 'mushroom'
  | 'lifelong'
  | 'flood'
  | 'thanwaPos'
  | 'nongC'
  | 'phoenix'
  | 'thanwaSdlc'
  | 'seai',
  ProjectAssets
> = {
  bcg: {
    demoUrl: 'https://oldtown.kitsakorn.com/',
    sourceUrl: undefined,
    image: undefined,
    architectureImage: undefined,
  },
  mushroom: {
    demoUrl: 'https://mushroom.kitsakorn.com/',
    sourceUrl: undefined,
    image: mushroomScreenshots[0],
    screenshots: mushroomScreenshots,
    screenshotNote: {
      en: 'Captured from mushroom.kitsakorn.com on 4 December 2026.',
      th: 'บันทึกจากเว็บไซต์จริง (mushroom.kitsakorn.com) เมื่อ 4 ธ.ค. 2569',
    },
  },
  lifelong: {
    demoUrl: 'https://lifelong.kitsakorn.com/',
    sourceUrl: undefined,
    image: lifelongScreenshots[0],
    screenshots: lifelongScreenshots,
    screenshotNote: {
      en: 'Captured from the public website on 26 October 2026. Some courses contain example content; the classroom is accessed after sign-in.',
      th: 'บันทึกจากหน้าเว็บสาธารณะเมื่อ 26 ต.ค. 2569 บางหลักสูตรมีเนื้อหาตัวอย่าง ส่วนห้องเรียนต้องเข้าสู่ระบบ',
    },
  },
  flood: {
    demoUrl: 'https://sisaket-prompt.next-th.com/',
    sourceUrl: undefined,
    image: floodScreenshots[0],
    screenshots: floodScreenshots,
    screenshotNote: publicCaptureNote,
  },
  thanwaPos: {
    demoUrl: 'https://app.kitsakorn.com/',
    sourceUrl: undefined,
    image: thanwaPosScreenshots[0],
    screenshots: thanwaPosScreenshots,
    screenshotNote: tunnelCaptureNote,
  },
  nongC: {
    demoUrl: 'https://chatbot.kitsakorn.com/',
    sourceUrl: undefined,
    image: nongCScreenshots[0],
    screenshots: nongCScreenshots,
    screenshotNote: tunnelCaptureNote,
  },
  phoenix: {
    demoUrl: undefined,
    sourceUrl: undefined,
    image: phoenixScreenshots[0],
    screenshots: phoenixScreenshots,
    screenshotNote: {
      en: 'Captured from the live local Axum dashboard (port 8080) on 15 November 2026.',
      th: 'บันทึกจากหน้าเว็บแดชบอร์ด Axum ของบริการจริง (พอร์ต 8080) เมื่อ 15 พ.ย. 2569',
    },
  },
  thanwaSdlc: {
    demoUrl: 'https://software.kitsakorn.com/',
    sourceUrl: undefined,
    image: thanwaSdlcScreenshots[0],
    screenshots: thanwaSdlcScreenshots,
    screenshotNote: {
      en: 'Captured from the live deployment behind Nginx reverse proxy and Docker Compose on 1 December 2026.',
      th: 'บันทึกจากระบบจริงที่ติดตั้งด้วย Docker Compose และ Nginx Reverse Proxy เมื่อ 1 ธ.ค. 2569',
    },
  },
  seai: {
    demoUrl: undefined,
    sourceUrl: undefined,
    image: undefined,
  },
}

export const bcgScreenshots: ProjectScreenshot[] = [
  {
    id: 'home',
    src: '/projects/bcg/bcg-home.jpg',
    width: 1265,
    height: 712,
    title: {
      en: 'Discover low-carbon districts',
      th: 'หน้าแรกและทางเลือกจังหวัด',
    },
    alt: {
      en: 'Smart Old Town home page at oldtown.kitsakorn.com showing NFC tap-to-earn highlights and quick province selection for Yasothon (21 shops) and Nakhon Phanom (28 shops).',
      th: 'หน้าแรก Smart Old Town ที่ oldtown.kitsakorn.com แสดงจุดเด่นการแตะ NFC สะสมแต้ม และกล่องเลือกจังหวัดยโสธร (21 ร้าน) และนครพนม (28 ร้าน)',
    },
    caption: {
      en: 'Public entry point featuring NFC tap-to-collect flow and instant province entry for Yasothon and Nakhon Phanom Old Town districts.',
      th: 'หน้าแรกแนะนำระบบแตะ NFC สะสมแต้มโดยไม่ต้องลงแอป พร้อมทางเข้าสู่ย่านเมืองเก่ายโสธรและนครพนมได้ทันที',
    },
  },
  {
    id: 'map',
    src: '/projects/bcg/bcg-map.jpg',
    width: 1265,
    height: 712,
    title: {
      en: 'Illustrated old-town map',
      th: 'แผนที่ภาพประกอบเมืองนครพนม',
    },
    alt: {
      en: 'Smart Old Town illustrated city map for Nakhon Phanom riverside zone with landmarks, participating green shops, street-map toggle, and A3/A2 poster export.',
      th: 'แผนที่ภาพประกอบเมืองนครพนมโซนริมโขง แสดงจุดสำคัญคู่เมือง ร้านค้ารักษ์โลก ปุ่มสลับแผนที่ถนนจริง และส่งออกโปสเตอร์ A3/A2',
    },
    caption: {
      en: 'Interactive illustrated map of Nakhon Phanom’s riverside district with landmark/shop filters, street-map toggle, and printable A3/A2 poster export.',
      th: 'แผนที่ภาพประกอบตัวเมืองนครพนมโซนริมโขง กรองแลนด์มาร์กและร้านค้า สลับดูแผนที่ถนนจริง และส่งออกโปสเตอร์ A3/A2 ได้',
    },
  },
  {
    id: 'first-time',
    src: '/projects/bcg/bcg-first-time.jpg',
    width: 1265,
    height: 904,
    title: {
      en: 'Unified account portal',
      th: 'พอร์ทัลเข้าสู่ระบบและภาคีเครือข่าย',
    },
    alt: {
      en: 'Smart Old Town unified sign-in and registration screen supporting members, shops, municipalities, and admins alongside project partner agency logos.',
      th: 'หน้าเข้าสู่ระบบและสมัครสมาชิก Smart Old Town รองรับสมาชิก ร้านค้า เทศบาล และผู้ดูแลระบบ พร้อมโลโก้ภาคีเครือข่ายผู้สนับสนุนโครงการ',
    },
    caption: {
      en: 'Role-unified sign-in and registration flow serving members, merchants, municipalities, and administrators with partner attribution.',
      th: 'หน้าเข้าสู่ระบบและสมัครสมาชิกแบบรวมศูนย์ รองรับทั้งสมาชิกทั่วไป ร้านค้า เทศบาล และผู้ดูแลระบบ พร้อมแสดงภาคีเครือข่าย',
    },
  },
]
