import * as React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { ImagePlaceholder } from "@/components/ui/placeholder";
import { FadeIn } from "@/components/ui/fade-in";
import { galleryCategories, galleryList } from "@/data/gallery";
import { cn } from "@/lib/utils";

export function Galeri() {
  const [category, setCategory] = React.useState<(typeof galleryCategories)[number]>("Semua");

  const filtered =
    category === "Semua" ? galleryList : galleryList.filter((g) => g.category === category);

  return (
    <div>
      <PageHero
        title="Galeri Kegiatan"
        description="Halaman Galeri berisi dokumentasi foto dan video berbagai kegiatan Ranting Nahdlatul Ulama Desa Ciburuy sebagai bentuk arsip digital organisasi. Dokumentasi ini mencakup kegiatan keagamaan, sosial, pendidikan, musyawarah, serta aktivitas badan otonom dan lembaga yang berada di bawah naungan Ranting NU."
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {galleryCategories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  category === c
                    ? "bg-nu-green text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-nu-green/10"
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {filtered.map((g, i) => {
              const heightClass =
                g.height === "tall" ? "h-80" : g.height === "medium" ? "h-60" : "h-44";
              return (
                <FadeIn key={g.id} delay={i * 50} className="mb-5 break-inside-avoid">
                  <div className={`group relative overflow-hidden rounded-xl ${heightClass}`}>
                    <ImagePlaceholder className="h-full w-full transition-transform duration-300 group-hover:scale-105" />
                    <div className="absolute inset-0 flex flex-col justify-end bg-black/0 p-4 opacity-0 transition-all duration-300 group-hover:bg-black/50 group-hover:opacity-100">
                      <span className="text-sm font-bold text-white">{g.title}</span>
                      <span className="text-xs text-white/80">{g.category}</span>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
