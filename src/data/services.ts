// Freelance services. No prices on purpose: scope is estimated per project.
import type { Localized } from "../i18n/utils";

export interface Service {
  id: string;
  icon: "web" | "stack" | "design" | "api" | "ai" | "wrench";
  title: Localized;
  description: Localized;
}

export const services: Service[] = [
  {
    id: "website",
    icon: "web",
    title: { en: "Website Development", th: "พัฒนาเว็บไซต์" },
    description: {
      en: "Websites and web applications that work well on both desktop and mobile.",
      th: "พัฒนาเว็บไซต์และเว็บแอปพลิเคชัน รองรับการแสดงผลบนคอมพิวเตอร์และมือถือ",
    },
  },
  {
    id: "fullstack",
    icon: "stack",
    title: { en: "Full-stack Development", th: "Full-stack Development" },
    description: {
      en: "Frontend, backend, database and API work, scoped to what your project needs.",
      th: "พัฒนาระบบ Frontend, Backend, Database และ API ตามขอบเขตและความต้องการของโปรเจกต์",
    },
  },
  {
    id: "uiux",
    icon: "design",
    title: { en: "UI/UX Design", th: "UI/UX Design" },
    description: {
      en: "Websites, dashboards and web app interfaces designed around clarity and ease of use.",
      th: "ออกแบบเว็บไซต์ Dashboard และ Web Application โดยให้ความสำคัญกับความสวยงามและประสบการณ์ผู้ใช้งาน",
    },
  },
  {
    id: "api",
    icon: "api",
    title: { en: "API Development & Integration", th: "พัฒนาและเชื่อมต่อ API" },
    description: {
      en: "REST APIs and integrations with third-party services.",
      th: "พัฒนา REST API และเชื่อมต่อระบบกับบริการภายนอก",
    },
  },
  {
    id: "ai",
    icon: "ai",
    title: { en: "AI Integration", th: "AI Integration" },
    description: {
      en: "Adding AI and large language model features to websites and software.",
      th: "นำ AI และ Large Language Models มาประยุกต์ใช้กับเว็บไซต์และซอฟต์แวร์",
    },
  },
  {
    id: "maintenance",
    icon: "wrench",
    title: { en: "Website Maintenance & Bug Fixing", th: "ดูแลเว็บไซต์และแก้ไขปัญหา" },
    description: {
      en: "Investigating, diagnosing and fixing website issues within an agreed scope.",
      th: "ตรวจสอบ วิเคราะห์ และแก้ไขปัญหาเว็บไซต์ตามขอบเขตงานที่ตกลงกัน",
    },
  },
];
