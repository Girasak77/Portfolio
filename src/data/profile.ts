// Single source of truth for identity, positioning and contact channels.
// Leave optional URLs undefined until a real link exists — components hide anything that is missing.
import type { Localized } from "../i18n/utils";

export interface SocialLink {
  id: "email" | "github" | "linkedin" | "fastwork" | "instagram" | "facebook";
  label: string;
  href: string;
  /** Shown in the main contact list (professional channels). Others only appear in the footer. */
  primary: boolean;
  /** Visible text for primary channels, e.g. the email address or GitHub handle. */
  display?: string;
}

export const profile = {
  name: { en: "Jeerasak Aakchantuek", th: "จีรศักดิ์ เอกจันทึก" } satisfies Localized,
  firstName: { en: "Jeerasak", th: "จีรศักดิ์ เอกจันทึก" } satisfies Localized,
  nickname: "James",
  role: "Full-stack Developer",
  secondaryRole: "Software Development & AI Integration",
  tagline: {
    en: "Building reliable software and meaningful digital experiences.",
    th: "พัฒนาซอฟต์แวร์และสร้างประสบการณ์ดิจิทัลที่ตอบโจทย์การใช้งานจริง",
  } satisfies Localized,
  intro: {
    en: [
      "I'm a full-stack developer passionate about building modern web applications, reliable backend systems, and intuitive user experiences. I enjoy solving real-world problems through software development, database architecture, and artificial intelligence.",
      "I continuously explore new technologies and improve my skills through practical projects, with a focus on building applications that are maintainable, accessible, and useful.",
    ],
    th: [
      "ผมเป็นนักพัฒนาซอฟต์แวร์ที่สนใจการพัฒนาเว็บแอปพลิเคชัน ระบบ Backend ฐานข้อมูล และการออกแบบประสบการณ์ผู้ใช้งาน รวมถึงการนำเทคโนโลยี AI มาประยุกต์ใช้เพื่อแก้ปัญหาและเพิ่มประสิทธิภาพให้กับระบบ",
      "ผมให้ความสำคัญกับการเรียนรู้อย่างต่อเนื่อง การพัฒนาซอฟต์แวร์ที่ดูแลรักษาได้ และการสร้างผลงานที่สามารถนำไปใช้งานได้จริง",
    ],
  } satisfies Localized<string[]>,
  availability: {
    en: ["Open to job opportunities", "Available for freelance projects"],
    th: ["พร้อมร่วมงานกับทีม", "รับงาน Freelance"],
  } satisfies Localized<string[]>,
  about: {
    en: [
      "I'm Jeerasak Aakchantuek, also known as James, an Information Technology student at Buriram Rajabhat University with a strong interest in software development, full-stack engineering, and artificial intelligence.",
      "I have hands-on experience building web applications across both frontend and backend systems, including user interface development, database design, REST API integration, authentication, testing, and collaborative development using Git.",
      "I'm particularly interested in integrating AI into practical software solutions, improving development workflows, and creating digital products that solve real-world problems.",
      "I value continuous learning, maintainable code, structured problem-solving, and effective collaboration. My goal is to continue growing as a software developer while contributing to meaningful and reliable software projects.",
      "I'm currently open to software development opportunities and freelance projects.",
    ],
    th: [
      "ผมชื่อจีรศักดิ์ เอกจันทึก หรือเจมส์ ศึกษาด้านเทคโนโลยีสารสนเทศที่มหาวิทยาลัยราชภัฏบุรีรัมย์ มีความสนใจด้านการพัฒนาซอฟต์แวร์และเทคโนโลยี โดยเฉพาะ Full-stack Development, Software Architecture และ Artificial Intelligence",
      "ผมมีประสบการณ์พัฒนาเว็บแอปพลิเคชันทั้ง Frontend และ Backend ตั้งแต่การออกแบบ User Interface การวางโครงสร้างระบบ การจัดการฐานข้อมูล การพัฒนา REST API ไปจนถึงการทดสอบและการทำงานร่วมกับทีมผ่าน Git",
      "นอกจากการพัฒนาเว็บไซต์ ผมยังสนใจการนำ AI มาประยุกต์ใช้กับซอฟต์แวร์ การพัฒนาเครื่องมือเพิ่มประสิทธิภาพ และการสร้างผลิตภัณฑ์ดิจิทัลที่ช่วยแก้ปัญหาในชีวิตประจำวัน",
      "ผมให้ความสำคัญกับการเรียนรู้เทคโนโลยีใหม่ การเขียนโค้ดที่มีโครงสร้างชัดเจน การแก้ปัญหาอย่างเป็นระบบ และการพัฒนาตัวเองให้สามารถทำงานได้อย่างมีประสิทธิภาพทั้งแบบอิสระและร่วมกับทีม",
      "ปัจจุบันกำลังมองหาโอกาสร่วมงานด้าน Software Development และ Full-stack Development รวมถึงรับงาน Freelance ด้านการพัฒนาเว็บไซต์และซอฟต์แวร์",
    ],
  } satisfies Localized<string[]>,
  interests: [
    "Full-stack Web Development",
    "Software Architecture",
    "AI Integration",
    "API Development",
    "Database Design",
    "UI/UX Design",
  ],
  email: "girasnext@gmail.com",
  /** Path under /public, e.g. "resume.pdf". The Resume button only renders when this is set. */
  resumeFile: undefined as string | undefined,
};

export const socialLinks: SocialLink[] = [
  { id: "email", label: "Email", href: `mailto:${profile.email}`, primary: true, display: profile.email },
  { id: "github", label: "GitHub", href: "https://github.com/Girasak77", primary: true, display: "github.com/Girasak77" },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jeerasak-a-72b371452/",
    primary: true,
    display: "linkedin.com/in/jeerasak-a",
  },
  {
    id: "fastwork",
    label: "Fastwork",
    href: "https://fastwork.com/user/5jcxda",
    primary: true,
    display: "fastwork.com/user/5jcxda",
  },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/_girasak77", primary: false },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/james.boll.7505", primary: false },
];
