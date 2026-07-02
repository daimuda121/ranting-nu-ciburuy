export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  height: "short" | "medium" | "tall";
}

export const galleryCategories = [
  "Semua",
  "Keagamaan",
  "Sosial",
  "Pendidikan",
  "Musyawarah",
  "Banom & Lembaga",
] as const;

export const galleryList: GalleryItem[] = [
  { id: 1, title: "Pengajian Rutin Bulanan", category: "Keagamaan", height: "tall" },
  { id: 2, title: "Santunan Anak Yatim", category: "Sosial", height: "medium" },
  { id: 3, title: "Musyawarah Kerja Ranting", category: "Musyawarah", height: "short" },
  { id: 4, title: "Peringatan Harlah NU", category: "Keagamaan", height: "medium" },
  { id: 5, title: "Istighotsah Bersama", category: "Keagamaan", height: "tall" },
  { id: 6, title: "Pelatihan Guru TPQ", category: "Pendidikan", height: "short" },
  { id: 7, title: "Bakti Sosial Ansor Banser", category: "Banom & Lembaga", height: "medium" },
  { id: 8, title: "Pelantikan IPNU IPPNU", category: "Banom & Lembaga", height: "tall" },
  { id: 9, title: "Yasinan Rutin Warga", category: "Keagamaan", height: "short" },
];
