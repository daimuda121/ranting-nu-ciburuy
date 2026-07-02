import * as React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FadeIn } from "@/components/ui/fade-in";
import { MapPin, Clock, Mail, MessageCircle } from "lucide-react";

export function Kontak() {
  const [sent, setSent] = React.useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div>
      <PageHero
        title="Kontak"
        description="Halaman Kontak menyediakan informasi resmi Ranting Nahdlatul Ulama Desa Ciburuy sebagai sarana komunikasi antara pengurus, warga Nahdliyin, dan masyarakat."
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-2">
          <FadeIn className="space-y-6">
            <Card className="p-6">
              <h2 className="mb-4 text-lg font-bold text-gray-900">Informasi Kontak</h2>
              <div className="space-y-4 text-sm text-gray-700">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-nu-green" />
                  <span>Desa Ciburuy, Kecamatan Cigombong, Kabupaten Bogor, Jawa Barat</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-nu-green" />
                  <span>Senin–Jumat 08.00–16.00 WIB</span>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-nu-green" />
                  <span>ranting.ciburuy@nu.or.id (placeholder)</span>
                </div>
              </div>
              <a
                href="https://wa.me/6280000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block"
              >
                <Button>
                  <MessageCircle className="h-4 w-4" /> Hubungi via WhatsApp
                </Button>
              </a>
            </Card>

            <div className="flex h-64 flex-col items-center justify-center gap-2 rounded-xl bg-gray-200 text-gray-500">
              <MapPin className="h-10 w-10" />
              <span className="text-sm font-semibold">Google Maps Embed (placeholder)</span>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <Card className="p-6">
              <h2 className="mb-4 text-lg font-bold text-gray-900">Kirim Pesan</h2>
              {sent ? (
                <div className="rounded-lg bg-nu-green/10 p-6 text-center text-sm font-semibold text-nu-green">
                  Terima kasih, pesan Anda telah terkirim. Pengurus akan segera menindaklanjuti.
                </div>
              ) : (
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div>
                    <label className="mb-1 block text-sm font-semibold text-gray-700">Nama</label>
                    <Input required placeholder="Nama lengkap Anda" />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-semibold text-gray-700">Email</label>
                    <Input required type="email" placeholder="nama@email.com" />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-semibold text-gray-700">Pesan</label>
                    <Textarea required placeholder="Tulis pesan Anda di sini..." />
                  </div>
                  <Button type="submit" className="w-full">
                    Kirim
                  </Button>
                </form>
              )}
            </Card>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
