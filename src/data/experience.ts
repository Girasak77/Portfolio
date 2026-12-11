// Professional and independent experience. Do not add company names or internal system details.
import type { Localized } from "../i18n/utils";

export interface Experience {
  id: string;
  title: Localized;
  /** Displayed as-is. Use only confirmed dates (currently the year only). */
  period: Localized;
  kind: "internship" | "independent";
  summary?: Localized;
  points: Localized<string[]>;
  tags: string[];
}

export const experience: Experience[] = [
  {
    id: "internship",
    title: { en: "Software Developer Intern", th: "Software Developer Intern" },
    period: { en: "2026", th: "2569 (2026)" },
    kind: "internship",
    points: {
      en: [
        "Developed and improved web applications as part of a development team",
        "Built user interfaces with Next.js and TypeScript",
        "Worked with backend services and REST APIs on a NestJS and PostgreSQL stack",
        "Designed and refined user interface screens",
        "Analyzed system flows and business logic",
        "Connected frontend features to backend data",
        "Collaborated with the team using Git and GitHub",
        "Used Docker for the development environment",
        "Investigated and fixed issues during development",
      ],
      th: [
        "พัฒนาและปรับปรุงเว็บแอปพลิเคชันร่วมกับทีม",
        "พัฒนาส่วนติดต่อผู้ใช้งานด้วย Next.js และ TypeScript",
        "ทำงานกับระบบ Backend และ REST API ที่ใช้ NestJS และ PostgreSQL",
        "ออกแบบและปรับปรุง User Interface",
        "วิเคราะห์ System Flow และ Business Logic",
        "เชื่อมต่อข้อมูลระหว่าง Frontend และ Backend",
        "ใช้ Git และ GitHub ในการทำงานร่วมกับทีม",
        "ใช้ Docker สำหรับ Development Environment",
        "ตรวจสอบและแก้ไขปัญหาระหว่างการพัฒนา",
      ],
    },
    tags: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "REST API", "Docker", "Git"],
  },
  {
    id: "independent",
    title: { en: "Independent Software Development", th: "พัฒนาซอฟต์แวร์แบบอิสระ" },
    period: { en: "Personal projects", th: "โปรเจกต์ส่วนตัว" },
    kind: "independent",
    summary: {
      en: "Designing and building my own products end to end — from database schema and API to interface and deployment.",
      th: "ออกแบบและพัฒนาผลิตภัณฑ์ของตัวเองครบทุกส่วน ตั้งแต่โครงสร้างฐานข้อมูล API ไปจนถึงหน้าจอผู้ใช้งานและการ deploy",
    },
    points: {
      en: [
        "Full-stack application development with Next.js, NestJS and Express",
        "AI-powered application development and LLM provider integration",
        "Relational database architecture with PostgreSQL, Prisma and Drizzle ORM",
        "Product design and UI/UX development",
        "REST API design and third-party API integration",
      ],
      th: [
        "พัฒนา Full-stack Application ด้วย Next.js, NestJS และ Express",
        "พัฒนาแอปพลิเคชันที่ใช้ AI และเชื่อมต่อผู้ให้บริการ LLM",
        "ออกแบบฐานข้อมูลเชิงสัมพันธ์ด้วย PostgreSQL, Prisma และ Drizzle ORM",
        "ออกแบบผลิตภัณฑ์และพัฒนา UI/UX",
        "ออกแบบ REST API และเชื่อมต่อ API ภายนอก",
      ],
    },
    tags: ["Full-stack", "AI Integration", "Database Architecture", "Product Design", "API Integration"],
  },
];
