export interface DocItem {
  name: string;
  category: string;
  size: string;
  date: string;
}

export const docCategories = [
  "SK Kepengurusan",
  "Program Kerja",
  "Proposal",
  "LPJ",
  "Surat Edaran",
  "Formulir",
];

export const docList: DocItem[] = [
  {
    name: "SK Pengurus Ranting NU 2021-2026.pdf",
    category: "SK Kepengurusan",
    size: "1.2 MB",
    date: "6 Maret 2021",
  },
  {
    name: "Program Kerja 2024.pdf",
    category: "Program Kerja",
    size: "850 KB",
    date: "10 Januari 2024",
  },
  {
    name: "LPJ Tahunan 2023.pdf",
    category: "LPJ",
    size: "2.1 MB",
    date: "28 Desember 2023",
  },
];
