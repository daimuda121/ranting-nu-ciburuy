import { PageHero } from "@/components/layout/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn } from "@/components/ui/fade-in";
import { QrCode, Landmark, Info } from "lucide-react";

const laporan = [
  { bulan: "Mei 2026", masuk: "Rp 3.250.000", keluar: "Rp 2.800.000" },
  { bulan: "April 2026", masuk: "Rp 2.900.000", keluar: "Rp 2.650.000" },
  { bulan: "Maret 2026", masuk: "Rp 3.600.000", keluar: "Rp 3.100.000" },
];

export function Donasi() {
  return (
    <div>
      <PageHero
        title="Donasi"
        description="Halaman Donasi merupakan sarana bagi masyarakat yang ingin berpartisipasi dalam mendukung kegiatan Ranting Nahdlatul Ulama Desa Ciburuy. Donasi yang diberikan akan digunakan untuk mendukung program keagamaan, pendidikan, sosial, kemanusiaan, serta berbagai kegiatan organisasi yang bermanfaat bagi masyarakat."
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <FadeIn>
              <Card className="flex h-full flex-col items-center p-8 text-center">
                <div className="mb-4 flex h-44 w-44 items-center justify-center rounded-xl bg-gray-100 text-gray-400">
                  <QrCode className="h-16 w-16" />
                </div>
                <h3 className="font-bold text-gray-900">Scan QRIS</h3>
                <p className="mt-1 text-sm text-gray-600">
                  Gunakan aplikasi e-wallet atau m-banking untuk memindai kode QRIS di atas.
                </p>
              </Card>
            </FadeIn>

            <FadeIn delay={100}>
              <Card className="flex h-full flex-col p-8">
                <div className="mb-4 flex items-center gap-3">
                  <Landmark className="h-8 w-8 text-nu-green" />
                  <h3 className="font-bold text-gray-900">Transfer Bank</h3>
                </div>
                <dl className="space-y-3 text-sm text-gray-700">
                  <div>
                    <dt className="font-semibold text-gray-900">Bank</dt>
                    <dd>Bank Placeholder Indonesia</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-gray-900">Nomor Rekening</dt>
                    <dd>1234-5678-9000 (placeholder)</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-gray-900">Atas Nama</dt>
                    <dd>Ranting NU Desa Ciburuy</dd>
                  </div>
                </dl>
              </Card>
            </FadeIn>
          </div>

          <FadeIn delay={150}>
            <div className="mt-8 flex items-start gap-3 rounded-lg bg-nu-green/5 p-4 text-sm text-gray-700">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-nu-green" />
              <p>
                Sebagai bentuk transparansi dan akuntabilitas, laporan penerimaan dan penggunaan
                dana dapat dipublikasikan secara berkala sesuai kebijakan.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <h2 className="mb-5 mt-12 text-lg font-bold text-gray-900">Laporan Donasi</h2>
            <Card className="overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-left text-xs font-bold uppercase text-gray-500">
                    <th className="px-5 py-3">Periode</th>
                    <th className="px-5 py-3">Dana Masuk</th>
                    <th className="px-5 py-3">Dana Digunakan</th>
                  </tr>
                </thead>
                <tbody>
                  {laporan.map((l) => (
                    <tr key={l.bulan} className="border-t border-gray-100">
                      <td className="px-5 py-4 font-medium text-gray-800">{l.bulan}</td>
                      <td className="px-5 py-4 text-gray-600">{l.masuk}</td>
                      <td className="px-5 py-4 text-gray-600">{l.keluar}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <CardContent className="border-t border-gray-100 text-xs text-gray-500">
                *Data laporan bersifat contoh (placeholder) dan akan diperbarui secara berkala.
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
