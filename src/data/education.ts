import type { Localized } from "../i18n/utils";

export interface Education {
  institution: Localized;
  program: Localized;
  /** Leave undefined until confirmed. GPA is intentionally not part of this type. */
  period?: string;
}

export const education: Education[] = [
  {
    institution: { en: "Buriram Rajabhat University", th: "มหาวิทยาลัยราชภัฏบุรีรัมย์" },
    program: { en: "Information Technology", th: "สาขาวิชาเทคโนโลยีสารสนเทศ" },
  },
];
