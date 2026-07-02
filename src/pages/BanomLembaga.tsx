import { PageHero } from "@/components/layout/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn } from "@/components/ui/fade-in";
import { banomList } from "@/data/banom";
import { banomIcons } from "@/components/shared/BanomIcon";

export function BanomLembaga() {
  return (
    <div>
      <PageHero
        title="Banom & Lembaga"
        description="Badan Otonom dan lembaga di bawah naungan Ranting Nahdlatul Ulama Desa Ciburuy berperan aktif dalam berbagai bidang keagamaan, sosial, pendidikan, dan kepemudaan sesuai segmen dan tugasnya masing-masing."
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <FadeIn>
            <p className="mb-10 text-center text-sm leading-relaxed text-gray-700 sm:text-base">
              Sebagai organisasi induk, Nahdlatul Ulama memiliki sejumlah badan otonom dan
              lembaga yang berkhidmat sesuai dengan segmentasi usia, gender, dan bidang
              keahliannya. Di tingkat Ranting Desa Ciburuy, seluruh banom dan lembaga ini
              bersinergi mendukung program keagamaan, sosial, pendidikan, dan kemasyarakatan.
            </p>
          </FadeIn>

          <div className="space-y-6">
            {banomList.map((b, i) => {
              const Icon = banomIcons[b.slug];
              return (
                <FadeIn key={b.slug} delay={i * 60}>
                  <Card>
                    <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-start">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-nu-green text-white">
                        <Icon className="h-8 w-8" />
                      </div>
                      <div>
                        <h2 className="mb-2 text-lg font-bold text-gray-900">{b.name}</h2>
                        <p className="text-sm leading-relaxed text-gray-700">{b.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                </FadeIn>
              );
            })}
          </div>

          <FadeIn>
            <p className="mt-10 text-center text-sm leading-relaxed text-gray-700 sm:text-base">
              Melalui sinergi seluruh badan otonom dan lembaga ini, Ranting Nahdlatul Ulama Desa
              Ciburuy berkomitmen untuk terus menghadirkan manfaat bagi seluruh lapisan
              masyarakat, memperkuat jam'iyah, serta melestarikan ajaran Islam Ahlussunnah wal
              Jama'ah An-Nahdliyah di tengah kehidupan bermasyarakat.
            </p>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
