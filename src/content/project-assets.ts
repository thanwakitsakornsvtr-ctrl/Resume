import type { ProjectAssets, ProjectScreenshot } from '../types/content'

const mushroomScreenshots: ProjectScreenshot[] = [
  {
    id: 'dashboard',
    src: '/projects/mushroom-o/mushroom-dashboard.jpg',
    width: 1265,
    height: 712,
    title: { en: 'Greenhouse conditions', th: 'ติดตามสภาพโรงเรือน' },
    alt: {
      en: 'Mushroom-O greenhouse overview showing temperature (26.1°C, warm), relative humidity (85.8%, good), a CO₂ card with no reading yet, and an alert that the mister plug cannot be reached.',
      th: 'หน้าภาพรวมโรงเรือนเห็ด แสดงอุณหภูมิ 26.1°C (อุ่น) ความชื้นสัมพัทธ์ 85.8% (ชื้นดี) การ์ด CO₂ ที่ยังไม่มีค่า และแถบแจ้งเตือนว่าติดต่อปลั๊กเครื่องพ่นน้ำไม่ได้',
    },
    caption: {
      en: 'Shows temperature, humidity, and CO₂ with their ideal ranges and plain-language status badges, and raises a banner when a device stops reporting.',
      th: 'แสดงอุณหภูมิ ความชื้นสัมพัทธ์ และ CO₂ พร้อมช่วงค่าที่เหมาะสมและป้ายสถานะภาษาง่าย ๆ และขึ้นแถบเตือนทันทีเมื่ออุปกรณ์ใดหยุดรายงาน',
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
      en: 'Mushroom-O 2 × 2 m greenhouse interior visualization with 1.2 m mushroom shelves on both sides, misting nozzles at rest, an 85.7% humidity overlay, a 26.1°C thermometer gauge, and a colour legend for humidity and temperature ranges.',
      th: 'ภาพจำลองภายในโรงเรือนขนาด 2 × 2 ม. มีชั้นก้อนเห็ดสูง 1.2 ม. ทั้งสองฝั่ง หัวพ่นหมอกอยู่ในสถานะปิดพัก ค่าความชื้น 85.7% ปรอทวัดอุณหภูมิ 26.1°C และคำอธิบายสีช่วงความชื้นกับอุณหภูมิ',
    },
    caption: {
      en: 'Visualizes the rack layout, misting nozzle state, live humidity, and a thermometer gauge, with a colour legend so farmers can read the condition at a glance.',
      th: 'จำลองตำแหน่งชั้นเห็ด สถานะหัวพ่นหมอก ความชื้นปัจจุบัน และปรอทอุณหภูมิ พร้อมคำอธิบายสีให้เกษตรกรอ่านสภาพโรงเรือนได้ในพริบตา',
    },
  },
  {
    id: 'automation',
    src: '/projects/mushroom-o/mushroom-automation.jpg',
    width: 1265,
    height: 712,
    title: {
      en: 'Technician diagnostics',
      th: 'ระบบช่างและวินิจฉัยอุปกรณ์',
    },
    alt: {
      en: 'Mushroom-O technician diagnostics page showing the ESP32 controller (esp32-scd40-01) online, the Tapo mister plug unreachable, latest SHT40 readings with I2C addresses 0x44 and 0x62, and control parameters for hysteresis (on below 80%, off at 88%) and the fail-safe cutoff.',
      th: 'หน้าระบบช่างและวินิจฉัยอุปกรณ์ แสดงกล่อง ESP32 (esp32-scd40-01) ออนไลน์ปกติ ปลั๊ก Tapo ติดต่อไม่ได้ ค่าหัววัด SHT40 ล่าสุดพร้อมที่อยู่ I2C 0x44 และ 0x62 และพารามิเตอร์ Hysteresis (เปิดพ่นต่ำกว่า 80% ปิดที่ 88%) กับระบบนิรภัย Fail-Safe',
    },
    caption: {
      en: 'Keeps technical diagnostics (device status, sensor parameters, SHT40 vs SCD40 comparison, control log, and a 6-case runbook) separate from the farmer dashboard.',
      th: 'แยกข้อมูลเชิงเทคนิค (สถานะอุปกรณ์ พารามิเตอร์หัววัด ตารางเทียบ SHT40 กับ SCD40 บันทึกการตัดสินใจ และคู่มือแก้ปัญหา 6 กรณี) ออกจากหน้าหลักของเกษตรกร',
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
    id: 'sdlc-landing',
    src: '/projects/thanwa-sdlc/sdlc-landing.jpg',
    width: 1265,
    height: 712,
    title: {
      en: 'Public landing page',
      th: 'หน้า Landing สาธารณะ',
    },
    alt: {
      en: 'Software SDLC landing page with the headline about managing the full software development life cycle, sign-in and explore buttons, an animated 7-stage pipeline diagram from Charter to Ops, and a four-column overview strip.',
      th: 'หน้า Landing ของ Software SDLC มีหัวข้อบริหารวงจรพัฒนาซอฟต์แวร์ครบทุกขั้นตอน ปุ่มเข้าสู่ระบบและสำรวจ 7 ระยะ แผนภาพไปป์ไลน์ 7 ระยะแบบเคลื่อนไหวตั้งแต่ Charter ถึง Ops และแถบภาพรวม 4 คอลัมน์',
    },
    caption: {
      en: 'Public landing page at software.kitsakorn.com introducing the platform, with an animated pipeline that walks through all seven SDLC stages.',
      th: 'หน้า Landing สาธารณะที่ software.kitsakorn.com แนะนำแพลตฟอร์ม พร้อมไปป์ไลน์เคลื่อนไหวที่ไล่ครบทั้ง 7 ระยะของ SDLC',
    },
  },
  {
    id: 'sdlc-features',
    src: '/projects/thanwa-sdlc/sdlc-features.jpg',
    width: 1265,
    height: 712,
    title: {
      en: '7-stage SDLC capabilities',
      th: 'ความสามารถตาม 7 ระยะ SDLC',
    },
    alt: {
      en: 'Software SDLC capabilities section with a seven-tab stage selector (Project Charter, Requirements, System Design, Implementation, Testing & QA, Delivered Work, Maintenance), the selected stage summary, and feature cards for planning and architecture.',
      th: 'ส่วนความสามารถของระบบ มีแท็บเลือก 7 ระยะ (Project Charter, Requirements, System Design, Implementation, Testing & QA, Delivered Work, Maintenance) สรุปรายละเอียดระยะที่เลือก และการ์ดฟีเจอร์ด้านการวางแผนและสถาปัตยกรรม',
    },
    caption: {
      en: 'Visitors click through each SDLC stage to see its deliverables, followed by what users get after signing in: charter, ER and API spec, QA with PDF reports, and team tools.',
      th: 'ผู้เข้าชมคลิกดูสิ่งส่งมอบของแต่ละระยะได้ ตามด้วยสิ่งที่ผู้ใช้ได้รับหลังเข้าสู่ระบบ ทั้งกฎบัตร ER และ API Spec งาน QA พร้อมรายงาน PDF และเครื่องมือทีม',
    },
  },
  {
    id: 'sdlc-tools',
    src: '/projects/thanwa-sdlc/sdlc-tools.jpg',
    width: 1265,
    height: 712,
    title: {
      en: 'Free CLI tools',
      th: 'เครื่องมือแจกฟรี',
    },
    alt: {
      en: 'Software SDLC free tools section explaining the manual generator and AI Skills library, with three copyable terminal steps: install via npx, run manual:init, and run manual:all to capture screens, audit the UI, and build a PDF.',
      th: 'ส่วนเครื่องมือแจกฟรี อธิบายชุดคำสั่งทำคู่มือและคลัง AI Skills พร้อมคำสั่ง Terminal 3 ขั้นที่คัดลอกได้ คือติดตั้งผ่าน npx รัน manual:init และรัน manual:all เพื่อถ่ายภาพหน้าจอ ตรวจ UI และสร้าง PDF',
    },
    caption: {
      en: 'Publishes the in-house manual generator as a one-command install that adds no dependencies, with a PDPA note on keeping real credentials out of committed files.',
      th: 'เปิดให้ใช้เครื่องมือสร้างคู่มือที่ทำขึ้นเองแบบติดตั้งคำสั่งเดียว ไม่เพิ่ม Dependency พร้อมหมายเหตุ PDPA ห้ามใส่รหัสผ่านหรือข้อมูลจริงในไฟล์ที่ commit',
    },
  },
  {
    id: 'sdlc-login',
    src: '/projects/thanwa-sdlc/sdlc-login.png',
    width: 1265,
    height: 712,
    title: {
      en: 'Workspace sign-in',
      th: 'หน้าเข้าสู่ระบบ Workspace',
    },
    alt: {
      en: 'Software SDLC sign-in page split in two: the left panel lists the seven SDLC stages on a vertical timeline, and the right panel has email and password fields with a sign-in button.',
      th: 'หน้าเข้าสู่ระบบ Software SDLC แบ่งสองฝั่ง ซ้ายแสดงไทม์ไลน์ 7 ระยะของ SDLC ขวาเป็นช่องอีเมล รหัสผ่าน และปุ่มเข้าสู่ระบบ',
    },
    caption: {
      en: 'Accounts are created by an organization administrator; the sign-in screen reminds users of the seven-stage workflow they are entering.',
      th: 'บัญชีผู้ใช้สร้างโดยผู้ดูแลระบบขององค์กร หน้าเข้าสู่ระบบแสดงลำดับงาน 7 ระยะที่ผู้ใช้กำลังจะเข้าไปทำงาน',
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
      en: 'Captured from mushroom.kitsakorn.com on 17 December 2026.',
      th: 'บันทึกจากเว็บไซต์จริง (mushroom.kitsakorn.com) เมื่อ 17 ธ.ค. 2569',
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
      en: 'Captured from software.kitsakorn.com on 17 December 2026. Only public pages are shown: the landing page sections and sign-in.',
      th: 'บันทึกจาก software.kitsakorn.com เมื่อ 17 ธ.ค. 2569 แสดงเฉพาะหน้าที่เปิดสาธารณะ ได้แก่ส่วนต่าง ๆ ของหน้า Landing และหน้าเข้าสู่ระบบ',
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
    id: 'landing-page',
    src: '/projects/bcg/bcg-landing-page.png',
    width: 1847,
    height: 960,
    title: {
      en: 'Smart Old Town landing page',
      th: 'หน้าแรก Smart Old Town',
    },
    alt: {
      en: 'Smart Old Town public landing page introducing the low-carbon rewards program, with options to enter the Yasothon and Nakhon Phanom districts.',
      th: 'หน้าแรก Smart Old Town แนะนำโครงการสะสมแต้มคาร์บอนต่ำ พร้อมทางเลือกเข้าสู่เครือข่ายร้านค้าในจังหวัดยโสธรและนครพนม',
    },
    caption: {
      en: 'Introduces the rewards program and lets visitors choose a province to explore participating shops.',
      th: 'แนะนำระบบสะสมแต้มและให้ผู้เข้าชมเลือกจังหวัดเพื่อสำรวจร้านค้าที่เข้าร่วม',
    },
  },
  {
    id: 'login-portal',
    src: '/projects/bcg/bcg-login-portal.png',
    width: 1847,
    height: 960,
    title: {
      en: 'Smart Old Town sign-in',
      th: 'หน้าเข้าสู่ระบบ Smart Old Town',
    },
    alt: {
      en: 'Smart Old Town sign-in page with a member registration option, help link, and phone or email and password fields.',
      th: 'หน้าเข้าสู่ระบบ Smart Old Town มีทางเลือกสมัครสมาชิก ลิงก์คู่มือ และช่องกรอกเบอร์โทรศัพท์หรืออีเมลกับรหัสผ่าน',
    },
    caption: {
      en: 'The sign-in form sits alongside links to registration and the user guide.',
      th: 'แบบฟอร์มเข้าสู่ระบบอยู่คู่กับทางไปสมัครสมาชิกและคู่มือใช้งาน',
    },
  },
]
