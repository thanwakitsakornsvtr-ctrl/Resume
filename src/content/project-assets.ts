import type { ProjectAssets, ProjectScreenshot } from '../types/content'

const mushroomScreenshots: ProjectScreenshot[] = [
  {
    id: 'dashboard',
    src: '/projects/mushroom-o/mushroom-dashboard.jpg',
    width: 1265,
    height: 712,
    title: { en: 'Greenhouse conditions', th: 'ติดตามสภาพโรงเรือน' },
    alt: {
      en: 'Mushroom greenhouse dashboard displaying carbon dioxide, temperature, humidity, and the time of the latest readings.',
      th: 'หน้าสภาพโรงเรือนเห็ด แสดงค่าคาร์บอนไดออกไซด์ อุณหภูมิ ความชื้น และเวลาที่ได้รับข้อมูลล่าสุด',
    },
    caption: {
      en: 'Environmental readings appear alongside configured ranges, freshness indicators, and equipment status. Values in this screenshot reflect the capture time.',
      th: 'แสดงค่าที่วัดได้เทียบกับช่วงที่กำหนด พร้อมเวลาที่ได้รับข้อมูลและสถานะอุปกรณ์ ตัวเลขในภาพเป็นข้อมูลขณะบันทึกหน้าจอ',
    },
  },
  {
    id: 'automation',
    src: '/projects/mushroom-o/mushroom-automation.jpg',
    width: 1265,
    height: 712,
    title: { en: 'Automatic control explained', th: 'เข้าใจการทำงานอัตโนมัติ' },
    alt: {
      en: 'Greenhouse automation page explaining sensor readings, validation, and fan and misting control rules.',
      th: 'หน้าอธิบายการทำงานอัตโนมัติ เรียงขั้นตอนวัดค่า ตรวจข้อมูล และสั่งงาน พร้อมเกณฑ์ควบคุมพัดลมและเครื่องพ่นเพิ่มความชื้น',
    },
    caption: {
      en: 'The public page explains the controller’s measurement, validation, and actuation sequence, with separate start and stop conditions for each device.',
      th: 'อธิบายลำดับวัดค่า ตรวจค่าที่วัดได้ และสั่งอุปกรณ์ โดยแยกเงื่อนไขเปิดกับปิดของอุปกรณ์แต่ละชนิดให้ตรวจสอบได้',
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
    height: 534,
    title: {
      en: '6-stage SDLC project workspace',
      th: 'พื้นที่ทำงาน SDLC ครบ 6 ระยะ (Project Workspace)',
    },
    alt: {
      en: 'Thanwa SDLC Enterprise Platform project workspace showing active lifecycle metrics (12 requirements, 6 tables, 10 APIs, 3 completed phases), PDF export, and 6 stage cards from Requirements through Deploy & VPS.',
      th: 'หน้าพื้นที่ทำงาน Thanwa SDLC Enterprise Platform แสดงตัวชี้วัดโปรเจกต์ (ความต้องการ 12, ตาราง 6, API 10, เสร็จแล้ว 3 เฟส) ปุ่ม Export PDF และการ์ดขั้นตอน 6 ระยะตั้งแต่ Requirements ถึง Deploy & VPS',
    },
    caption: {
      en: 'Unified 6-stage engineering workspace covering Requirements, Design System, Implementation, Testing & QA, Completed delivery, and Deploy & VPS with PDF export and strategic brief actions.',
      th: 'พื้นที่ทำงานวิศวกรรมซอฟต์แวร์ 6 ระยะ (Requirements, Design System, Implementation, Testing & QA, Completed และ Deploy & VPS) พร้อมรายงานสรุปรวม PDF',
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
    demoUrl: undefined,
    sourceUrl: undefined,
    image: undefined,
    architectureImage: undefined,
  },
  mushroom: {
    demoUrl: 'https://mushroom.kitsakorn.com/',
    sourceUrl: undefined,
    image: mushroomScreenshots[0],
    screenshots: mushroomScreenshots,
    screenshotNote: publicCaptureNote,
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
    title: { en: 'Discover the platform', th: 'รู้จักแพลตฟอร์ม' },
    alt: {
      en: 'Smart Old Town home page introducing low-carbon products, eco-friendly actions, and participating shops.',
      th: 'หน้าแรก Smart Old Town แนะนำสินค้าลดคาร์บอน พฤติกรรมรักษ์โลก และการค้นหาร้านค้าในเครือข่าย',
    },
    caption: {
      en: 'A public entry point that introduces low-carbon shopping and guides visitors toward participating shops and point collection.',
      th: 'หน้าแรกอธิบายการเลือกสินค้าลดคาร์บอนและพฤติกรรมรักษ์โลก พร้อมนำผู้ใช้ไปค้นหาร้านค้าและเรียนรู้วิธีสะสมแต้ม',
    },
  },
  {
    id: 'map',
    src: '/projects/bcg/bcg-map.jpg',
    width: 1265,
    height: 712,
    title: { en: 'Find participating shops', th: 'ค้นหาร้านค้าบนแผนที่' },
    alt: {
      en: 'BCG shop discovery page with province filters, a shop search, an interactive map, and a matching shop list.',
      th: 'หน้าค้นหาร้านค้า BCG มีตัวกรองจังหวัด ช่องค้นหาชื่อร้าน แผนที่หมุดร้านค้า และรายการร้านที่ตรงกับตัวกรอง',
    },
    caption: {
      en: 'Province and shop-name filters connect the map with a shop list, so visitors can explore the network without sharing their location.',
      th: 'ตัวกรองจังหวัดและชื่อร้านเชื่อมแผนที่กับรายการร้านค้า ผู้ใช้จึงสำรวจเครือข่ายได้แม้ไม่อนุญาตให้เข้าถึงตำแหน่ง',
    },
  },
  {
    id: 'first-time',
    src: '/projects/bcg/bcg-first-time.jpg',
    width: 1265,
    height: 904,
    title: { en: 'First-time account access', th: 'เริ่มใช้งานบัญชี' },
    alt: {
      en: 'First-time password setup screen with phone verification, a three-step progress indicator, and partner logos below the form.',
      th: 'หน้าตั้งรหัสผ่านครั้งแรก มีฟอร์มระบุเบอร์โทร ตัวบอกขั้นตอนยืนยัน OTP และกำหนดรหัสผ่าน พร้อมโลโก้ภาคีใต้ฟอร์ม',
    },
    caption: {
      en: 'Customers who previously collected points at a shop can begin phone verification and password setup through a clear three-step flow.',
      th: 'ลูกค้าที่เคยสะสมแต้มด้วยเบอร์โทรที่ร้าน เริ่มยืนยันเบอร์และตั้งรหัสผ่านได้ โดยหน้าจอแสดงลำดับการใช้งาน 3 ขั้นตอนอย่างชัดเจน',
    },
  },
]
