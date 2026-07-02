export interface NewsItem {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
}

export const newsCategories = [
  "Semua",
  "Kegiatan Keagamaan",
  "Kegiatan Sosial",
  "Musyawarah & Rapat",
  "Hari Besar Islam",
  "Hari Lahir Nahdlatul Ulama",
  "Pengumuman",
] as const;

export const newsList: NewsItem[] = [
  {
    slug: "pengajian-rutin-bulanan",
    title: "Pengajian Rutin Bulanan Warga Nahdliyin Desa Ciburuy",
    category: "Kegiatan Keagamaan",
    date: "28 Juni 2026",
    excerpt:
      "Ranting NU Desa Ciburuy kembali menyelenggarakan pengajian rutin bulanan yang diikuti oleh warga Nahdliyin dari berbagai kedusunan sebagai sarana penguatan ukhuwah dan pembinaan keagamaan.",
  },
  {
    slug: "santunan-anak-yatim-tahun-baru-islam",
    title: "Santunan Anak Yatim dalam Rangka Tahun Baru Islam",
    category: "Kegiatan Sosial",
    date: "20 Juni 2026",
    excerpt:
      "Dalam rangka menyambut Tahun Baru Islam, Ranting NU Desa Ciburuy menggelar kegiatan santunan anak yatim sebagai wujud kepedulian sosial terhadap sesama.",
  },
  {
    slug: "musyawarah-kerja-ranting",
    title: "Musyawarah Kerja Ranting NU Desa Ciburuy",
    category: "Musyawarah & Rapat",
    date: "12 Juni 2026",
    excerpt:
      "Pengurus Ranting NU Desa Ciburuy menyelenggarakan musyawarah kerja untuk menyusun dan mengevaluasi program kerja organisasi masa khidmat 2021-2026.",
  },
  {
    slug: "peringatan-harlah-nu",
    title: "Peringatan Hari Lahir Nahdlatul Ulama",
    category: "Hari Lahir Nahdlatul Ulama",
    date: "31 Januari 2026",
    excerpt:
      "Ranting NU Desa Ciburuy turut memperingati Hari Lahir Nahdlatul Ulama dengan menggelar rangkaian acara keagamaan dan silaturahmi bersama warga Nahdliyin.",
  },
  {
    slug: "istighotsah-bersama-masyarakat",
    title: "Kegiatan Istighotsah Bersama Masyarakat",
    category: "Kegiatan Keagamaan",
    date: "5 Juni 2026",
    excerpt:
      "Istighotsah bersama digelar sebagai wujud ikhtiar batin warga Desa Ciburuy dalam memohon keberkahan, keselamatan, dan kesejahteraan bagi masyarakat.",
  },
  {
    slug: "pelantikan-pengurus-ipnu-ippnu",
    title: "Pelantikan Pengurus IPNU-IPPNU Ranting Ciburuy",
    category: "Pengumuman",
    date: "1 Juni 2026",
    excerpt:
      "Pelantikan pengurus IPNU dan IPPNU Ranting Ciburuy dilaksanakan sebagai bentuk regenerasi kepemimpinan pelajar Nahdlatul Ulama di tingkat desa.",
  },
  {
    slug: "peringatan-maulid-nabi",
    title: "Peringatan Maulid Nabi Muhammad SAW",
    category: "Hari Besar Islam",
    date: "20 Mei 2026",
    excerpt:
      "Peringatan Maulid Nabi Muhammad SAW dilaksanakan dengan khidmat, diisi dengan pembacaan shalawat, tausiyah agama, dan santunan kepada anak yatim.",
  },
  {
    slug: "rapat-koordinasi-banom",
    title: "Rapat Koordinasi Banom dan Lembaga NU",
    category: "Musyawarah & Rapat",
    date: "15 Mei 2026",
    excerpt:
      "Rapat koordinasi digelar untuk menyelaraskan program kerja antar badan otonom dan lembaga di bawah naungan Ranting NU Desa Ciburuy.",
  },
  {
    slug: "bakti-sosial-ansor-banser",
    title: "Bakti Sosial GP Ansor dan Banser Ciburuy",
    category: "Kegiatan Sosial",
    date: "3 Mei 2026",
    excerpt:
      "GP Ansor dan Banser Ranting Ciburuy menggelar bakti sosial berupa kerja bakti lingkungan dan pembagian sembako kepada warga kurang mampu.",
  },
  {
    slug: "yasinan-rutin-mingguan",
    title: "Yasinan Rutin Mingguan di Musala Warga",
    category: "Kegiatan Keagamaan",
    date: "25 April 2026",
    excerpt:
      "Kegiatan yasinan rutin mingguan terus berjalan sebagai tradisi keagamaan yang mempererat silaturahmi antar warga Nahdliyin Desa Ciburuy.",
  },
  {
    slug: "pengumuman-jadwal-khataman",
    title: "Pengumuman Jadwal Khataman Al-Qur'an",
    category: "Pengumuman",
    date: "18 April 2026",
    excerpt:
      "Pengurus Ranting NU Desa Ciburuy mengumumkan jadwal pelaksanaan khataman Al-Qur'an yang akan dilaksanakan secara bergilir di setiap kedusunan.",
  },
  {
    slug: "peringatan-nuzulul-quran",
    title: "Peringatan Nuzulul Qur'an di Bulan Ramadhan",
    category: "Hari Besar Islam",
    date: "10 Maret 2026",
    excerpt:
      "Peringatan Nuzulul Qur'an diisi dengan tadarus bersama, tausiyah, dan doa bersama warga Nahdliyin Desa Ciburuy menyambut malam-malam mulia Ramadhan.",
  },
];
