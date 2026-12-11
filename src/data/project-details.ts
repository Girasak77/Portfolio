// Long-form content for /projects/[slug]. Only facts verified from each project's source code / README.
// Projects without an entry here (e.g. BPMS, Service IT) still get a detail page built from projects.ts alone.
import type { Localized } from "../i18n/utils";

export interface ProjectDetails {
  overview: Localized<string[]>;
  architecture?: Localized<string[]>;
  highlights?: Localized<string[]>;
}

export const projectDetails: Record<string, ProjectDetails> = {
  nubtang: {
    overview: {
      en: [
        "NUBTANG helps small business owners record income and expenses, transfer slips, receipts, products, stock and cost of goods — through both an AI chat assistant and regular forms and dashboards.",
        "It is being built as a responsive web app and PWA first, with a native mobile app planned later on the same backend and database.",
      ],
      th: [
        "NUBTANG ช่วยเจ้าของธุรกิจขนาดเล็กบันทึกรายรับ-รายจ่าย สลิปโอนเงิน ใบเสร็จ สินค้า สต็อก และต้นทุนสินค้า ได้ทั้งผ่านการคุยกับผู้ช่วย AI และผ่านฟอร์มกับ Dashboard ปกติ",
        "พัฒนาเป็น Responsive Web App และ PWA ก่อน แล้ววางแผนต่อยอดเป็น Mobile App บน Backend และฐานข้อมูลเดียวกัน",
      ],
    },
    architecture: {
      en: [
        "pnpm monorepo: Next.js (App Router) frontend and a NestJS modular-monolith REST API",
        "PostgreSQL with Prisma, multi-workspace data model (one account, several shops)",
        "Better Auth with HttpOnly session cookies, CSRF origin checks and workspace membership guards",
        "AI provider abstraction (mock, local Ollama, Gemini) with an allowlisted tool registry",
      ],
      th: [
        "pnpm monorepo: Frontend เป็น Next.js (App Router) และ REST API เป็น NestJS แบบ modular monolith",
        "PostgreSQL ร่วมกับ Prisma โครงสร้างข้อมูลแบบหลาย workspace (หนึ่งบัญชีมีได้หลายร้าน)",
        "Better Auth ใช้ HttpOnly session cookie, ตรวจ CSRF origin และตรวจสิทธิ์สมาชิกของ workspace",
        "แยกชั้นผู้ให้บริการ AI (mock, Ollama ในเครื่อง, Gemini) พร้อม tool registry แบบกำหนดสิทธิ์",
      ],
    },
    highlights: {
      en: [
        "AI actions that change data go through a pending-confirmation step with tamper checks before they are applied",
        "Per-workspace AI usage quota reserved atomically in the database",
        "Transfer-slip upload with QR reading and duplicate-slip detection",
        "Unit and API tests with Jest and Supertest",
      ],
      th: [
        "คำสั่งจาก AI ที่แก้ไขข้อมูลต้องผ่านขั้นตอนยืนยันก่อน และมีการตรวจว่าคำสั่งไม่ถูกแก้ไขระหว่างทาง",
        "จำกัดโควตาการใช้ AI ต่อ workspace โดยจองโควตาแบบ atomic ในฐานข้อมูล",
        "อัปโหลดสลิปโอนเงิน อ่าน QR และตรวจจับสลิปซ้ำ",
        "Unit test และ API test ด้วย Jest และ Supertest",
      ],
    },
  },
  roinovel: {
    overview: {
      en: [
        "Roinovel is a Thai online novel platform designed around the reading experience. It is split into two independent systems: a public web platform for readers and writers, and a local AI writing studio that runs on the writer's own computer.",
      ],
      th: [
        "Roinovel เป็นแพลตฟอร์มนิยายออนไลน์ภาษาไทยที่ออกแบบโดยให้ประสบการณ์การอ่านเป็นหลัก แบ่งเป็นสองระบบที่แยกกันอิสระ คือเว็บไซต์สำหรับนักอ่านและนักเขียน และสตูดิโอเขียนนิยายด้วย AI ที่รันบนเครื่องของนักเขียนเอง",
      ],
    },
    architecture: {
      en: [
        "Web platform: Next.js, TypeScript, Tailwind CSS, PostgreSQL with Drizzle ORM",
        "Better Auth with role-based access for readers, writers and admins",
        "Local studio: Express + SQLite backend with a React + Vite client, bound to localhost only",
        "Pluggable AI provider registry (including Gemini and local Ollama); API keys stored in the OS credential manager, never in plain text",
      ],
      th: [
        "เว็บไซต์: Next.js, TypeScript, Tailwind CSS, PostgreSQL ร่วมกับ Drizzle ORM",
        "Better Auth พร้อมสิทธิ์ตามบทบาท นักอ่าน นักเขียน และผู้ดูแล",
        "สตูดิโอในเครื่อง: Backend เป็น Express + SQLite และ Client เป็น React + Vite เปิดให้เข้าถึงได้เฉพาะในเครื่อง",
        "ระบบผู้ให้บริการ AI ที่เพิ่มได้ (รวมถึง Gemini และ Ollama ในเครื่อง) เก็บ API key ใน Credential Manager ของระบบปฏิบัติการ ไม่เก็บเป็นข้อความธรรมดา",
      ],
    },
  },
  plotd: {
    overview: {
      en: [
        "PlotD is a platform for buying, selling and renting property, with separate workspaces for property owners, brokers and administrators.",
        "The first version was a server-rendered Express app. I later migrated it to a modern stack while keeping every original API path and redirecting all legacy page URLs, so existing links and integrations kept working.",
      ],
      th: [
        "PlotD เป็นแพลตฟอร์มซื้อ ขาย และเช่าอสังหาริมทรัพย์ แยกพื้นที่ทำงานสำหรับเจ้าของทรัพย์ นายหน้า และผู้ดูแลระบบ",
        "เวอร์ชันแรกเป็น Express แบบ server-rendered ต่อมาผมย้ายระบบมาใช้ stack ใหม่ โดยคงเส้นทาง API เดิมไว้ทั้งหมด และ redirect URL หน้าเว็บเดิมทุกหน้า เพื่อให้ลิงก์และระบบที่เชื่อมต่ออยู่ยังทำงานได้",
      ],
    },
    architecture: {
      en: [
        "Before: Express, EJS templates, Knex, SQLite / MySQL",
        "After: Next.js (App Router) frontend and NestJS backend on PostgreSQL",
        "Shared TypeScript contracts package between frontend and backend",
        "Leaflet maps for property locations; Docker Compose for the full stack",
      ],
      th: [
        "เดิม: Express, EJS template, Knex, SQLite / MySQL",
        "ใหม่: Frontend เป็น Next.js (App Router) และ Backend เป็น NestJS บน PostgreSQL",
        "มีแพ็กเกจ TypeScript contracts ใช้ร่วมกันระหว่าง Frontend และ Backend",
        "แผนที่ด้วย Leaflet และรันทั้งระบบด้วย Docker Compose",
      ],
    },
    highlights: {
      en: [
        "Migrated data from the legacy database with a documented cutover and rollback plan",
        "Visual baseline of the legacy app captured with Playwright (desktop and mobile) to compare against the new UI",
        "Multi-step listing form with map pin and image upload",
        "Tests with Vitest, Testing Library, Supertest and Playwright",
      ],
      th: [
        "ย้ายข้อมูลจากฐานข้อมูลเดิม พร้อมเอกสารขั้นตอนการเปลี่ยนระบบและการย้อนกลับ",
        "เก็บภาพหน้าจอระบบเดิมด้วย Playwright (เดสก์ท็อปและมือถือ) เพื่อเทียบกับหน้าจอใหม่",
        "ฟอร์มลงประกาศหลายขั้นตอน พร้อมปักหมุดแผนที่และอัปโหลดรูป",
        "ทดสอบด้วย Vitest, Testing Library, Supertest และ Playwright",
      ],
    },
  },
  "veloce-ai": {
    overview: {
      en: [
        "Veloce AI is a desktop app that brings several AI command-line tools into one window, with Agent, Code (terminal) and Chat modes. It was built to explore how different language model providers and AI agents fit into everyday development work. It is no longer under active development.",
      ],
      th: [
        "Veloce AI เป็นแอปเดสก์ท็อปที่รวมเครื่องมือ AI แบบ command line หลายตัวไว้ในหน้าต่างเดียว มีโหมด Agent, Code (terminal) และ Chat พัฒนาขึ้นเพื่อศึกษาว่าผู้ให้บริการ Language Model และ AI Agent แต่ละแบบเข้ากับงานพัฒนาซอฟต์แวร์ประจำวันได้อย่างไร ปัจจุบันหยุดพัฒนาแล้ว",
      ],
    },
    architecture: {
      en: [
        "Electron shell with a React + Vite interface",
        "Local Express + WebSocket server with SQLite storage",
        "Embedded terminal (xterm.js) for the Code mode",
      ],
      th: [
        "Electron เป็นตัวแอป และหน้าจอสร้างด้วย React + Vite",
        "Server ในเครื่องด้วย Express + WebSocket และเก็บข้อมูลด้วย SQLite",
        "Terminal ในแอป (xterm.js) สำหรับโหมด Code",
      ],
    },
    highlights: {
      en: ["Packaged Windows installer with in-app updates delivered through GitHub Releases"],
      th: ["ทำไฟล์ติดตั้งสำหรับ Windows และอัปเดตภายในแอปผ่าน GitHub Releases"],
    },
  },
  portfolio: {
    overview: {
      en: [
        "This site. A bilingual static portfolio where all content — profile, skills, experience and projects — lives in typed data files, so adding a project means adding one object rather than editing markup in two languages.",
      ],
      th: [
        "เว็บไซต์นี้เอง เป็น Portfolio แบบ static สองภาษา เนื้อหาทั้งหมด ทั้งโปรไฟล์ ทักษะ ประสบการณ์ และผลงาน เก็บอยู่ในไฟล์ข้อมูลแบบ type-safe การเพิ่มโปรเจกต์จึงเพิ่มข้อมูลแค่จุดเดียว ไม่ต้องแก้ HTML ทั้งสองภาษา",
      ],
    },
    architecture: {
      en: [
        "Astro static output with Tailwind CSS",
        "Typed i18n: the Thai dictionary is type-checked against the English one",
        "Images optimized at build time to responsive WebP",
        "Deployed to GitHub Pages by GitHub Actions on every push to main",
      ],
      th: [
        "Astro แบบ static ร่วมกับ Tailwind CSS",
        "ระบบสองภาษาแบบ type-safe: ข้อความภาษาไทยถูกตรวจ key ให้ตรงกับภาษาอังกฤษ",
        "Optimize รูปเป็น WebP หลายขนาดตอน build",
        "Deploy ขึ้น GitHub Pages ด้วย GitHub Actions ทุกครั้งที่ push ไปที่ main",
      ],
    },
    highlights: {
      en: [
        "No JavaScript required for content or navigation; interactions are progressive enhancements",
        "Open Graph, hreflang, structured data and a sitemap for search engines",
      ],
      th: [
        "เนื้อหาและการนำทางใช้งานได้โดยไม่ต้องมี JavaScript ส่วนลูกเล่นต่าง ๆ เป็นส่วนเสริม",
        "มี Open Graph, hreflang, structured data และ sitemap สำหรับ search engine",
      ],
    },
  },
};
