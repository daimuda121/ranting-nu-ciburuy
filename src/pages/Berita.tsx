import * as React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { NewsCard } from "@/components/shared/NewsCard";
import { FadeIn } from "@/components/ui/fade-in";
import { Button } from "@/components/ui/button";
import { newsCategories, newsList } from "@/data/news";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 6;

export function Berita() {
  const [category, setCategory] = React.useState<(typeof newsCategories)[number]>("Semua");
  const [page, setPage] = React.useState(1);

  const filtered = React.useMemo(
    () => (category === "Semua" ? newsList : newsList.filter((n) => n.category === category)),
    [category]
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  React.useEffect(() => setPage(1), [category]);

  return (
    <div>
      <PageHero
        title="Berita"
        description="Halaman Berita menyajikan informasi terkini mengenai kegiatan, program, dan pengumuman resmi Ranting Nahdlatul Ulama Desa Ciburuy."
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {newsCategories.map((c) => (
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

          {pageItems.length === 0 ? (
            <p className="py-16 text-center text-gray-500">Belum ada berita pada kategori ini.</p>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pageItems.map((item, i) => (
                <FadeIn key={item.slug} delay={i * 50}>
                  <NewsCard item={item} />
                </FadeIn>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Button
                  key={p}
                  size="sm"
                  variant={p === page ? "default" : "outlineGreen"}
                  onClick={() => setPage(p)}
                >
                  {p}
                </Button>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
