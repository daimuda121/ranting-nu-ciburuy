import * as React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/ui/fade-in";
import { CheckCircle2 } from "lucide-react";
import { mustasyar, syuriah, tanfidziyah } from "@/data/pengurus";
import { programKerja } from "@/data/programKerja";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const sections = [
  { id: "sejarah", label: "Sejarah" },
  { id: "visi-misi", label: "Visi & Misi" },
  { id: "kepengurusan", label: "Kepengurusan" },
  { id: "program-kerja", label: "Program Kerja" },
  { id: "sekretariat", label: "Sekretariat" },
];

const misiList = [
  "Menguatkan pemahaman dan pengamalan ajaran Islam Ahlussunnah wal Jama'ah An-Nahdliyah melalui kegiatan dakwah, pendidikan, dan pembinaan umat.",
  "Meningkatkan kualitas tata kelola organisasi yang profesional, transparan, akuntabel, dan berorientasi pada pelayanan masyarakat.",
  "Mempererat ukhuwah Islamiyah, ukhuwah wathaniyah, dan ukhuwah basyariyah sebagai fondasi kehidupan bermasyarakat yang rukun dan damai.",
  "Memberdayakan seluruh badan otonom dan lembaga Nahdlatul Ulama agar aktif berkontribusi dalam bidang keagamaan, pendidikan, sosial, ekonomi, dan kepemudaan.",
  "Mengembangkan program sosial kemasyarakatan sebagai bentuk kepedulian terhadap fakir miskin, anak yatim, kaum dhuafa, serta masyarakat yang membutuhkan.",
  "Melestarikan tradisi keagamaan Nahdlatul Ulama seperti pengajian, tahlil, istighotsah, maulid, lailatul ijtima', dan kegiatan keislaman lainnya sebagai bagian dari syiar Islam rahmatan lil 'alamin.",
  "Mendorong pemanfaatan teknologi informasi sebagai media dakwah, administrasi organisasi, dokumentasi kegiatan, dan pelayanan informasi kepada masyarakat.",
  "Menjalin sinergi dengan pemerintah desa, tokoh agama, tokoh masyarakat, lembaga pendidikan, dan seluruh elemen masyarakat dalam mewujudkan Desa Ciburuy yang maju, religius, dan berkeadaban.",
];

const pelayanan = [
  "Legalisasi dan administrasi surat-menyurat keorganisasian.",
  "Konsultasi keagamaan dan kemasyarakatan.",
  "Pendaftaran dan pendataan warga Nahdliyin.",
  "Fasilitasi kegiatan keagamaan dan sosial warga.",
  "Koordinasi kegiatan banom dan lembaga NU.",
  "Penyediaan informasi seputar program dan kegiatan Ranting.",
  "Penerimaan aspirasi dan masukan dari masyarakat.",
];

