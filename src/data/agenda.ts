export interface AgendaItem {
  title: string;
  day: string;
  month: string;
  year: string;
  time: string;
  location: string;
  dateNum: number;
  monthIndex: number;
}

export const agendaList: AgendaItem[] = [
  {
    title: "Pengajian Ahad Pagi",
    day: "Ahad",
    month: "Juli",
    year: "2026",
    dateNum: 5,
    monthIndex: 6,
    time: "07.00 WIB - Selesai",
    location: "Masjid Jami' Desa Ciburuy",
  },
  {
    title: "Lailatul Ijtima'",
    day: "Kamis",
    month: "Juli",
    year: "2026",
    dateNum: 9,
    monthIndex: 6,
    time: "20.00 WIB - Selesai",
    location: "Musala Pengurus Ranting (bergilir)",
  },
  {
    title: "Yasinan Rutin",
    day: "Jumat",
    month: "Juli",
    year: "2026",
    dateNum: 10,
    monthIndex: 6,
    time: "19.30 WIB - Selesai",
    location: "Rumah Warga (bergilir per kedusunan)",
  },
  {
    title: "Rapat Pengurus Bulanan",
    day: "Minggu",
    month: "Juli",
    year: "2026",
    dateNum: 12,
    monthIndex: 6,
    time: "09.00 WIB - Selesai",
    location: "Sekretariat Ranting NU Desa Ciburuy",
  },
  {
    title: "Santunan Anak Yatim",
    day: "Rabu",
    month: "Juli",
    year: "2026",
    dateNum: 22,
    monthIndex: 6,
    time: "08.00 WIB - Selesai",
    location: "Aula Kantor Desa Ciburuy",
  },
];
