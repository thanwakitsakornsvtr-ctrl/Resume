import * as en from './portfolio'

export const thaiContent: typeof en = {
  ...en,
  profile: {
    ...en.profile,
    role: 'Junior Software Engineer',
    headline: ['พัฒนาระบบที่ใช้งานได้', 'ตั้งแต่โค้ดถึงการติดตั้ง'],
    introduction:
      'ผมธันวา นักศึกษาวิศวกรรมซอฟต์แวร์ที่สนใจ Backend และ Full-stack ลงมือทำตั้งแต่ API แบบจำลองข้อมูล ไปจนถึงการนำระบบขึ้นใช้งาน เพื่อเปลี่ยนโจทย์จริงให้เป็นซอฟต์แวร์ที่มีประโยชน์',
    focus: [
      'Backend และออกแบบระบบ',
      'พัฒนา Full-stack',
      'Docker และการติดตั้งระบบ',
    ],
    about:
      'ผมกำลังศึกษาด้านวิศวกรรมซอฟต์แวร์ และสร้างประสบการณ์ผ่านการพัฒนาระบบจริง สนใจทั้งสถาปัตยกรรม Backend การออกแบบฐานข้อมูล และการเชื่อมระบบให้ตอบโจทย์คนที่ใช้งาน',
    interests:
      'ตั้งแต่ BCG Platform, Thanwa SDLC, SEAI, Thanwa POS ไปจนถึงน้องซี ผมนำสถาปัตยกรรม Modular Monolith ด้วย Go และ TypeScript แบบจำลองข้อมูล PostgreSQL/SQLite/MongoDB ความปลอดภัย Zero-Trust และการติดตั้งบน Docker ร่วมกับ Nginx หรือ Cloudflare Tunnel มาเชื่อมต่อเป็นระบบจริง ผมชอบการตามหาสาเหตุจากหลักฐานและเข้าใจการทำงานร่วมกันของทุกชั้นระบบ',
    principles: [
      'แก้ปัญหาจากหลักฐาน',
      'แบ่งความรับผิดชอบให้ชัด',
      'ทำให้การส่งมอบทำซ้ำได้',
    ],
    education: { field: 'วิศวกรรมซอฟต์แวร์', status: 'กำลังศึกษา' },
  },
  navigation: [
    { id: 'featured-project', label: 'ผลงาน' },
    { id: 'case-studies', label: 'วิธีคิด' },
    { id: 'practices', label: 'แนวปฏิบัติ' },
    { id: 'about', label: 'เกี่ยวกับผม' },
  ],
  architectureLayers: [
    {
      number: '01',
      name: 'ผู้ใช้และหน้าจอ',
      detail: 'Frontend สำหรับผู้ใช้สี่บทบาท',
      tags: ['ลูกค้า', 'ร้านค้า', 'เทศบาล', 'ผู้ดูแลระบบ'],
    },
    {
      number: '02',
      name: 'แอปพลิเคชันและโดเมน',
      detail: 'Node.js · TypeScript · Express · Modular Monolith',
      tags: ['API', 'กฎการทำงาน', 'การตรวจสิทธิ์'],
    },
    {
      number: '03',
      name: 'ข้อมูลและการจัดเก็บ',
      detail: 'Prisma ORM · PostgreSQL',
      tags: ['Schema', 'ความสัมพันธ์', 'Migration'],
    },
  ],
  architecture: {
    caption: 'BCG PLATFORM / ภาพรวมระบบ',
    connectors: ['คำขอและผลตอบกลับจาก API', 'การอ่านเขียนข้อมูลและ Migration'],
    deployment: ['Cloudflare / HTTPS', 'Apache reverse proxy', 'Docker / VPS'],
    note: 'ภาพรวมโครงสร้างระบบ โดยกำลังจัดทำรายละเอียด Configuration และการติดตั้งเพิ่มเติม',
  },
  featuredProject: {
    ...en.featuredProject,
    eyebrow: 'สินค้าลดคาร์บอนและการรักษ์โลกในชีวิตประจำวัน',
    description:
      'แพลตฟอร์ม BCG Old Town ที่พัฒนาร่วมกับเทศบาลยโสธรและเทศบาลนครพนม สำหรับย่านเมืองเก่า เมืองน่าเที่ยว เชื่อมสินค้าลดคาร์บอน พฤติกรรมรักษ์โลก การสะสมแต้ม และสิทธิประโยชน์จากร้านค้า พร้อมหน้าจอและสิทธิ์การใช้งานสำหรับลูกค้า ร้านค้า เทศบาล และผู้ดูแลระบบ',
    stage: 'นำขึ้นใช้งานแล้ว',
    scope: 'ประสบการณ์จากโปรเจกต์ Full-stack',
    problem:
      'กิจกรรมด้านสิ่งแวดล้อมในย่านเมืองเก่ายโสธรและนครพนมมีผู้เกี่ยวข้องหลายกลุ่ม ลูกค้าเข้าร่วมกิจกรรม ร้านค้าดูแลคะแนนและธุรกรรม เทศบาลประเมินกิจกรรม และผู้ดูแลระบบจัดการภาพรวม แต่ละกลุ่มต้องมีหน้าที่และสิทธิ์ที่ชัดเจน',
    responsibility:
      'เชื่อม Frontend กับ API และดูแลสถานะผิดพลาด พัฒนา API และ Business Logic จัดการสิทธิ์ตามบทบาท ออกแบบ Schema/Migration ด้วย Prisma และ PostgreSQL และติดตั้งด้วย Docker บน VPS พร้อม HTTPS และ Reverse Proxy โดยกำลังสรุปขอบเขตงานส่วนบุคคลและส่วนที่ทำร่วมกับทีมเพิ่มเติม',
    decisions: [
      {
        title: 'บทบาทต่างกัน ขอบเขตชัดเจน',
        description:
          'แยกหน้าที่ของลูกค้า ร้านค้า เทศบาล และผู้ดูแลระบบ ผ่านการควบคุมสิทธิ์ตามบทบาท',
      },
      {
        title: 'Backend ที่มีโครงสร้าง',
        description:
          'จัด API และ Business Logic เป็น TypeScript Modular Monolith และใช้ Prisma ดูแลแบบจำลองข้อมูล',
      },
      {
        title: 'ไปให้ไกลกว่าเครื่องพัฒนา',
        description:
          'ทำงานกับ Docker, VPS, HTTPS, Reverse Proxy และ Log เพื่อให้ระบบเข้าถึงได้จากภายนอก',
      },
    ],
    limitations:
      'ภาพหน้าจอแสดงแอปพลิเคชันปัจจุบันในสภาพแวดล้อมพัฒนา บางหน้ามีข้อมูลทดสอบ ส่วนลิงก์ Demo ภายนอกและขอบเขตงานส่วนบุคคลกับส่วนที่ทำร่วมกับทีมกำลังจัดทำเพิ่มเติม',
  },
  workspace: {
    name: 'BCG Platform',
    description: 'เชื่อมการมีส่วนร่วมด้านสิ่งแวดล้อมผ่านผู้ใช้สี่บทบาท',
    label: 'ขอบเขตโปรเจกต์ / ภาพประกอบภาพรวม',
    roles: [
      {
        id: 'customers',
        title: 'ลูกค้า',
        description: 'เข้าร่วมกิจกรรมและสะสมคะแนน',
      },
      {
        id: 'merchants',
        title: 'ร้านค้า',
        description: 'ดูแลธุรกรรมและจัดการคะแนน',
      },
      {
        id: 'municipalities',
        title: 'เทศบาล',
        description: 'ประเมินกิจกรรมด้านสิ่งแวดล้อม',
      },
      {
        id: 'admins',
        title: 'ผู้ดูแลระบบ',
        description: 'จัดการแพลตฟอร์มและข้อมูล',
      },
    ],
    flow: ['การมีส่วนร่วม', 'กิจกรรมและธุรกรรม', 'ประเมินและดูแลภาพรวม'],
    note: 'ภาพประกอบบทบาทผู้ใช้และลำดับการทำงานภายในแพลตฟอร์ม',
  },
  caseStudies: [
    {
      ...en.caseStudies[0]!,
      category: 'BCG Platform / การวิเคราะห์ปัญหา',
      title: 'เปลี่ยนหน้าจอว่างให้บอกสิ่งที่เกิดขึ้น',
      summary:
        'ตรวจสอบข้อมูลที่ขาดหายใน Frontend และเปลี่ยนหน้าจอว่างที่ไม่มีคำอธิบายให้เป็นสถานะที่ผู้ใช้เข้าใจได้',
      tags: ['การจัดการข้อผิดพลาด', 'ขอบเขตข้อมูล'],
      recordLabel: 'บันทึกจากโปรเจกต์',
      problem:
        'หน้าจอ BCG บางส่วนไม่แสดงข้อมูลตามที่คาด เมื่อข้อมูลไม่มีค่าหรือรูปแบบไม่ตรงกับที่ Frontend ต้องการ',
      constraints:
        'ข้อมูลที่หายไปอาจเป็นผลลัพธ์ว่างที่ถูกต้อง รูปแบบข้อมูลที่ผิด หรือการทำงานที่ล้มเหลว หน้าจอต้องแยกสถานการณ์เหล่านี้ให้ได้',
      alternatives:
        'ใช้ Empty State เมื่อผลลัพธ์ว่างเป็นสิ่งที่ยอมรับได้ และ Error State เมื่อคำขอล้มเหลวหรือข้อมูลไม่ถูกต้อง การใช้ fallback แบบเดียวทำได้ง่าย แต่เสี่ยงซ่อนสาเหตุ',
      decision:
        'ตรวจ Error ฝั่ง Frontend และข้อมูลที่ได้รับ จัดการค่าที่ขาดหายอย่างชัดเจน และแสดงข้อความที่เข้าใจได้แทนการปล่อยให้หน้าจอว่าง',
      tradeoff:
        'การแสดงผลแบบป้องกันข้อผิดพลาดช่วยลดความสับสน แต่ค่าเริ่มต้นที่ครอบคลุมเกินไปอาจกลบปัญหาจริง จึงต้องแยกข้อมูลว่างปกติออกจากความล้มเหลว',
      validation:
        'แผนตรวจสอบ: เปรียบเทียบ Error เดิมกับพฤติกรรมหลังปรับแก้ ในกรณีมีข้อมูล ไม่มีข้อมูล และข้อมูลผิดรูปแบบ โดยจะเพิ่มตัวอย่างโค้ดและผลที่บันทึกไว้',
      lesson:
        'เริ่มจากอาการ ตรวจหลักฐาน แล้วทำให้สิ่งที่ผิดพลาดอธิบายได้ทั้งกับนักพัฒนาและผู้ใช้',
    },
    {
      ...en.caseStudies[1]!,
      category: 'BCG Platform / การติดตั้งระบบ',
      title: 'จาก localhost สู่แอปพลิเคชันที่เข้าถึงได้',
      summary:
        'เชื่อม Container, VPS, Reverse Proxy และ HTTPS ให้เป็นเส้นทางส่งมอบแอปพลิเคชัน',
      tags: ['Docker', 'VPS', 'Reverse proxy'],
      recordLabel: 'บันทึกจากโปรเจกต์',
      problem:
        'ต้องนำแอปจากสภาพแวดล้อมพัฒนาไปยัง VPS และทำให้เข้าถึงได้ผ่านช่องทาง HTTPS ที่กำหนด',
      constraints:
        'ตัวแอป Port Mapping ของ Container เครือข่าย Reverse Proxy และบริการที่รับ HTTPS ต้องสอดคล้องกัน ปัญหาในชั้นหนึ่งอาจแสดงอาการเหมือนข้อผิดพลาดของอีกชั้น',
      alternatives:
        'การรันเป็น process มีแนวคิดเรื่อง Container น้อยกว่า ส่วน Docker ทำให้สภาพแวดล้อมของแอปชัดเจนขึ้น โปรเจกต์นี้ใช้ Docker ร่วมกับ Apache Reverse Proxy และ HTTPS ผ่าน Cloudflare',
      decision:
        'จัดแอปลง Docker และนำขึ้น VPS เมื่อติดต่อระบบไม่ได้ ให้ตรวจสถานะ Container, Port Mapping, เครือข่าย และ Log ตามเส้นทางที่คำขอวิ่งผ่าน',
      tradeoff:
        'Container ทำให้สภาพแวดล้อมชัดเจน แต่เพิ่มขอบเขตเครือข่ายและการดูแลระบบที่ต้องตรวจและบันทึกแยกกัน',
      validation:
        'แผนตรวจสอบ: บันทึกแผนภาพติดตั้ง Configuration ที่ตัดข้อมูลลับ สถานะ Container ผลตอบกลับ HTTP/HTTPS และ Log ที่เกี่ยวข้อง',
      lesson:
        'ตามคำขอผ่านแต่ละขอบเขต ตรวจเส้นทางเข้าแอปให้ชัดเจนพอ ๆ กับตรวจตัวแอปเอง',
    },
    {
      ...en.caseStudies[2]!,
      category: 'BCG Platform / แบบจำลองข้อมูล',
      title: 'ทำให้บริบทจังหวัดเป็นส่วนหนึ่งของข้อมูล',
      summary:
        'สำรวจแนวทางขยายระบบจากบริบทนครพนมไปสู่จังหวัดอื่น โดยคำนึงถึงข้อมูลและพฤติกรรมเดิม',
      tags: ['ออกแบบ Schema', 'Migration', 'ความเข้ากันได้ย้อนหลัง'],
      recordLabel: 'แนวทางที่อยู่ระหว่างออกแบบ',
      problem:
        'แพลตฟอร์มเริ่มจากบริบทจังหวัดนครพนม การรองรับจังหวัดอื่น เช่น ยโสธร ต้องทบทวนสมมติฐานที่อยู่ในข้อมูลและพฤติกรรมของระบบ',
      constraints:
        'ข้อมูลและความสัมพันธ์เดิมต้องยังตีความได้ถูกต้อง การเพิ่มจังหวัดกระทบทั้ง Migration, Query, สิทธิ์เข้าถึง และการทำงานที่เคยสมมติว่ามีบริบทเดียว',
      alternatives:
        'การแยกเงื่อนไขรายจังหวัดเริ่มได้เร็ว แต่ทำให้สมมติฐานกระจายทั่วแอป การออกแบบจังหวัดเป็นข้อมูลทำให้บริบทชัดขึ้น แลกกับงานย้ายข้อมูลและปรับโครงสร้าง',
      decision:
        'แนวทางที่เสนอ: ระบุบริบทจังหวัดในแบบจำลอง ทบทวนความสัมพันธ์และ Query และวางแผนรักษาความหมายของข้อมูลเดิม',
      tradeoff:
        'แบบจำลองที่ทั่วไปขึ้นเพิ่มงาน Migration และความเข้ากันได้ในตอนนี้ แต่ช่วยลดการเขียนเงื่อนไขตายตัวสำหรับจังหวัดถัดไป',
      validation:
        'การตรวจที่เสนอ: เพิ่มจังหวัดใหม่ ตรวจว่าอ่านข้อมูลของบริบทที่ถูกต้อง และยืนยันว่าจังหวัดเดิมยังทำงานได้หลัง Migration สถานะการพัฒนาและผลตรวจยังต้องยืนยัน',
      lesson:
        'การขยายระบบคือการทบทวนสมมติฐานเดิม ไม่ใช่เพียงเพิ่มหน้าจออีกหนึ่งหน้า',
    },
  ],
  projects: [
    {
      ...en.projects[0]!,
      category: 'เชื่อมซอฟต์แวร์กับสภาพแวดล้อมจริง',
      description:
        'ระบบติดตามสภาพโรงเรือนเพาะเห็ดนางฟ้าและควบคุมพัดลมกับระบบพ่นหมอกอัตโนมัติ',
      summary:
        'เชื่อมข้อมูลเซนเซอร์ ESP32/SCD40 เข้ากับเกณฑ์สั่งงานพัดลมและพ่นหมอกอัตโนมัติบนหน้าเว็บสาธารณะ',
      stage: 'เว็บไซต์ออนไลน์',
      specs: [
        { label: 'ฮาร์ดแวร์', value: 'ESP32 · SCD40 (CO₂, °C, %RH)' },
        { label: 'การสั่งงาน', value: 'ควบคุมพัดลมและพ่นหมอกอัตโนมัติ' },
        { label: 'การเผยแพร่', value: 'เว็บสาธารณะ (mushroom.kitsakorn.com)' },
      ],
      contribution:
        'เชื่อมข้อมูลสภาพแวดล้อม การสื่อสารกับ Server และการควบคุมอุปกรณ์อัตโนมัติ',
      decision:
        'แยกหน้าติดตามข้อมูลออกจากการสั่งงานของกล่องควบคุมเพื่อความเสถียรในการทำงาน',
      limitation:
        'ภาพแสดงหน้าติดตามและคำอธิบายระบบอัตโนมัติ ณ เวลาที่บันทึก ค่าจริงเปลี่ยนแปลงตามโรงเรือน',
      highlights: {
        contribution: [
          'เชื่อมค่าจากเซนเซอร์ ESP32 + SCD40 ส่งเข้าสู่บริการฝั่ง Node.js',
          'หน้าเว็บแสดงค่าที่วัดได้ สถานะอุปกรณ์ ประวัติ และเกณฑ์การทำงานอัตโนมัติ',
          'อยู่ระหว่างสรุปขอบเขตงานส่วนบุคคลด้าน Firmware และ Server เพิ่มเติม',
        ],
        decision: [
          'แยกหน้าที่แสดงผลบนเว็บออกจากการควบคุมจริงที่กล่องควบคุมโรงเรือน',
          'แสดงเวลาตรวจวัดและความพร้อมของข้อมูลคู่กับตัวเลขทุกจุด',
        ],
        limitation: [
          'ภาพหน้าจอครอบคลุมหน้าติดตามสาธารณะและหน้าอธิบายการทำงาน ณ เวลาบันทึก',
          'ค่าเซนเซอร์และสถานะอุปกรณ์เปลี่ยนแปลงตามสภาพแวดล้อมจริงของโรงเรือน',
        ],
      },
    },
    {
      ...en.projects[1]!,
      category: 'ค้นหาหลักสูตรและเรียนรู้ออนไลน์',
      description:
        'แพลตฟอร์มค้นหาหลักสูตรและเรียนออนไลน์บน PostgreSQL, Redis, SeaweedFS และ Docker Compose',
      summary:
        'ค้นหาหลักสูตร เปรียบเทียบค่าเรียน และดูบทเรียนก่อนสมัคร บนระบบหลายบริการที่จัดการด้วย Docker Compose',
      stage: 'เว็บไซต์ออนไลน์',
      specs: [
        { label: 'ข้อมูลและไฟล์', value: 'PostgreSQL · Redis · SeaweedFS' },
        { label: 'โครงสร้าง', value: 'Multi-service Docker Compose' },
        { label: 'การเข้าถึง', value: 'ดูหลักสูตรอิสระ / เรียนผ่านบัญชี' },
      ],
      contribution:
        'พัฒนาส่วนค้นหาหลักสูตร หน้าข้อมูลหลักสูตร และทำงานร่วมกับระบบหลายบริการ',
      decision:
        'เปิดให้ผู้เรียนดูรายละเอียด ค่าเรียน และกิจกรรมได้ก่อนล็อกอิน โดยแยกการสมัครไว้หลังบัญชีผู้ใช้',
      limitation:
        'ภาพครอบคลุมหน้าค้นหาและรายละเอียดสาธารณะ ส่วนห้องเรียนหลังเข้าสู่ระบบอยู่นอกขอบเขต',
      highlights: {
        contribution: [
          'พัฒนาหน้าค้นหาหลักสูตร ตัวกรองค่าเรียน/หมวดหมู่ และหน้ารายละเอียดหลักสูตร',
          'ทำงานร่วมกับ Backend และบริการ PostgreSQL, Redis และ SeaweedFS',
          'อยู่ระหว่างระบุขอบเขตงานส่วนบุคคลและส่วนที่ทำร่วมกับทีมให้ชัดเจน',
        ],
        decision: [
          'เปิดเผยเนื้อหา จำนวนบทเรียน/แบบทดสอบ ค่าเรียน และกำหนดการก่อนเข้าสู่ระบบ',
          'ผูกขั้นตอนสมัครเรียนและการเข้าห้องเรียนไว้กับบัญชีผู้เรียน',
        ],
        limitation: [
          'ภาพครอบคลุมเฉพาะหน้าค้นหาและรายละเอียดที่เปิดดูได้สาธารณะ',
          'บางหลักสูตรเป็นเนื้อหาตัวอย่าง ส่วนระบบห้องเรียนหลังล็อกอินอยู่นอกขอบเขตการเก็บภาพ',
        ],
      },
    },
    {
      ...en.projects[2]!,
      title: 'ศรีสะเกษพร้อม',
      category: 'ข้อมูลน้ำและการเตรียมพร้อมรับอุทกภัย',
      description:
        'แพลตฟอร์มข้อมูลน้ำและเตรียมพร้อมรับอุทกภัยจังหวัดศรีสะเกษ พัฒนาร่วมกับเทศบาลศรีสะเกษ',
      summary:
        'รวมข้อมูลสถานีวัดน้ำ ปริมาณฝน อ่างเก็บน้ำ และแผนที่โต้ตอบ พร้อมข้อมูลช่วยเหลือประชาชนในที่เดียว',
      stage: 'เว็บไซต์ออนไลน์',
      tags: ['ข้อมูลน้ำ', 'แผนที่โต้ตอบ', 'เวลาที่มาของข้อมูล'],
      specs: [
        { label: 'หน่วยงานร่วม', value: 'เทศบาลเมืองศรีสะเกษ' },
        { label: 'มุมมอง', value: 'แผนที่โต้ตอบ + ตารางข้อมูลสถานี' },
        { label: 'ความโปร่งใส', value: 'ระบุเวลาตรวจวัดและแหล่งข้อมูลกำกับ' },
      ],
      contribution:
        'พัฒนาร่วมกับเทศบาลศรีสะเกษ เชื่อมข้อมูลสถานี แผนที่ และข้อมูลช่วยเหลือเข้าด้วยกัน',
      decision:
        'วางเวลาตรวจวัดและความพร้อมข้อมูลไว้ใกล้ตัวเลข พร้อมรองรับทั้งแผนที่และหน้าข้อความ',
      limitation:
        'แสดงหน้าสาธารณะที่เปิดใช้งานจริง ส่วนงานเจ้าหน้าที่และการส่งแจ้งเตือนอยู่นอกขอบเขต',
      highlights: {
        contribution: [
          'พัฒนาร่วมกับเทศบาลศรีสะเกษ เพื่อเชื่อมข้อมูลสถานีวัดน้ำ ฝน และอ่างเก็บน้ำ',
          'ผสานชั้นข้อมูลบนแผนที่เข้ากับศูนย์พักพิงและช่องทางขอความช่วยเหลือ',
          'กำลังสรุปขอบเขตงานส่วนบุคคลของแต่ละฟีเจอร์และการเชื่อมแหล่งข้อมูล',
        ],
        decision: [
          'วางเวลาตรวจวัด ความพร้อมข้อมูล และคำอธิบายสัญลักษณ์ไว้ใกล้ข้อมูลที่อ้างถึง',
          'รองรับการสำรวจทั้งบนแผนที่และหน้าข้อมูลน้ำแบบข้อความที่อ่านไว',
        ],
        limitation: [
          'ความใหม่ของข้อมูลขึ้นอยู่กับแหล่งตรวจวัดต้นทาง ณ เวลาที่บันทึกภาพ',
          'ระบบหลังบ้านของเจ้าหน้าที่และการส่งแจ้งเตือนอยู่นอกขอบเขตการเก็บภาพครั้งนี้',
        ],
      },
    },
    {
      ...en.projects[3]!,
      title: 'Thanwa POS & Store Platform',
      category: 'แพลตฟอร์ม POS และบริหารคลังสินค้า Multi-Tenant',
      description:
        'ระบบ POS และสต็อกเรียลไทม์ Multi-Tenant ด้วย Go Modular Monolith, Expo PWA และ Angular 22',
      summary:
        'แยกหน้าจอจุดขายร้านค้า (Expo PWA) และคอนโซลผู้ดูแล (Angular 22) บน Go Modular Monolith ที่คุมสต็อกแบบ Atomic',
      stage: 'ออนไลน์ผ่าน Cloudflare Tunnel',
      tags: [
        'Go',
        'Expo PWA',
        'Angular 22',
        'MongoDB',
        'Redis',
        'SeaweedFS',
        'Cloudflare Tunnel',
      ],
      specs: [
        { label: 'สถาปัตยกรรม', value: 'Go Modular Monolith (6 โมดูล)' },
        { label: 'ความแม่นยำ', value: 'Atomic $inc + Saga · สตางค์ int64' },
        { label: 'การติดตั้ง', value: 'Distroless · Cloudflare Tunnel' },
      ],
      contribution:
        'ออกแบบและพัฒนา Go Backend, พอร์ทัลร้านค้า Expo React 19 PWA, Admin Angular 22 และ Distroless Docker',
      decision:
        'ป้องกันขายเกินสต็อกและทศนิยมคลาดเคลื่อนด้วย Atomic $inc, สตางค์ int64, JWT Tenant Guard และ Tunnel',
      limitation:
        'โฮสต์บนเครื่องภายในมหาวิทยาลัยผ่าน Cloudflare Tunnel โดยใช้บัญชีร้านค้าทดสอบ',
      highlights: {
        contribution: [
          'พัฒนา Go Modular Monolith 6 โมดูล (auth, store, product, order, report, health ผ่าน Interface Bridges)',
          'สร้าง Expo React 19 PWA (สแกนบาร์โค้ด, EMVCo PromptPay QR) และ Angular 22 Admin Console',
          'ติดตั้งด้วย Docker Distroless และเผยแพร่ผ่าน Cloudflare Tunnel',
        ],
        decision: [
          'คุมสต็อกด้วย MongoDB Atomic $inc (stock >= qty) + Saga Rollback และคำนวณเงินหน่วยสตางค์ (int64)',
          'ดึง store_id จาก JWT ป้องกัน IDOR, ทำ Daily Sales Rollup แบบ Idempotent และตรวจ Magic Bytes ของรูปภาพ',
        ],
        limitation: [
          'เผยแพร่ผ่าน Cloudflare Tunnel (app.kitsakorn.com) จากเครื่องมหาวิทยาลัยแทน VPS',
          'ภาพหน้าจอแสดงการทำงานจริงของพอร์ทัลและจุดขายด้วยบัญชีร้านค้าทดสอบ',
        ],
      },
    },
    {
      ...en.projects[4]!,
      title: 'น้องซี (Nong C) — Hybrid RAG AI',
      category: 'ผู้ช่วย AI บริการการศึกษาแบบ Zero-Hallucination',
      description:
        'ผู้ช่วย AI แบบ Hybrid RAG บน Go และ PostgreSQL 18 (pgvector + RRF) รันโมเดล Gemma 4 ภายในองค์กร',
      summary:
        'ผสานการค้นหา pgvector 768 มิติ + pg_trgm (RRF) กับไปป์ไลน์กันภาพหลอน 5 ขั้น รันผ่าน Ollama ที่ต้นทุน API $0',
      stage: 'ออนไลน์ผ่าน Cloudflare Tunnel',
      tags: [
        'Go',
        'PostgreSQL 18',
        'pgvector',
        'Ollama',
        'Gemma 4',
        'Docker',
        'Cloudflare Tunnel',
      ],
      specs: [
        { label: 'การค้นหา', value: 'pgvector (768d) + pg_trgm · RRF' },
        { label: 'ความแม่นยำ', value: 'กันภาพหลอน 5 ขั้น · ผ่าน 25/25 เกณฑ์' },
        { label: 'การรัน', value: 'Ollama On-Premise ($0) · Tunnel' },
      ],
      contribution:
        'ออกแบบ Go Modular Monolith, ระบบค้นหาไฮบริด PostgreSQL 18, คิวเอกสาร และ Webhook Meta Messenger',
      decision:
        'บังคับตอบจากหลักฐานหรือปฏิเสธตอบผ่านไปป์ไลน์ 5 ขั้น และรันโมเดลบน GPU ภายใน 100%',
      limitation:
        'รันบน GPU Server มหาวิทยาลัยผ่าน Cloudflare Tunnel โดยผ่านเกณฑ์ทดสอบ RAG 25/25 สถานการณ์',
      highlights: {
        contribution: [
          'ออกแบบ Go Stdlib Modular Monolith (retrieval, generation, conversation, contacts, knowledge, messaging)',
          'ทำ Hybrid Search บน PostgreSQL 18 (pgvector 768 มิติ + pg_trgm RRF), คิว FOR UPDATE SKIP LOCKED และสมุดติดต่อ (<5ms)',
          'เชื่อม Meta Messenger HMAC Webhook และติดตั้งบน GPU ภายในด้วย Ollama',
        ],
        decision: [
          'สร้างไปป์ไลน์ 5 ขั้น: ขยายคำค้น, คุม Token Budget, ตรวจ Citation/Regex, LLM-as-a-Judge และเช็กแหล่งอ้างอิงซ้ำ',
          'รัน Gemma 4 และ EmbeddingGemma ภายใน 100% (ลดต้นทุน Cloud API เป็น $0) เผยแพร่ผ่าน Cloudflare Tunnel',
        ],
        limitation: [
          'โฮสต์บน GPU Server มหาวิทยาลัย (chatbot.kitsakorn.com) ผ่าน Cloudflare Tunnel แทน Cloud VPS',
          'ผ่าน Acceptance Benchmark 25/25 scenarios; หน้าเดโมสาธารณะเน้นทดสอบผ่านเว็บก่อนเชื่อมเพจ Facebook',
        ],
      },
    },
    {
      ...en.projects[5]!,
      title: 'Operation Phoenix',
      category: 'บริการพื้นหลังกู้คืน Wi-Fi และ Captive Portal อัตโนมัติ',
      description:
        'บริการ Linux systemd เขียนด้วย Rust สำหรับล็อกอิน FortiGate Captive Portal และกู้คืน Cloudflare Tunnel 24/7',
      summary:
        'ตรวจจับ Wi-Fi ทุก 30 วินาที ล็อกอิน Captive Portal ผ่าน HTTP โดยไม่ใช้เบราว์เซอร์ และรีสตาร์ท Tunnel อัตโนมัติ',
      stage: 'Background service',
      tags: [
        'Rust',
        'Tokio',
        'Axum',
        'Reqwest',
        'Hickory DNS',
        'Systemd',
        'Polkit',
      ],
      specs: [
        { label: 'สถาปัตยกรรม', value: 'Single-Binary Rust (7 โมดูล)' },
        { label: 'ความเสถียร', value: 'Probe 30 วินาที · Backoff + 25 เทสต์' },
        { label: 'หน้าติดตาม', value: 'Axum Dashboard ฝังตัว (:8080)' },
      ],
      contribution:
        'พัฒนา Single-Binary Rust Modular Monolith พร้อมแดชบอร์ด Axum ฝังตัวและชุดทดสอบ 25 เคส',
      decision:
        'ใช้ HTTP Form Parsing แทน Headless Browser เพื่อลดแรม พร้อมบังคับ IPv4, SecretString และ Polkit',
      limitation:
        'รันเป็นโครงสร้างพื้นฐานภายในเครื่องโฮสต์ Linux (:8080) รองรับพอร์ทัลอื่นผ่านโปรไฟล์ TOML',
      highlights: {
        contribution: [
          'วางโครงสร้าง Rust 7 โมดูล (monitor, detector, auth, recovery, notify, state, web)',
          'สร้าง Decision Table, Exponential Backoff + Jitter และแจ้งเตือนอีเมลแบบ Async (lettre)',
          'ทดสอบด้วย Unit & Integration Tests 25 เคส รวมถึง Mock FortiGate Server',
        ],
        decision: [
          'เลือกส่ง HTTP ตรง (reqwest + scraper) แทน Headless Browser เพื่อประหยัดหน่วยความจำ',
          'บังคับ IPv4 probe, ปกป้องรหัสผ่านด้วย secrecy::SecretString, หยุดเมื่อติด CAPTCHA และจำกัดสิทธิ์ Polkit สำหรับ nmcli/cloudflared',
        ],
        limitation: [
          'เป็น Linux Systemd Daemon ภายในเครื่องโฮสต์ แสดงสถานะที่ localhost:8080',
          'ปรับใช้กับ Captive Portal อื่นได้ผ่านไฟล์โปรไฟล์ TOML และคำสั่ง dump-portal',
        ],
      },
    },
    {
      ...en.projects[6]!,
      title: 'Thanwa SDLC Enterprise Platform',
      category: 'แพลตฟอร์มบริหารจัดการ SDLC และสถาปัตยกรรมระดับองค์กร',
      description:
        'แพลตฟอร์ม SDLC ระดับองค์กรแบบ Zero-Trust ด้วย Go 1.23 ล้วน, Angular 19, PostgreSQL 16 และ SeaweedFS S3',
      summary:
        'รวม Backend Go 10 โดเมน (82 Handlers, 26 ตาราง) กับ Angular 19 แบบแยกบทบาท พร้อมระบบลงนาม AWS SigV4 และรายงาน A4 PDF',
      stage: 'เว็บไซต์ออนไลน์',
      tags: [
        'Go 1.23',
        'Angular 19',
        'PostgreSQL 16',
        'SeaweedFS S3',
        'AWS SigV4',
        'Docker Compose',
        'Nginx',
      ],
      specs: [
        { label: 'Backend', value: 'Go 1.23 stdlib · 10 โดเมน · 82 Routes' },
        { label: 'Frontend', value: 'Angular 19 Signals (แยกบทบาท)' },
        { label: 'ความปลอดภัย', value: 'Custom AWS SigV4 · PBKDF2 120k' },
      ],
      contribution:
        'พัฒนา Go 1.23 Modular Monolith คู่กับ Angular 19 แบบ Role-Isolated บน Docker Compose 5 Containers',
      decision:
        'วาง Zero-Trust Security โดยไม่ใช้ Web Framework ภายนอก พร้อมแก้ปัญหา Proxy SigV4 403 บน Nginx',
      limitation:
        'ติดตั้งบน VPS หลัง Cloudflare และ Nginx พร้อมบัญชีทดสอบ Quick Access สำหรับ User และ Admin',
      highlights: {
        contribution: [
          'สร้าง Go 1.23 Stdlib Backend (10 โดเมน, 82 Handlers, 26 ตาราง PostgreSQL ผ่าน pgx/v5 Transactions, 11 ไฟล์ทดสอบ)',
          'พัฒนา Angular 19 Role-Isolated (11 หน้า User, 4 หน้า Admin, 10 Signal Stores, 5 ไฟล์ Token, แผนภาพ SVG Tree/ER/Topology และ A4 PDF)',
          'จัดวางระบบบน Docker Compose 5 Containers ในเครือข่ายปิด sdlc_internal_net',
        ],
        decision: [
          'ลงนาม AWS SigV4 (HMAC-SHA256) สำหรับ Private SeaweedFS S3 โดยเก็บเฉพาะ bucket และ object_key',
          'ใช้ PBKDF2-HMAC-SHA256 (120,000 รอบ), Dual-Token HttpOnly SameSite=Strict JWT, เซ็นเซอร์ PII Log และปรับ Nginx /s3/ แก้ SigV4 403',
        ],
        limitation: [
          'เผยแพร่ออนไลน์ที่ software.kitsakorn.com หลัง Cloudflare และ Nginx Reverse Proxy',
          'หน้าเข้าสู่ระบบมีปุ่ม Quick Access สำหรับทดลองใช้งานทั้งสิทธิ์ User และ Admin',
        ],
      },
    },
    {
      ...en.projects[7]!,
      title: 'SEAI — แพลตฟอร์ม AI ช่วยเขียนโค้ด On-Premise',
      category: 'เกตเวย์ AI ช่วยเขียนโค้ดและ Multi-Agent ภายในองค์กร',
      description:
        'เกตเวย์ Local LLM และ Multi-Agent Backend ด้วย Go 1.27 สำหรับ VS Code (Cline) ที่รักษาความลับโค้ด 100%',
      summary:
        'ระบบ Go 1.27 ไร้ Framework (8,040 บรรทัด, SQLite WAL) พร้อมตัวซ่อม Tool Call อัตโนมัติ, ไปป์ไลน์ Multi-Agent 4 ขั้น และลดค่า Cloud API 100%',
      stage: 'Internal service',
      tags: [
        'Go 1.27',
        'SQLite WAL',
        'Ollama / vLLM',
        'OpenAI SSE',
        'Multi-Agent',
        'Distroless Docker',
      ],
      specs: [
        { label: 'แกนระบบ', value: 'Go 1.27 stdlib · 11 โมดูล · 8,040 LoC' },
        { label: 'ไปป์ไลน์', value: 'Multi-Agent 4 ขั้น + Gate ทดสอบ' },
        { label: 'การตรวจสอบ', value: '19 Unit/E2E tests (go test -race)' },
      ],
      contribution:
        'พัฒนาเกตเวย์ Go 1.27 11 โมดูลบน Pure-Go SQLite WAL, หน้าแดชบอร์ด SSR 6 หน้า และ Distroless Container',
      decision:
        'สร้าง Agentic Middleware ซ่อม Tool Call, บีบอัด Context รักษา KV-Cache, คลัง AES-256-GCM และคิว gpuSem=1',
      limitation:
        'ออกแบบสำหรับ LAN ภายในที่เชื่อถือได้ พร้อม Repository Interface รองรับการขยายสู่ PostgreSQL/vLLM',
      highlights: {
        contribution: [
          'พัฒนา Go 1.27 Modular Monolith (11 โมดูล, 73 ไฟล์, 8,040 บรรทัด) กับ Pure-Go SQLite WAL (CGO_ENABLED=0)',
          'สร้าง OpenAI SSE + Tool Calling + Multimodal API, แดชบอร์ด SSR 6 หน้า และติดตาม GPU (nvidia-smi + /api/ps)',
          'บรรจุใน Distroless Non-Root Container ผ่านการทดสอบ 19 Unit/E2E tests ด้วย go test -race',
        ],
        decision: [
          'ใส่ Middleware ซ่อม XML Tag/Indentation, ตัด Loop ซ้ำ, SDLC Checkpoint + KV-Cache Compaction (110K/65K)',
          'คุมคุณภาพ Multi-Agent 4 ขั้นด้วย go vet / go test -race, คลัง Key (SHA-256 + AES-256-GCM), เซ็นเซอร์ PII และคิว gpuSem = 1',
        ],
        limitation: [
          'เหมาะกับเครือข่ายภายในที่เชื่อถือได้ (หน้า /ui/* ยังไม่มี Admin Login แยก และเก็บ Run ใน RAM สูงสุด 20 รายการ)',
          'ออกแบบ Repository Interface ให้สลับไปใช้ PostgreSQL และ Multi-GPU vLLM ได้ในอนาคต',
        ],
      },
    },
  ],
  practices: [
    {
      ...en.practices[0]!,
      title: 'วิเคราะห์ปัญหาจากหลักฐาน',
      description:
        'ตามอาการผ่าน Error, Log และข้อมูลที่ข้ามแต่ละชั้นของระบบ ให้การแก้ไขอธิบายสาเหตุได้ ไม่ใช่เพียงซ่อนอาการ',
      example:
        'BCG Platform & Thanwa SDLC: ไล่ตรวจข้อมูลที่ขาดหายเบื้องหลังหน้าจอว่าง และแกะปัญหา X-Forwarded-Host บน Nginx ที่ทำให้ AWS SigV4 คืน 403 SignatureDoesNotMatch',
    },
    {
      ...en.practices[1]!,
      title: 'แบ่งหน้าที่ Backend ให้ชัดเจน',
      description:
        'ทำให้ API, Business Logic, การเข้าถึงข้อมูล และการตัดสินสิทธิ์ เข้าใจและดูแลต่อได้เมื่อระบบเติบโต',
      example:
        'ออกแบบ Modular Monolith ด้วย Go (10 โดเมนใน SDLC, 11 ใน SEAI, 6 ใน POS) และ TypeScript/Express (BCG) โดยแยกขอบเขตและสื่อสารผ่าน Interface',
    },
    {
      ...en.practices[2]!,
      title: 'มองการเปลี่ยนข้อมูลเป็นการเปลี่ยนระบบ',
      description:
        'ทบทวนความสัมพันธ์และความหมายของข้อมูลเดิมก่อนขยายแบบจำลอง เพราะข้อกำหนดใหม่อาจกระทบมากกว่าหนึ่ง Query หรือหน้าจอ',
      example:
        'PostgreSQL Migration (BCG และ 26 ตารางใน SDLC), Hybrid RRF ด้วย pgvector + pg_trgm (น้องซี), SQLite WAL (SEAI) และ MongoDB Atomic $inc + Saga Rollback (POS)',
    },
    {
      ...en.practices[3]!,
      title: 'เข้าใจเส้นทางการส่งมอบ',
      description:
        'อธิบายเส้นทางจาก HTTPS ผ่าน Reverse Proxy ไปยัง Container และบริการของแอปได้ พร้อมตรวจปัญหาแยกตามแต่ละขอบเขต',
      example:
        'Docker Compose และ Distroless Container บน VPS กับเครื่องมหาวิทยาลัย หลัง Cloudflare, Apache/Nginx Reverse Proxy, Cloudflare Tunnel และ Rust systemd daemon',
    },
    {
      ...en.practices[4]!,
      title: 'ตรวจเส้นทางที่มีโอกาสล้มเหลว',
      description:
        'ให้ความสำคัญกับข้อมูลที่ขาดหาย ขอบเขตสิทธิ์ และพฤติกรรมหลังติดตั้ง แยกการตรวจที่เสนอออกจากผลทดสอบที่มีบันทึกไว้จริง',
      example:
        'ยืนยันผลด้วย go test -race (19 ชุดใน SEAI, 11 ไฟล์ใน SDLC), ชุดทดสอบ RAG 25/25 scenarios (น้องซี) และ 25 tests พร้อม mock FortiGate (Operation Phoenix)',
    },
  ],
}
