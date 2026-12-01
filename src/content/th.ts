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
      'BCG Platform เป็นโปรเจกต์ที่เชื่อมสิ่งเหล่านี้เข้าด้วยกัน ตั้งแต่หน้าบ้านและ API การแบ่งสิทธิ์ผู้ใช้ Prisma และ PostgreSQL ไปจนถึง Docker บน VPS ผมชอบการตามหาสาเหตุจากหลักฐาน และทำความเข้าใจว่าแต่ละชั้นของระบบทำงานร่วมกันอย่างไร',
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
        'โปรเจกต์ติดตามสภาพแวดล้อมและควบคุมอุปกรณ์ในโรงเรือนเพาะเห็ดนางฟ้า เชื่อมข้อมูลเซนเซอร์กับพัดลมและระบบพ่นหมอก',
      stage: 'เว็บไซต์ออนไลน์',
      contribution:
        'โปรเจกต์เชื่อมข้อมูลสภาพแวดล้อม การสื่อสารอุปกรณ์กับ Server และการควบคุมอัตโนมัติ หน้าเว็บแสดงค่าที่วัดได้ สถานะอุปกรณ์ ประวัติ และเกณฑ์การทำงาน โดยกำลังสรุปขอบเขตงานส่วนบุคคลด้าน Firmware และ Server',
      decision:
        'แยกหน้าที่ติดตามข้อมูลออกจากการสั่งอุปกรณ์ หน้าเว็บอธิบายสภาพโรงเรือนและเกณฑ์การทำงาน ส่วนกล่องควบคุมดูแลอุปกรณ์อัตโนมัติ พร้อมแสดงเวลาที่ได้รับข้อมูลและความพร้อมของค่าที่วัดได้',
      limitation:
        'ภาพครอบคลุมหน้าติดตามโรงเรือนและอธิบายการทำงานอัตโนมัติ ณ เวลาบันทึก ค่าเซนเซอร์และสถานะอุปกรณ์เปลี่ยนแปลงได้ ส่วนขอบเขตงานส่วนบุคคลและงานร่วมกับทีมกำลังจัดทำเพิ่มเติม',
    },
    {
      ...en.projects[1]!,
      category: 'ค้นหาหลักสูตรและเรียนรู้ออนไลน์',
      description:
        'แพลตฟอร์มเรียนออนไลน์สำหรับค้นหาหลักสูตร เปรียบเทียบค่าเรียน และดูบทเรียนกับกิจกรรมก่อนสมัคร โปรเจกต์มีทั้ง Frontend, Backend, PostgreSQL, Redis และ SeaweedFS',
      stage: 'เว็บไซต์ออนไลน์',
      contribution:
        'ประสบการณ์จากการค้นหาหลักสูตร หน้าข้อมูลหลักสูตร และการทำงานกับแอปพลิเคชันหลายบริการ โดยกำลังระบุฟีเจอร์ที่รับผิดชอบเองและส่วนที่ทำร่วมกับทีมให้ชัดเจน',
      decision:
        'ให้ผู้เรียนดูเนื้อหา ค่าเรียน วันเรียน และกิจกรรมได้ก่อนเข้าสู่ระบบ แล้วใช้บัญชีผู้เรียนในขั้นตอนสมัครและเข้าห้องเรียน',
      limitation:
        'ภาพครอบคลุมหน้าค้นหาและรายละเอียดหลักสูตรที่เปิดดูได้สาธารณะ บางหลักสูตรระบุว่าเป็นเนื้อหาตัวอย่าง การเข้าห้องเรียนและสมัครเรียนหลังเข้าสู่ระบบอยู่นอกขอบเขตการเก็บภาพครั้งนี้',
    },
    {
      ...en.projects[2]!,
      title: 'ศรีสะเกษพร้อม',
      category: 'ข้อมูลน้ำและการเตรียมพร้อมรับอุทกภัย',
      description:
        'แพลตฟอร์มข้อมูลน้ำของจังหวัดศรีสะเกษที่พัฒนาร่วมกับเทศบาลศรีสะเกษ แสดงข้อมูลสถานีวัดน้ำ ฝน อ่างเก็บน้ำ และแผนที่ พร้อมเชื่อมข้อมูลเตรียมพร้อมและช่องทางขอความช่วยเหลือ',
      stage: 'เว็บไซต์ออนไลน์',
      tags: ['ข้อมูลน้ำ', 'แผนที่โต้ตอบ', 'เวลาที่มาของข้อมูล'],
      contribution:
        'พัฒนาร่วมกับเทศบาลศรีสะเกษ เชื่อมข้อมูลสถานี ชั้นข้อมูลบนแผนที่ และข้อมูลเตรียมรับมือไว้ในหน้าที่สัมพันธ์กัน โดยกำลังสรุปขอบเขตงานส่วนบุคคลของแต่ละฟีเจอร์และการเชื่อมแหล่งข้อมูล',
      decision:
        'วางเวลาตรวจวัด ความพร้อมของข้อมูล และคำอธิบายสัญลักษณ์ไว้ใกล้ข้อมูลที่อ้างถึง พร้อมให้สำรวจทั้งบนแผนที่และหน้าข้อมูลน้ำแบบข้อความ',
      limitation:
        'นำเสนอหน้าสาธารณะที่เปิดใช้งานจริง ความใหม่และความพร้อมของแต่ละชั้นข้อมูลขึ้นกับแหล่งที่มา ภาพเป็นข้อมูล ณ เวลาบันทึก ส่วนงานเจ้าหน้าที่และการส่งแจ้งเตือนอยู่นอกขอบเขตการเก็บภาพครั้งนี้',
    },
    {
      ...en.projects[3]!,
      title: 'Thanwa POS & Store Platform',
      category: 'แพลตฟอร์ม POS และบริหารคลังสินค้า Multi-Tenant',
      description:
        'ระบบขายหน้าร้านและคลังสินค้าอัจฉริยะแบบ Multi-Tenant พัฒนาด้วยสถาปัตยกรรม Modular Monolith (Go) แยก Store POS Terminal (Expo PWA) และ Platform Admin Console (Angular 22) ให้บริการผ่าน Cloudflare Tunnel จากเครื่องมหาวิทยาลัย',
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
      contribution:
        'ออกแบบและพัฒนา Backend Go Modular Monolith (auth, store, product, order, report, health ผ่าน Interface Bridges) พอร์ทัลร้านค้า Expo React 19 PWA พร้อมสแกนบาร์โค้ดและสร้าง QR PromptPay อัตโนมัติ, Admin Console ด้วย Angular 22 และติดตั้งบน Docker Distroless ผ่าน Cloudflare Tunnel',
      decision:
        'ป้องกันขายเกินคลังและทศนิยมคลาดเคลื่อนด้วย Atomic $inc ของ MongoDB (stock >= qty) พร้อม Saga Rollback, คำนวณเงินด้วยหน่วยสตางค์ (int64) ฝั่งเซิร์ฟเวอร์, Daily Sales Rollup, ดึง store_id จาก JWT เพื่อป้องกัน IDOR, ตรวจ Magic Bytes ของรูปภาพ และใช้ Cloudflare Tunnel แทนเครื่อง VPS',
      limitation:
        'โฮสต์บนเครื่องคอมพิวเตอร์ภายในมหาวิทยาลัยและเผยแพร่ผ่าน Public DNS ด้วย Cloudflare Tunnel (app.kitsakorn.com) แทนเครื่อง VPS ภาพหน้าจอแสดงระบบจริงโดยใช้บัญชีร้านค้าทดสอบ',
    },
    {
      ...en.projects[4]!,
      title: 'น้องซี (Nong C) — Hybrid RAG AI',
      category: 'ผู้ช่วย AI บริการการศึกษาแบบ Zero-Hallucination',
      description:
        'ระบบผู้ช่วยอัจฉริยะ Hybrid RAG สำหรับงานบริการการศึกษา พัฒนาด้วย Go Modular Monolith บน PostgreSQL 18 (pgvector + pg_trgm + RRF) และโมเดล Local AI ผ่าน Ollama (Gemma 4 & EmbeddingGemma) พร้อมไปป์ไลน์กันภาพหลอน 5 ขั้น ผ่าน Cloudflare Tunnel',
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
      contribution:
        'ออกแบบ Go Standard-Library Modular Monolith (retrieval, generation, conversation, contacts, knowledge, messaging), ระบบค้นหาไฮบริดบน PostgreSQL 18 (pgvector 768 มิติ + pg_trgm ด้วย RRF), คิวประมวลผลเอกสาร (FOR UPDATE SKIP LOCKED), สมุดติดต่อแบบ Deterministic (<5ms) และ Webhook Meta Messenger',
      decision:
        'คุม Zero-Hallucination ด้วยการปฏิเสธตอบเมื่อไม่มีหลักฐาน ผ่านไปป์ไลน์ 5 ขั้น (ขยายคำค้น, คุม Token Budget, ตรวจ Citation/Regex ตัวเลข, LLM-as-a-Judge และเช็กสถานะเอกสารซ้ำ) รันโมเดลภายใน 100% ลดต้นทุน API เป็น $0 และเผยแพร่ผ่าน Cloudflare Tunnel',
      limitation:
        'รันบน GPU Server ภายในมหาวิทยาลัยและเผยแพร่ผ่าน Cloudflare Tunnel (chatbot.kitsakorn.com) แทน VPS ผ่านชุดทดสอบ Acceptance RAG Benchmark 25/25 scenarios และเปิดหน้าเว็บจำลองก่อนเชื่อมเพจ Facebook',
    },
    {
      ...en.projects[5]!,
      title: 'Operation Phoenix',
      category: 'บริการพื้นหลังกู้คืน Wi-Fi และ Captive Portal อัตโนมัติ',
      description:
        'Linux systemd service ขนาดเบา (lightweight) เขียนด้วย Rust สำหรับตรวจจับ วินิจฉัย และล็อกอิน Wi-Fi มหาวิทยาลัยแบบ Captive Portal อัตโนมัติทุก 30 วินาที พร้อมรีสตาร์ท Cloudflare Tunnel และแสดงสถานะผ่าน Axum Dashboard บนพอร์ต 8080',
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
      contribution:
        'พัฒนา Single-Binary Modular Monolith ใน Rust (monitor, detector, auth, recovery, notify, state & web) พร้อม Decision Table, Exponential Backoff + Jitter, หน้า Web Dashboard บน Axum, แจ้งเตือนอีเมลด้วย lettre และชุดทดสอบ 25 test cases รวม mock FortiGate server',
      decision:
        'เลือกส่ง HTTP Form ตรง (reqwest + scraper) แทน Headless Browser เพื่อให้ระบบมีขนาดเบาและประหยัดหน่วยความจำ, บังคับ IPv4 สำหรับ probe, ห่อรหัสผ่านด้วย secrecy::SecretString, หยุดทันทีเมื่อรหัสผิดหรือติด CAPTCHA และใช้ Polkit rule เฉพาะทางให้สั่ง nmcli กับ cloudflared.service โดยไม่ต้องรันเป็น root',
      limitation:
        'เป็นบริการโครงสร้างพื้นฐานที่รันบนเครื่องโฮสต์ Linux ของมหาวิทยาลัย พร้อมหน้าเว็บแดชบอร์ดภายในพอร์ต 8080 และรองรับการปรับโปรไฟล์ Captive Portal อื่นผ่านไฟล์ TOML และคำสั่ง dump-portal',
    },
    {
      ...en.projects[6]!,
      title: 'Thanwa SDLC Enterprise Platform',
      category: 'แพลตฟอร์มบริหารจัดการ SDLC และสถาปัตยกรรมระดับองค์กร',
      description:
        'แพลตฟอร์มบริหารจัดการวงจรการพัฒนาซอฟต์แวร์แบบครบวงจร พัฒนาด้วย Go 1.23 Standard Library (Modular Monolith 10 โดเมน 82 Route Handlers), Angular 19 (Signals), PostgreSQL 16 (26 ตาราง) และ SeaweedFS Private S3 พร้อมระบบ AWS SigV4 Presigned URL และรายงาน A4 Executive PDF',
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
      contribution:
        'ออกแบบและพัฒนา Backend แบบ Domain-Driven Modular Monolith ด้วย Go 1.23 Standard Library ล้วน (10 โดเมน, 82 Handlers, 26 ตาราง PostgreSQL ผ่าน pgx/v5 Atomic Transactions, 11 Unit Test Files) เชื่อมกับ Angular 19 แบบ Role-Isolated (11 หน้า User, 4 หน้า Admin, 10 Signal Stores, 5 ไฟล์ Design Tokens, แผนภาพ SVG Tree/ER/Topology และเอนจินออกรายงาน A4 PDF) บน Docker Compose 5 Containers',
      decision:
        'วางระบบความปลอดภัยแบบ Zero-Trust และ Resilience โดยไม่พึ่ง Web Framework ภายนอก: ลงนาม AWS SigV4 (HMAC-SHA256) สำหรับ Private SeaweedFS S3 โดยเก็บเฉพาะ bucket และ object_key, แฮชรหัสผ่านด้วย PBKDF2-HMAC-SHA256 (120,000 รอบ) + Dual-Token JWT ใน HttpOnly SameSite=Strict Cookie, เซ็นเซอร์ PII ใน JSON Log อัตโนมัติ, Proxy-Aware Rate Limiter และปรับ Nginx /s3/ ล้าง X-Forwarded-* เพื่อแก้ SigV4 403 หลัง Multi-Hop Reverse Proxy',
      limitation:
        'ติดตั้งบน VPS ด้วย Docker Compose (5 Containers ภายในเครือข่ายปิด sdlc_internal_net หลัง Cloudflare และ Nginx Reverse Proxy ที่ software.kitsakorn.com) โดยหน้าเข้าสู่ระบบมีบัญชีทดสอบ Quick Access สำหรับทั้ง User และ Admin',
    },
    {
      ...en.projects[7]!,
      title: 'SEAI — แพลตฟอร์ม AI ช่วยเขียนโค้ด On-Premise',
      category: 'เกตเวย์ AI ช่วยเขียนโค้ดและ Multi-Agent ภายในองค์กร',
      description:
        'ศูนย์กลางให้บริการ Local LLM (Ollama/vLLM) และ Multi-Agent Backend สำหรับสาขาวิศวกรรมซอฟต์แวร์ เชื่อมต่อ VS Code (Cline) ผ่าน OpenAI-Compatible SSE API โดยไม่ใช้ Web Framework ภายนอก ช่วยลดต้นทุน Cloud API 100% และรักษาความลับของซอร์สโค้ดภายในเครือข่ายองค์กร',
      stage: 'Internal service',
      tags: [
        'Go 1.27',
        'SQLite WAL',
        'Ollama / vLLM',
        'OpenAI SSE',
        'Multi-Agent',
        'Distroless Docker',
      ],
      contribution:
        'ออกแบบและพัฒนา Go 1.27 Domain-Driven Modular Monolith โดยไม่พึ่ง Framework ภายนอก (11 โดเมน, 73 ไฟล์ .go, 8,040 บรรทัด) ร่วมกับ Pure-Go SQLite (modernc.org/sqlite WAL mode, CGO_ENABLED=0), หน้าแดชบอร์ด SSR 6 หน้า (html/template), เกตเวย์ OpenAI SSE + Tool Calling + Multimodal, ระบบติดตาม GPU/Ollama แบบเรียลไทม์ (nvidia-smi + /api/ps) และ Distroless non-root container ที่ผ่านทั้ง 19 Unit/E2E tests พร้อม go test -race',
      decision:
        'สร้าง Self-Healing Agentic Middleware (ซ่อม XML tag, เทียบ workspace เพื่อแก้ indentation ของ tool call, ตัด loop เรียกซ้ำ, กระตุ้นต่ออัตโนมัติ), SDLC State Machine พร้อม Checkpoint และ Context Compaction รักษา KV-Cache, ไปป์ไลน์ Multi-Agent 4 ขั้น (Architect → Developer → go vet/test -race Gate → Senior Escalation), คลัง API Key (SHA-256 + AES-256-GCM), เซ็นเซอร์ PII ใน Log และคิว gpuSem ขนาด 1 ป้องกัน VRAM thrashing',
      limitation:
        'ออกแบบสำหรับใช้งานในเครือข่ายภายในองค์กร/LAN ที่เชื่อถือได้ (หน้าจัดการ SSR /ui/* ยังไม่มี Admin Login แยก และประวัติ Multi-Agent Run เก็บสูงสุด 20 รายการในหน่วยความจำ) โดยออกแบบ Repository Interface ไว้รองรับการขยายสู่ PostgreSQL และ Multi-GPU vLLM ในอนาคต',
    },
  ],
  practices: [
    {
      ...en.practices[0]!,
      title: 'วิเคราะห์ปัญหาจากหลักฐาน',
      description:
        'ตามอาการผ่าน Error, Log และข้อมูลที่ข้ามแต่ละชั้นของระบบ ให้การแก้ไขอธิบายสาเหตุได้ ไม่ใช่เพียงซ่อนอาการ',
      example:
        'BCG Platform: ตรวจ Error ฝั่ง Frontend และข้อมูลที่ขาดหายเบื้องหลังหน้าจอว่าง แล้วแยกผลลัพธ์ว่างออกจากความล้มเหลวจริง',
    },
    {
      ...en.practices[1]!,
      title: 'แบ่งหน้าที่ Backend ให้ชัดเจน',
      description:
        'ทำให้ API, Business Logic, การเข้าถึงข้อมูล และการตัดสินสิทธิ์ เข้าใจและดูแลต่อได้เมื่อระบบเติบโต',
      example:
        'BCG Platform: Node.js, TypeScript และ Express แบบ Modular Monolith พร้อมการแบ่งสิทธิ์ตามบทบาทผู้ใช้สี่กลุ่ม',
    },
    {
      ...en.practices[2]!,
      title: 'มองการเปลี่ยนข้อมูลเป็นการเปลี่ยนระบบ',
      description:
        'ทบทวนความสัมพันธ์และความหมายของข้อมูลเดิมก่อนขยายแบบจำลอง เพราะข้อกำหนดใหม่อาจกระทบมากกว่าหนึ่ง Query หรือหน้าจอ',
      example:
        'BCG Platform: ทำงานกับ Prisma, PostgreSQL และ Migration พร้อมพิจารณาการเพิ่มจังหวัดเป็นงานออกแบบที่ต้องดูแลข้อมูลเดิม',
    },
    {
      ...en.practices[3]!,
      title: 'เข้าใจเส้นทางการส่งมอบ',
      description:
        'อธิบายเส้นทางจาก HTTPS ผ่าน Reverse Proxy ไปยัง Container และบริการของแอปได้ พร้อมตรวจปัญหาแยกตามแต่ละขอบเขต',
      example:
        'ประสบการณ์กับ Docker, VPS, HTTPS ผ่าน Cloudflare, Apache Reverse Proxy และการตรวจ Container/Network จาก Log',
    },
    {
      ...en.practices[4]!,
      title: 'ตรวจเส้นทางที่มีโอกาสล้มเหลว',
      description:
        'ให้ความสำคัญกับข้อมูลที่ขาดหาย ขอบเขตสิทธิ์ และพฤติกรรมหลังติดตั้ง แยกการตรวจที่เสนอออกจากผลทดสอบที่มีบันทึกไว้จริง',
      example:
        'สิ่งที่ให้ความสำคัญในการตรวจ: ข้อมูลขาดหายหรือผิดรูปแบบ ผลตอบกลับ HTTP/HTTPS หลังติดตั้ง และความเข้ากันได้หลัง Migration โดยจะเพิ่มตัวอย่างผลที่บันทึกไว้',
    },
  ],
}
