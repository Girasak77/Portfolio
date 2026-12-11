// Featured projects. Add a new project by appending an object — the cards render from this list.
// Rules: only add repoUrl / demoUrl / image when they are real and public.
// `scope` lists what the project covers; for in-development work it is a plan, not a list of finished features.
import type { ImageMetadata } from "astro";
import type { Localized } from "../i18n/utils";

export type ProjectStatus = "in-development" | "experimental" | "live" | "completed";

/** Badge colors per status, shared by the project card and the project page. */
export const statusStyles: Record<ProjectStatus, string> = {
  "in-development": "border-amber-300/30 bg-amber-300/10 text-amber-200",
  experimental: "border-stone-400/30 bg-stone-400/10 text-stone-300",
  live: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  completed: "border-sky-400/30 bg-sky-400/10 text-sky-300",
};

/** One item of what a project covers: a short heading plus one line explaining it. */
export interface ScopeItem {
  title: Localized;
  text: Localized;
}

export interface Project {
  slug: string;
  name: string;
  category: Localized;
  status?: ProjectStatus;
  summary: Localized;
  /** Extra context shown in the expandable details, e.g. how the project evolved. */
  note?: Localized;
  scope: ScopeItem[];
  stack: string[];
  repoUrl?: string;
  /** True when the repository exists but is private, so the card can say so instead of linking. */
  privateRepo?: boolean;
  demoUrl?: string;
  /** Real screenshot only. Import from src/assets so Astro can optimize it. */
  image?: ImageMetadata;
  /** Tailwind gradient for the card header when there is no screenshot. */
  accent: string;
}

