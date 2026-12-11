// Skills are split by evidence, not by self-rated percentages.
// core: used in my own repositories or professional work.
// additional: studied / used in coursework; move to core once there is a real project to point to.
import type { Localized } from "../i18n/utils";

export interface SkillGroup {
  id: string;
  icon: "code" | "web" | "stack" | "database" | "ai" | "wrench";
  title: Localized;
  core: string[];
  additional: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    icon: "code",
    title: { en: "Languages", th: "ภาษาโปรแกรม" },
    core: ["TypeScript", "JavaScript"],
    additional: ["Python", "C#", "Java", "PHP", "C++", "Go"],
  },
  {
    id: "frontend",
    icon: "web",
    title: { en: "Frontend", th: "Frontend" },
    core: ["React", "Next.js", "Astro", "Tailwind CSS", "HTML5", "CSS3", "Responsive Web Design"],
    additional: ["Vue.js", "Bootstrap", "shadcn/ui"],
  },
  {
    id: "backend",
    icon: "stack",
    title: { en: "Backend", th: "Backend" },
    core: ["Node.js", "NestJS", "Express.js", "REST API", "Authentication & Authorization", "Business Logic"],
    additional: [],
  },
  {
    id: "database",
    icon: "database",
    title: { en: "Database & ORM", th: "ฐานข้อมูลและ ORM" },
    core: ["PostgreSQL", "MySQL", "SQLite", "Prisma ORM", "Drizzle ORM", "Relational Database Design"],
    additional: ["Microsoft SQL Server"],
  },
  {
    id: "ai",
    icon: "ai",
    title: { en: "AI", th: "AI" },
    core: ["LLM Integration", "Gemini API", "AI Agent Integration", "Prompt Engineering", "AI-assisted Development"],
    additional: [],
  },
  {
    id: "tools",
    icon: "wrench",
    title: { en: "Tools & Testing", th: "เครื่องมือและการทดสอบ" },
    core: ["Git", "GitHub", "Docker", "Swagger", "Jest", "Supertest", "Visual Studio Code"],
    additional: ["Postman", "DBeaver", "Figma"],
  },
];

export const engineeringPractices: string[] = [
  "MVC Architecture",
  "Object-Oriented Programming",
  "System Design",
  "API Design",
  "Clean Code Principles",
  "Debugging",
  "Software Testing",
];
