export type ResultClass = "10th" | "12th";

export interface ResultRecord {
  classLevel: ResultClass;
  yearTag: string;
  year: string;
  yearNum: number;
  title: string;
  image: string;
}

export const RESULT_CLASSES: { key: ResultClass; label: string; shortLabel: string }[] = [
  { key: "10th", label: "10th Board", shortLabel: "10th Board" },
  { key: "12th", label: "12th Board", shortLabel: "12th Board" },
];

export const RESULTS: ResultRecord[] = [
  {
    classLevel: "12th",
    yearTag: "12th_2024",
    year: "2024-2025",
    yearNum: 2024,
    title: "12th Result 2024-25",
    image:
      "/images/notices/31086068_d_result_2024-25.webp",
  },
  {
    classLevel: "10th",
    yearTag: "10th_2024",
    year: "2024-2025",
    yearNum: 2024,
    title: "10th board result 2024-25",
    image:
      "/images/notices/31946246_d_result_2024-25.webp",
  },
  {
    classLevel: "12th",
    yearTag: "12th_2023",
    year: "2023-2024",
    yearNum: 2023,
    title: "12th result 2023-24",
    image:
      "/images/notices/84931099_th_result_23-24.webp",
  },
  {
    classLevel: "10th",
    yearTag: "10th_2023",
    year: "2023-2024",
    yearNum: 2023,
    title: "10th result 2023-24",
    image:
      "/images/notices/63112149_th_result-23-24.webp",
  },
  {
    classLevel: "12th",
    yearTag: "12th_2022",
    year: "2022-2023",
    yearNum: 2022,
    title: "Blockbuster Results",
    image:
      "/images/gallery/22235460_-20220614-WA0006.webp",
  },
  {
    classLevel: "10th",
    yearTag: "10th_2023",
    year: "2023-2024",
    yearNum: 2023,
    title: "SOF Olympiad Gold Medal Winners 2023",
    image:
      "/images/gallery/52707617_-19_07-56-16-564.webp",
  },
];
