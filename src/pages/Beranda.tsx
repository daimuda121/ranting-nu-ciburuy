import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ImagePlaceholder } from "@/components/ui/placeholder";
import { FadeIn } from "@/components/ui/fade-in";
import { NewsCard } from "@/components/shared/NewsCard";
import { banomIcons } from "@/components/shared/BanomIcon";
import { newsList } from "@/data/news";
import { agendaList } from "@/data/agenda";
import { banomList } from "@/data/banom";
import { galleryList } from "@/data/gallery";
import {
  Landmark,
  FileText,
  HandCoins,
  Phone,
  Images,
} from "lucide-react";

const quickLinks = [
  { label: "Banom & Lembaga", to: "/banom-lembaga", icon: Landmark },
  { label: "Galeri Kegiatan", to: "/galeri", icon: Images },
  { label: "Dokumen Publik", to: "/dokumen", icon: FileText },
  { label: "Donasi Online", to: "/donasi", icon: HandCoins },
  { label: "Kontak Sekretariat", to: "/kontak", icon: Phone },
];

export function Beranda() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-linear-to-br from-green-900 to-green-700 px-4 py-24 text-center text-white sm:px-6 lg:px-8">
        <div className="pattern-islamic-overlay absolute inset-0" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative mx-auto max-w-4xl">
          <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
            Ranting NU Desa Ciburuy
            <br />
            <span className="text-nu-gold">Kecamatan Cigombong</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base font-medium italic text-white/95 sm:text-lg">
            "Berkhidmat untuk Umat, Menguatkan Jam'iyah, Menebarkan Islam Ahlussunnah wal
            Jama'ah An-Nahdliyah."
          </p>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Selamat datang di website resmi Ranting Nahdlatul Ulama Desa Ciburuy, Kecamatan
            Cigombong. Website ini menjadi pusat informasi mengenai kepengurusan, kegiatan
            keagamaan, pelayanan organisasi, serta dokumentasi aktivitas Nahdlatul Ulama di
            tingkat desa.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button variant="gold" size="lg" asChild>
              <Link to="/profil">Tentang Kami</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/berita">Berita Terbaru</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* SAMBUTAN KETUA */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <h2 className="mb-10 text-center text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Sambutan Ketua Ranting NU Desa Ciburuy
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr_320px]">
            <FadeIn className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <div className="h-40 w-40 overflow-hidden rounded-full bg-linear-to-br from-green-100 to-amber-50 ring-4 ring-nu-green/10" />
              <div className="mt-4 font-bold text-gray-900">Deden Ardiansyah, M.Kom.</div>
              <div className="text-sm text-gray-500">Ketua Ranting NU Desa Ciburuy</div>
              <a href="#" className="mt-3 flex items-center gap-1 text-sm font-semibold text-nu-green hover:underline">
                Baca Selengkapnya <ArrowRight className="h-4 w-4" />
              </a>
            </FadeIn>

            <FadeIn delay={100} className="space-y-4 text-sm leading-relaxed text-gray-700">
              <p>Assalamu'alaikum warahmatullahi wabarakatuh.</p>
              <p>
                Puji syukur ke hadirat Allah SWT atas segala nikmat dan karunia-Nya. Shalawat
                serta salam semoga senantiasa tercurah kepada Nabi Muhammad SAW.
              </p>
              <p>
                Selamat datang di website resmi Ranting Nahdlatul Ulama Desa Ciburuy, Kecamatan
                Cigombong. Kehadiran website ini merupakan salah satu ikhtiar kami dalam
                memanfaatkan teknologi sebagai media informasi, komunikasi, dan dokumentasi
                kegiatan organisasi.
              </p>
              <p>
                Kami berharap website ini dapat menjadi sarana yang mempererat hubungan antara
                pengurus, warga Nahdliyin, dan masyarakat, sekaligus menghadirkan informasi yang
                bermanfaat, transparan, dan mudah diakses.
              </p>
              <p>
                Semoga Allah SWT senantiasa memberikan keberkahan dan kemudahan dalam setiap
                langkah pengabdian kita kepada agama, bangsa, dan masyarakat.
              </p>
              <p>Wassalamu'alaikum warahmatullahi wabarakatuh.</p>
            </FadeIn>

            <FadeIn delay={200}>
              <Card className="p-5">
                <h3 className="mb-4 font-bold text-gray-900">Agenda Terdekat</h3>
                <div className="space-y-3">
                  {agendaList.map((a) => (
                    <div key={a.title} className="flex items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-nu-green text-white">
                        <span className="text-sm font-extrabold leading-none">{a.dateNum}</span>
                        <span className="text-[10px] font-medium leading-none">{a.month}</span>
                      </div>
                      <div className="text-sm font-semibold text-gray-800">{a.title}</div>
                    </div>
                  ))}
                </div>
                <Link
                  to="/agenda"
                  className="mt-4 flex items-center gap-1 text-sm font-semibold text-nu-green hover:underline"
                >
                  Lihat Semua Agenda <ArrowRight className="h-4 w-4" />
                </Link>
              </Card>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* TENTANG KAMI */}
      <section className="bg-gray-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <h2 className="mb-6 text-center text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Tentang Kami
            </h2>
            <p className="mx-auto mb-10 max-w-3xl text-center text-sm leading-relaxed text-gray-700 sm:text-base">
              Ranting Nahdlatul Ulama Desa Ciburuy merupakan kepengurusan tingkat desa yang
              berkhidmat dalam membina kehidupan keagamaan, sosial, pendidikan, dan
              kemasyarakatan berdasarkan ajaran Islam Ahlussunnah wal Jama'ah An-Nahdliyah.
              Bersama para ulama, tokoh masyarakat, dan seluruh warga Nahdliyin, kami berupaya
              menghadirkan manfaat melalui berbagai program dakwah, pendidikan, pelayanan umat,
              dan kegiatan sosial.
            </p>
          </FadeIn>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <FadeIn>
              <Card className="h-full overflow-hidden py-0">
                <div className="bg-nu-green px-6 py-4">
                  <h3 className="text-lg font-bold text-white">Visi</h3>
                </div>
                <CardContent className="p-6 text-sm leading-relaxed text-gray-700">
                  Menjadi organisasi yang kuat, mandiri, dan berkhidmat dalam menjaga ajaran
                  Ahlussunnah wal Jama'ah An-Nahdliyah serta membangun masyarakat Desa Ciburuy
                  yang religius, rukun, dan sejahtera.
                </CardContent>
              </Card>
            </FadeIn>
            <FadeIn delay={100}>
              <Card className="h-full overflow-hidden py-0">
                <div className="bg-nu-green px-6 py-4">
                  <h3 className="text-lg font-bold text-white">Misi</h3>
                </div>
                <CardContent className="p-6">
                  <ul className="space-y-2 text-sm leading-relaxed text-gray-700">
                    {[
                      "Menguatkan ukhuwah Islamiyah, Wathaniyah, dan Basyariyah.",
                      "Mengembangkan pendidikan dan dakwah Islam Ahlussunnah wal Jama'ah.",
                      "Meningkatkan pelayanan kepada masyarakat melalui kegiatan sosial dan keagamaan.",
                      "Memberdayakan banom dan lembaga NU agar aktif berkontribusi bagi masyarakat.",
                      "Mendorong tata kelola organisasi yang profesional, transparan, dan akuntabel.",
                    ].map((m) => (
                      <li key={m} className="flex gap-2">
                        <span className="mt-1 text-nu-gold">•</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* BERITA TERBARU */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="mb-10 flex items-center justify-between">
            <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">Berita Terbaru</h2>
            <Link to="/berita" className="hidden items-center gap-1 text-sm font-semibold text-nu-green hover:underline sm:flex">
              Lihat Semua <ArrowRight className="h-4 w-4" />
            </Link>
          </FadeIn>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {newsList.slice(0, 5).map((item, i) => (
              <FadeIn key={item.slug} delay={i * 60}>
                <NewsCard item={item} />
              </FadeIn>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild>
              <Link to="/berita">Lihat Semua Berita</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* BANOM & LEMBAGA */}
      <section className="bg-gray-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <h2 className="mb-10 text-center text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Banom & Lembaga
            </h2>
          </FadeIn>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {banomList.map((b, i) => {
              const Icon = banomIcons[b.slug];
              return (
                <FadeIn key={b.slug} delay={i * 50}>
                  <Card className="flex h-full flex-col items-center p-6 text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-nu-green text-white">
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="mb-1 font-bold text-gray-900">{b.name}</h3>
                    <p className="text-xs text-gray-600">{b.short}</p>
                  </Card>
                </FadeIn>
              );
            })}
          </div>
          <div className="mt-8 text-center">
            <Link to="/banom-lembaga" className="inline-flex items-center gap-1 text-sm font-semibold text-nu-green hover:underline">
              Lihat Selengkapnya <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* GALERI */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn className="mb-4 text-center">
            <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">Galeri Kegiatan</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-600">
              Dokumentasi kegiatan keagamaan, sosial, pendidikan, dan kemasyarakatan yang
              dilaksanakan oleh Ranting NU Desa Ciburuy.
            </p>
          </FadeIn>
          <div className="mt-10 columns-2 gap-4 sm:columns-3">
            {galleryList.map((g, i) => {
              const heightClass =
                g.height === "tall" ? "h-64" : g.height === "medium" ? "h-52" : "h-40";
              return (
                <FadeIn key={g.id} delay={i * 40} className="mb-4 break-inside-avoid">
                  <div className={`group relative overflow-hidden rounded-xl ${heightClass}`}>
                    <ImagePlaceholder className="h-full w-full" />
                    <div className="absolute inset-0 flex items-end bg-black/0 p-3 opacity-0 transition-all group-hover:bg-black/50 group-hover:opacity-100">
                      <span className="text-xs font-semibold text-white">{g.title}</span>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
          <div className="mt-4 text-center">
            <Button asChild>
              <Link to="/galeri">Lihat Galeri</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* DONASI */}
      <section className="bg-nu-green px-4 py-16 text-center text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <FadeIn>
            <h2 className="text-2xl font-extrabold sm:text-3xl">Dukung Kegiatan Kami</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
              Mari berpartisipasi dalam mendukung program dakwah, pendidikan, dan kegiatan sosial
              Ranting NU Desa Ciburuy melalui donasi yang amanah dan transparan.
            </p>
            <div className="mt-8 flex flex-col items-center gap-6">
              <Button variant="gold" size="lg" asChild>
                <Link to="/donasi">Donasi Sekarang</Link>
              </Button>
              <div className="flex h-40 w-40 items-center justify-center rounded-xl bg-white/95 text-xs font-semibold text-gray-500">
                QRIS
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* KONTAK */}
      <section className="bg-gray-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-2">
          <FadeIn>
            <Card className="h-full p-6">
              <h3 className="mb-4 text-lg font-bold text-gray-900">Sekretariat</h3>
              <dl className="space-y-3 text-sm text-gray-700">
                <div>
                  <dt className="font-semibold text-gray-900">Nama</dt>
                  <dd>Ranting Nahdlatul Ulama Desa Ciburuy</dd>
                </div>
                <div>
                  <dt className="font-semibold text-gray-900">Alamat</dt>
                  <dd>Desa Ciburuy, Kecamatan Cigombong, Kabupaten Bogor, Jawa Barat</dd>
                </div>
                <div>
                  <dt className="font-semibold text-gray-900">Jam Pelayanan</dt>
                  <dd>Senin–Jumat 08.00–16.00 WIB | Sabtu–Minggu menyesuaikan agenda</dd>
                </div>
                <div>
                  <dt className="font-semibold text-gray-900">WhatsApp</dt>
                  <dd>0800-0000-0000 (placeholder)</dd>
                </div>
                <div>
                  <dt className="font-semibold text-gray-900">Email</dt>
                  <dd>ranting.ciburuy@nu.or.id (placeholder)</dd>
                </div>
              </dl>
            </Card>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="flex h-full min-h-64 flex-col items-center justify-center gap-2 rounded-xl bg-gray-200 text-gray-500">
              <MapPin className="h-10 w-10" />
              <span className="text-sm font-semibold">Google Maps Embed (placeholder)</span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* QUICK LINKS */}
      <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
            {quickLinks.map((q, i) => (
              <FadeIn key={q.label} delay={i * 60}>
                <Link to={q.to}>
                  <Card className="flex h-full flex-col items-center gap-3 p-6 text-center">
                    <q.icon className="h-8 w-8 text-nu-green" />
                    <span className="text-sm font-bold text-gray-800">{q.label}</span>
                  </Card>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
