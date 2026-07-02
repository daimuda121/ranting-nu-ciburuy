import { PageHero } from "@/components/layout/PageHero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";
import { FileText, Download, FolderOpen } from "lucide-react";
import { docCategories, docList } from "@/data/documents";

export function Dokumen() {
  return (
    <div>
      <PageHero
        title="Dokumen"
        description="Halaman Dokumen menyediakan berbagai dokumen resmi Ranting Nahdlatul Ulama Desa Ciburuy yang dapat diakses oleh pengurus maupun masyarakat sesuai kebutuhan. Dokumen disusun secara terstruktur sebagai bentuk transparansi, akuntabilitas, dan tertib administrasi organisasi."
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <FadeIn>
            <h2 className="mb-5 text-lg font-bold text-gray-900">Kategori Dokumen</h2>
            <div className="mb-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {docCategories.map((c) => (
                <Card key={c} className="flex flex-col items-center gap-2 p-5 text-center">
                  <FolderOpen className="h-7 w-7 text-nu-green" />
                  <span className="text-xs font-semibold text-gray-800">{c}</span>
                </Card>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <h2 className="mb-5 text-lg font-bold text-gray-900">Dokumen Terbaru</h2>
            <Card className="overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-left text-xs font-bold uppercase text-gray-500">
                    <th className="px-5 py-3">Nama Dokumen</th>
                    <th className="px-5 py-3">Ukuran</th>
                    <th className="px-5 py-3">Tanggal</th>
                    <th className="px-5 py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {docList.map((d) => (
                    <tr key={d.name} className="border-t border-gray-100">
                      <td className="flex items-center gap-3 px-5 py-4 font-medium text-gray-800">
                        <FileText className="h-5 w-5 shrink-0 text-red-500" />
                        <span>{d.name}</span>
                      </td>
                      <td className="px-5 py-4 text-gray-600">{d.size}</td>
                      <td className="px-5 py-4 text-gray-600">{d.date}</td>
                      <td className="px-5 py-4 text-right">
                        <Button size="sm" variant="outlineGreen">
                          <Download className="h-4 w-4" /> Unduh
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