export const projects: Project[] = [
  {
    slug: "nubtang",
    name: "NUBTANG",
    category: { en: "Finance Technology / AI Application", th: "Finance Technology / AI Application" },
    status: "in-development",
    summary: {
      en: "An AI-powered financial management application designed to simplify income and expense tracking, product cost management, and financial insights for individuals and small businesses.",
      th: "แอปพลิเคชันบริหารการเงินที่ใช้ AI ช่วยให้การบันทึกรายรับ-รายจ่าย การจัดการต้นทุนสินค้า และการดูภาพรวมทางการเงินของบุคคลและธุรกิจขนาดเล็กทำได้ง่ายขึ้น",
    },
    scope: [
      { title: { en: "Income & expenses", th: "รายรับ-รายจ่าย" }, text: { en: "Record transactions with a form or simply by telling the AI assistant.", th: "บันทึกรายการได้ทั้งผ่านฟอร์ม หรือพิมพ์บอกผู้ช่วย AI" } },
      { title: { en: "Financial dashboard", th: "Dashboard การเงิน" }, text: { en: "A clear summary of income, expenses and profit for each shop.", th: "สรุปรายรับ รายจ่าย และกำไรของแต่ละร้านให้อ่านง่าย" } },
      { title: { en: "Product cost tracking", th: "ต้นทุนสินค้า" }, text: { en: "Track products, stock and cost of goods to see real profit per item.", th: "ติดตามสินค้า สต็อก และต้นทุน เพื่อรู้กำไรจริงของสินค้าแต่ละชิ้น" } },
      { title: { en: "AI assistant", th: "ผู้ช่วย AI" }, text: { en: "Ask questions or record data in chat; any change requires the user's confirmation first.", th: "ถามข้อมูลหรือสั่งบันทึกผ่านแชท ทุกคำสั่งที่แก้ไขข้อมูลต้องให้ผู้ใช้กดยืนยันก่อน" } },
      { title: { en: "Several shops, one account", th: "หลายร้านในบัญชีเดียว" }, text: { en: "Each shop's data is kept in its own workspace.", th: "ข้อมูลของแต่ละร้านแยกเก็บใน workspace ของตัวเอง" } },
      { title: { en: "Mobile-friendly web app", th: "ใช้งานได้ทุกอุปกรณ์" }, text: { en: "Responsive web app and PWA first, with a native app planned later.", th: "เริ่มจาก Responsive Web App และ PWA แล้วต่อยอดเป็น Mobile App ภายหลัง" } },
    ],
    stack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "Better Auth", "Gemini API"],
    privateRepo: true,
    accent: "from-[#5c4d2a] via-[#25200f] to-[#101011]",
  },
  {
    slug: "roinovel",
    name: "Roinovel",
    category: { en: "Digital Publishing Platform", th: "Digital Publishing Platform" },
    status: "in-development",
    summary: {
      en: "A digital publishing platform designed for online novel readers and writers, focusing on content management, reading experiences, publishing workflows, and future monetization capabilities.",
      th: "แพลตฟอร์มเผยแพร่นิยายออนไลน์สำหรับนักอ่านและนักเขียน เน้นการจัดการเนื้อหา ประสบการณ์การอ่าน ขั้นตอนการเผยแพร่ และรองรับการสร้างรายได้ในอนาคต",
    },
    scope: [
      { title: { en: "Reading experience", th: "ประสบการณ์การอ่าน" }, text: { en: "A reading page designed for long, uninterrupted reading sessions.", th: "หน้าอ่านนิยายที่ออกแบบให้อ่านต่อเนื่องได้นาน ๆ โดยไม่มีสิ่งรบกวน" } },
      { title: { en: "Writer dashboard", th: "Dashboard นักเขียน" }, text: { en: "A workspace where writers manage their own novels and chapters.", th: "พื้นที่ให้นักเขียนจัดการนิยายและตอนต่าง ๆ ของตัวเอง" } },
      { title: { en: "Publishing workflow", th: "การเผยแพร่ตอนใหม่" }, text: { en: "Writers prepare chapters and publish them for readers when ready.", th: "นักเขียนเตรียมเนื้อหา แล้วกดเผยแพร่ให้ผู้อ่านเห็นเมื่อพร้อม" } },
      { title: { en: "Accounts & roles", th: "บัญชีและสิทธิ์ผู้ใช้" }, text: { en: "Sign-up and sign-in, with separate permissions for readers, writers and admins.", th: "สมัครสมาชิก เข้าสู่ระบบ และแยกสิทธิ์นักอ่าน นักเขียน และผู้ดูแล" } },
      { title: { en: "AI writing studio", th: "สตูดิโอเขียนนิยายด้วย AI" }, text: { en: "A local studio where AI helps writers plan and draft stories.", th: "เครื่องมือบนเครื่องของนักเขียน ใช้ AI ช่วยวางโครงเรื่องและร่างเนื้อหา" } },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Better Auth"],
    privateRepo: true,
    accent: "from-[#382c54] via-[#151f3e] to-[#101011]",
  },
  {
    slug: "plotd",
    name: "PlotD",
    category: { en: "Real Estate Platform", th: "Real Estate Platform" },
    summary: {
      en: "A real estate marketplace project designed to connect property owners, brokers, and potential buyers through property listings, search functionality, map integration, and user management.",
      th: "แพลตฟอร์มซื้อ ขาย และเช่าอสังหาริมทรัพย์ ที่เชื่อมต่อเจ้าของทรัพย์ นายหน้า และผู้สนใจ ผ่านระบบประกาศ การค้นหา แผนที่ และการจัดการผู้ใช้งาน",
    },
    note: {
      en: "First built with Express, EJS and MySQL/SQLite, then migrated to a Next.js frontend and NestJS backend on PostgreSQL while keeping the original API paths.",
      th: "พัฒนาครั้งแรกด้วย Express, EJS และ MySQL/SQLite จากนั้นย้ายระบบมาเป็น Next.js และ NestJS บน PostgreSQL โดยยังคงเส้นทาง API เดิมไว้",
    },
    scope: [
      { title: { en: "Property listings", th: "ลงประกาศทรัพย์" }, text: { en: "Owners post properties through a multi-step form with up to 10 photos.", th: "เจ้าของลงประกาศผ่านฟอร์มหลายขั้นตอน พร้อมรูปได้สูงสุด 10 รูป" } },
      { title: { en: "Map", th: "แผนที่" }, text: { en: "Pin each property's location and view listings on a map.", th: "ปักหมุดตำแหน่งทรัพย์ และดูตำแหน่งประกาศบนแผนที่" } },
      { title: { en: "Role-based dashboards", th: "แดชบอร์ดตามบทบาท" }, text: { en: "Separate dashboards for property owners, brokers and administrators.", th: "แยกหน้าจัดการสำหรับเจ้าของทรัพย์ นายหน้า และผู้ดูแลระบบ" } },
      { title: { en: "Search & filters", th: "ค้นหาและกรอง" }, text: { en: "Find listings by filters, with sorting and pagination.", th: "ค้นหาประกาศด้วยตัวกรอง พร้อมเรียงลำดับและแบ่งหน้า" } },
      { title: { en: "Admin tools", th: "เครื่องมือผู้ดูแล" }, text: { en: "Admins review listings, users and reports.", th: "ผู้ดูแลตรวจสอบประกาศ ผู้ใช้ และรายงานปัญหา" } },
    ],
    stack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Leaflet", "Express.js", "MySQL"],
    privateRepo: true,
    accent: "from-[#1d4d4b] via-[#142525] to-[#101011]",
  },
  {
    slug: "bpms",
    name: "BPMS",
    category: { en: "Healthcare Management System", th: "Healthcare Management System" },
    summary: {
      en: "A patient management system project integrating web technologies with LINE Messaging API to support patient information management and communication workflows.",
      th: "ระบบจัดการข้อมูลผู้ป่วยที่เชื่อมต่อเว็บแอปพลิเคชันกับ LINE Messaging API เพื่อรองรับการจัดการข้อมูลผู้ป่วยและการสื่อสาร",
    },
    scope: [
      { title: { en: "Patient records", th: "ข้อมูลผู้ป่วย" }, text: { en: "Store and look up patient information through a web interface.", th: "บันทึกและค้นหาข้อมูลผู้ป่วยผ่านหน้าเว็บ" } },
      { title: { en: "LINE integration", th: "เชื่อมต่อ LINE" }, text: { en: "Communicate with patients through the LINE Messaging API.", th: "สื่อสารกับผู้ป่วยผ่าน LINE Messaging API" } },
      { title: { en: "REST API", th: "REST API" }, text: { en: "An API layer between the web interface and the database.", th: "API เชื่อมระหว่างหน้าเว็บกับฐานข้อมูล" } },
      { title: { en: "Sign-in", th: "การยืนยันตัวตน" }, text: { en: "Users must sign in before accessing patient data.", th: "ต้องเข้าสู่ระบบก่อนเข้าถึงข้อมูลผู้ป่วย" } },
      { title: { en: "Automated API tests", th: "ทดสอบ API อัตโนมัติ" }, text: { en: "API endpoints tested with Jest and Supertest.", th: "ทดสอบ API ด้วย Jest และ Supertest" } },
    ],
    stack: ["Node.js", "Express.js", "SQLite", "LINE Messaging API", "Jest", "Supertest"],
    accent: "from-[#2a465c] via-[#152331] to-[#101011]",
  },
  {
    slug: "service-it",
    name: "Service IT",
    category: { en: "IT Service Management", th: "IT Service Management" },
    summary: {
      en: "An IT service management application designed to support service requests, technical support workflows, and role-based user management.",
      th: "แอปพลิเคชันจัดการงานบริการด้าน IT รองรับการแจ้งคำขอบริการ ขั้นตอนการซัพพอร์ต และการจัดการผู้ใช้งานตามบทบาท",
    },
    scope: [
      { title: { en: "Service requests", th: "แจ้งคำขอบริการ" }, text: { en: "Users submit IT problems or service requests.", th: "ผู้ใช้แจ้งปัญหาหรือขอรับบริการด้าน IT" } },
      { title: { en: "Support workflow", th: "ติดตามงานซัพพอร์ต" }, text: { en: "Requests are tracked until the work is completed.", th: "ติดตามสถานะคำขอจนดำเนินการเสร็จ" } },
      { title: { en: "Users & roles", th: "ผู้ใช้และสิทธิ์" }, text: { en: "Access is separated by user role.", th: "แยกสิทธิ์การใช้งานตามบทบาทของผู้ใช้" } },
      { title: { en: "MVC structure", th: "โครงสร้าง MVC" }, text: { en: "Code organized into models, views and controllers.", th: "แยกโค้ดเป็น Model, View และ Controller" } },
      { title: { en: "Full CRUD", th: "CRUD ครบ" }, text: { en: "Create, view, update and delete across the system.", th: "เพิ่ม ดู แก้ไข และลบข้อมูลได้ครบทุกส่วน" } },
    ],
    stack: ["Node.js", "Express.js", "SQLite", "JavaScript"],
    accent: "from-[#694536] via-[#281b19] to-[#101011]",
  },
  {
    slug: "veloce-ai",
    name: "Veloce AI",
    category: { en: "Experimental AI Application", th: "Experimental AI Application" },
    status: "experimental",
    summary: {
      en: "An experimental desktop application developed to explore AI integration, language model providers, and AI-powered productivity workflows.",
      th: "แอปพลิเคชันเดสก์ท็อปเชิงทดลอง พัฒนาเพื่อศึกษาการเชื่อมต่อ AI ผู้ให้บริการ Language Model และ workflow การทำงานที่ใช้ AI",
    },
    scope: [
      { title: { en: "Many AI tools, one window", th: "รวม AI หลายตัวไว้ที่เดียว" }, text: { en: "Switch between several AI command-line tools without opening separate apps.", th: "สลับใช้ AI CLI หลายตัวได้ในหน้าต่างเดียว ไม่ต้องเปิดหลายโปรแกรม" } },
      { title: { en: "Three modes", th: "3 โหมดการใช้งาน" }, text: { en: "Agent, Code (built-in terminal) and Chat.", th: "โหมด Agent, Code (terminal ในแอป) และ Chat" } },
      { title: { en: "Local storage", th: "เก็บข้อมูลในเครื่อง" }, text: { en: "Chats and settings are stored in SQLite on the user's computer.", th: "ประวัติแชทและการตั้งค่าเก็บด้วย SQLite บนเครื่องผู้ใช้" } },
    ],
    stack: ["Electron", "Node.js", "React", "SQLite", "LLM Integration"],
    privateRepo: true,
    accent: "from-[#3a2a4f] via-[#1b1526] to-[#101011]",
  },
  {
    slug: "portfolio",
    name: "Personal Portfolio",
    category: { en: "Web Development", th: "Web Development" },
    status: "live",
    summary: {
      en: "A bilingual personal portfolio website designed to present professional experience, technical skills, and software development projects through a responsive and accessible interface.",
      th: "เว็บไซต์ Portfolio สองภาษา นำเสนอประสบการณ์ ทักษะ และผลงานด้านการพัฒนาซอฟต์แวร์ ผ่านหน้าเว็บที่รองรับทุกขนาดหน้าจอและเข้าถึงได้ง่าย",
    },
    scope: [
      { title: { en: "Two languages", th: "สองภาษา" }, text: { en: "Thai and English versions of every page, switchable anywhere.", th: "มีหน้าภาษาไทยและอังกฤษครบทุกหน้า สลับภาษาได้ทุกจุด" } },
      { title: { en: "Content as data", th: "ข้อมูลแยกจากหน้าเว็บ" }, text: { en: "Profile, skills and projects live in typed data files, separate from the UI.", th: "โปรไฟล์ ทักษะ และผลงานเก็บในไฟล์ข้อมูลแบบ type-safe แยกจาก UI" } },
      { title: { en: "Responsive layout", th: "รองรับทุกหน้าจอ" }, text: { en: "Designed for phones, tablets and desktops.", th: "ออกแบบให้ใช้งานได้ดีทั้งมือถือ แท็บเล็ต และคอมพิวเตอร์" } },
      { title: { en: "Automatic deployment", th: "Deploy อัตโนมัติ" }, text: { en: "Every push to main is built and published to GitHub Pages.", th: "ทุกครั้งที่ push ไปที่ main ระบบจะ build และเผยแพร่ขึ้น GitHub Pages ให้เอง" } },
    ],
    stack: ["Astro", "TypeScript", "Tailwind CSS", "GitHub Pages"],
    repoUrl: "https://github.com/Girasak77/Portfolio",
    demoUrl: "https://girasak77.github.io/Portfolio/",
    accent: "from-[#644426] via-[#302011] to-[#101011]",
  },
];