function useScrollSpy(ids: string[]) {
  const [active, setActive] = React.useState(ids[0]);
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

export function Profil() {
  const active = useScrollSpy(sections.map((s) => s.id));

  return (
    <div>
      <PageHero
        title="Profil Ranting NU Desa Ciburuy"
        description="Mengenal lebih dekat sejarah, visi misi, kepengurusan, program kerja, dan sekretariat Ranting Nahdlatul Ulama Desa Ciburuy."
      />

      <div className="sticky top-20 z-30 border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                active === s.id ? "bg-nu-green text-white" : "bg-gray-100 text-gray-600 hover:bg-nu-green/10"
              )}
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>

      {/* SEJARAH */}
      <section id="sejarah" className="scroll-mt-40 border-b border-gray-100 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <h2 className="mb-6 text-2xl font-extrabold text-gray-900">Sejarah</h2>
            <div className="space-y-4 text-sm leading-relaxed text-gray-700">
              <p>
                Ranting Nahdlatul Ulama Desa Ciburuy, Kecamatan Cigombong, Kabupaten Bogor
                merupakan kepengurusan resmi Nahdlatul Ulama di tingkat desa yang dibentuk
                sebagai wadah untuk mengoordinasikan kegiatan keagamaan, sosial, pendidikan, dan
                kemasyarakatan berdasarkan paham Islam Ahlussunnah wal Jama'ah An-Nahdliyah.
              </p>
              <p>
                Sebagai bentuk legalitas organisasi, kepengurusan Ranting NU Desa Ciburuy
                disahkan melalui Surat Keputusan Pengurus Cabang Nahdlatul Ulama (PCNU) Kabupaten
                Bogor Nomor: 090/PC/A.II/D-III/21 tentang Pengesahan Pengurus Ranting Nahdlatul
                Ulama Desa Ciburuy Kecamatan Cigombong Kabupaten Bogor Masa Khidmat 2021–2026,
                yang ditetapkan di Bogor pada 6 Maret 2021.
              </p>
              <p>
                Sejak berdirinya, Ranting NU Desa Ciburuy senantiasa berupaya menjalankan
                fungsinya sebagai penggerak dakwah Islam Ahlussunnah wal Jama'ah, pembina umat,
                serta mitra pemerintah desa dalam membangun masyarakat yang religius, rukun, dan
                sejahtera. Berbagai kegiatan keagamaan, sosial, dan pendidikan terus
                dilaksanakan secara berkesinambungan bersama seluruh warga Nahdliyin, badan
                otonom, dan lembaga di bawah naungan Nahdlatul Ulama.
              </p>
              <p>
                Ke depan, Ranting NU Desa Ciburuy berkomitmen untuk terus berbenah dan
                berkontribusi bagi kemaslahatan umat, bangsa, dan agama, sejalan dengan
                khittah Nahdlatul Ulama sebagai organisasi keagamaan dan kemasyarakatan yang
                menjunjung tinggi nilai-nilai moderasi, toleransi, dan persatuan.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* VISI MISI */}
      <section id="visi-misi" className="scroll-mt-40 border-b border-gray-100 bg-gray-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <h2 className="mb-6 text-2xl font-extrabold text-gray-900">Visi & Misi</h2>
            <Card className="mb-8 overflow-hidden py-0">
              <div className="bg-nu-green px-6 py-4">
                <h3 className="text-lg font-bold text-white">Visi</h3>
              </div>
              <CardContent className="p-6 text-sm leading-relaxed text-gray-700">
                Terwujudnya Ranting Nahdlatul Ulama Desa Ciburuy yang mandiri, profesional, dan
                berkhidmat dalam menjaga ajaran Islam Ahlussunnah wal Jama'ah An-Nahdliyah, serta
                menjadi perekat persatuan umat dan mitra strategis dalam membangun masyarakat
                Desa Ciburuy yang religius, harmonis, dan sejahtera.
              </CardContent>
            </Card>

            <h3 className="mb-4 text-lg font-bold text-gray-900">Misi</h3>
            <ol className="space-y-3">
              {misiList.map((m, i) => (
                <li key={i} className="flex gap-3 rounded-lg bg-white p-4 shadow-sm">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-nu-green" />
                  <span className="text-sm leading-relaxed text-gray-700">{m}</span>
                </li>
              ))}
            </ol>
          </FadeIn>
        </div>
      </section>

      {/* KEPENGURUSAN */}
      <section id="kepengurusan" className="scroll-mt-40 border-b border-gray-100 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <FadeIn className="mb-8 text-center">
            <h2 className="text-2xl font-extrabold text-gray-900">Kepengurusan</h2>
            <p className="mt-2 text-sm font-semibold text-nu-gold">Masa Khidmat 2021–2026</p>
            <Badge variant="outline" className="mt-3">
              SK PCNU Kab. Bogor No. 090/PC/A.II/D-III/21 | 6 Maret 2021
            </Badge>
          </FadeIn>

          <FadeIn>
            <h3 className="mb-4 text-lg font-bold text-gray-900">Mustasyar</h3>
            <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {mustasyar.map((name) => (
                <Card key={name} className="p-4 text-center text-sm font-semibold text-gray-800">
                  {name}
                </Card>
              ))}
            </div>
          </FadeIn>

          <FadeIn>
            <h3 className="mb-4 text-lg font-bold text-gray-900">Syuriah</h3>
            <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {syuriah.map((p) => (
                <Card key={p.jabatan} className="p-4 text-center">
                  <div className="text-sm font-semibold text-gray-800">{p.nama}</div>
                  <div className="mt-1 text-xs text-nu-green">{p.jabatan}</div>
                </Card>
              ))}
            </div>
          </FadeIn>

          <FadeIn>
            <h3 className="mb-4 text-lg font-bold text-gray-900">Tanfidziyah</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {tanfidziyah.map((p) => (
                <Card key={`${p.jabatan}-${p.nama}`} className="flex flex-col items-center p-5 text-center">
                  <div className="mb-3 h-20 w-20 rounded-full bg-linear-to-br from-green-100 to-amber-50" />
                  <div className="text-sm font-bold text-gray-900">{p.nama}</div>
                  <div className="mt-1 text-xs font-semibold text-nu-green">{p.jabatan}</div>
                </Card>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* PROGRAM KERJA */}
      <section id="program-kerja" className="scroll-mt-40 border-b border-gray-100 bg-gray-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <h2 className="mb-8 text-center text-2xl font-extrabold text-gray-900">Program Kerja</h2>
            <Card className="p-2 sm:p-6">
              <Accordion type="single" collapsible defaultValue="Bidang Organisasi">
                {programKerja.map((p) => (
                  <AccordionItem key={p.bidang} value={p.bidang}>
                    <AccordionTrigger>{p.bidang}</AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-2 pl-1 text-sm leading-relaxed text-gray-700">
                        {p.items.map((item, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="mt-1 text-nu-gold">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Card>
          </FadeIn>
        </div>
      </section>

      {/* SEKRETARIAT */}
      <section id="sekretariat" className="scroll-mt-40 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <FadeIn>
            <h2 className="mb-8 text-2xl font-extrabold text-gray-900">Sekretariat</h2>
            <Card className="mb-8 overflow-hidden">
              <table className="w-full text-sm">
                <tbody>
                  {[
                    ["Nama Organisasi", "Ranting Nahdlatul Ulama Desa Ciburuy"],
                    ["Alamat", "Desa Ciburuy, Kecamatan Cigombong, Kabupaten Bogor, Jawa Barat"],
                    ["Hari & Jam", "Senin–Jumat 08.00–16.00 WIB | Sabtu–Minggu menyesuaikan agenda"],
                    ["WhatsApp", "0800-0000-0000 (placeholder)"],
                    ["Email", "ranting.ciburuy@nu.or.id (placeholder)"],
                  ].map(([k, v]) => (
                    <tr key={k} className="border-b border-gray-100 last:border-0">
                      <td className="w-1/3 bg-gray-50 px-5 py-4 font-semibold text-gray-900">{k}</td>
                      <td className="px-5 py-4 text-gray-700">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>

            <h3 className="mb-4 text-lg font-bold text-gray-900">Pelayanan</h3>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {pelayanan.map((p, i) => (
                <li key={i} className="flex gap-2 rounded-lg bg-white p-3 text-sm text-gray-700 shadow-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-nu-green" />
                  {p}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
