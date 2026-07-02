import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { NuStarIcon } from "./Logo";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "./SocialIcons";

const quickLinks = [
  { label: "Beranda", to: "/" },
  { label: "Profil", to: "/profil" },
  { label: "Banom & Lembaga", to: "/banom-lembaga" },
  { label: "Berita", to: "/berita" },
  { label: "Agenda", to: "/agenda" },
  { label: "Galeri", to: "/galeri" },
  { label: "Dokumen", to: "/dokumen" },
  { label: "Donasi", to: "/donasi" },
  { label: "Kontak", to: "/kontak" },
];

export function Footer() {
  return (
    <footer className="bg-nu-green text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <NuStarIcon className="h-11 w-11 text-white" />
            <div className="leading-tight">
              <div className="text-sm font-extrabold tracking-wide">RANTING NU</div>
              <div className="text-xs font-semibold tracking-wide text-white/85">DESA CIBURUY</div>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/85">
            Berkhidmat untuk Umat, Menguatkan Jam'iyah, Menebarkan Islam Ahlussunnah wal Jama'ah
            An-Nahdliyah.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Tautan Cepat</h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-white/85">
            {quickLinks.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Sekretariat</h3>
          <p className="text-sm leading-relaxed text-white/85">
            Desa Ciburuy, Kecamatan Cigombong,
            <br />
            Kabupaten Bogor, Jawa Barat
          </p>
          <div className="mt-4 flex items-center gap-3">
            <a href="#" aria-label="Facebook" className="rounded-full bg-white/15 p-2 hover:bg-white/25">
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Instagram" className="rounded-full bg-white/15 p-2 hover:bg-white/25">
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a href="#" aria-label="YouTube" className="rounded-full bg-white/15 p-2 hover:bg-white/25">
              <YoutubeIcon className="h-4 w-4" />
            </a>
            <a href="#" aria-label="WhatsApp" className="rounded-full bg-white/15 p-2 hover:bg-white/25">
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/20 py-5 text-center text-xs text-white/75">
        © 2025 Ranting NU Desa Ciburuy | Kecamatan Cigombong, Kabupaten Bogor | Powered by ARS
        Business
      </div>
    </footer>
  );
}
