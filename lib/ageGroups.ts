export type AgeGroupId = "3-6" | "7-10" | "11-14";

export type AgeGroup = {
  id: AgeGroupId;
  range: string;
  title: string;
  hint: string;
  color: string;
  icon: "flower" | "drum" | "crown";
};

export const AGE_GROUPS: AgeGroup[] = [
  {
    id: "3-6",
    range: "3–6 yosh",
    title: "Kichkintoylar",
    hint: "Boychechak, Chitti gul",
    color: "var(--pomegranate)",
    icon: "flower",
  },
  {
    id: "7-10",
    range: "7–10 yosh",
    title: "Boshlang‘ich sinf",
    hint: "Lazgi, Andijon polkasi",
    color: "var(--turquoise)",
    icon: "drum",
  },
  {
    id: "11-14",
    range: "11–14 yosh",
    title: "O‘smirlar",
    hint: "Shashmaqom olami",
    color: "var(--rishton)",
    icon: "crown",
  },
];
