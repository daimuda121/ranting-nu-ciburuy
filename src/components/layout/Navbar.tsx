import * as React from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu } from "lucide-react";
import { Logo } from "./Logo";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const profilLinks = [
  { label: "Sejarah", to: "/profil", hash: "sejarah" },
  { label: "Visi & Misi", to: "/profil", hash: "visi-misi" },
  { label: "Kepengurusan", to: "/profil", hash: "kepengurusan" },
  { label: "Program Kerja", to: "/profil", hash: "program-kerja" },
  { label: "Sekretariat", to: "/profil", hash: "sekretariat" },
];

const mainLinks = [
  { label: "Beranda", to: "/" },
  { label: "Banom & Lembaga", to: "/banom-lembaga" },
  { label: "Berita", to: "/berita" },
  { label: "Agenda", to: "/agenda" },
  { label: "Galeri", to: "/galeri" },
  { label: "Dokumen", to: "/dokumen" },
  { label: "Donasi", to: "/donasi" },
  { label: "Kontak", to: "/kontak" },
];

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [profilOpen, setProfilOpen] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-t-4 border-nu-green bg-white transition-shadow",
        scrolled ? "shadow-md" : "shadow-none"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <Link
            to="/"
            className={cn(
              "rounded-md px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-nu-green/10 hover:text-nu-green",
              pathname === "/" && "text-nu-green"
            )}
          >
            Beranda
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setProfilOpen(true)}
            onMouseLeave={() => setProfilOpen(false)}
          >
            <button
              className={cn(
                "flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-nu-green/10 hover:text-nu-green",
                pathname === "/profil" && "text-nu-green"
              )}
            >
              Profil <ChevronDown className="h-4 w-4" />
            </button>
            {profilOpen && (
              <div className="absolute left-0 top-full w-56 rounded-lg border border-gray-100 bg-white py-2 shadow-xl">
                {profilLinks.map((l) => (
                  <Link
                    key={l.label}
                    to={l.to}
                    hash={l.hash}
                    className="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-nu-green/10 hover:text-nu-green"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {mainLinks.slice(1).map((l) => (
            <Link
              key={l.label}
              to={l.to}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-nu-green/10 hover:text-nu-green",
                pathname === l.to && "text-nu-green"
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <button className="rounded-md p-2 text-nu-green lg:hidden" aria-label="Buka menu">
              <Menu className="h-7 w-7" />
            </button>
          </SheetTrigger>
          <SheetContent>
            <div className="mb-6 mt-2">
              <Logo />
            </div>
            <nav className="flex flex-col gap-1">
              <SheetClose asChild>
                <Link to="/" className="rounded-md px-3 py-3 text-sm font-semibold text-gray-700 hover:bg-nu-green/10 hover:text-nu-green">
                  Beranda
                </Link>
              </SheetClose>
              <div className="px-3 py-2 text-xs font-bold uppercase tracking-wide text-gray-400">
                Profil
              </div>
              {profilLinks.map((l) => (
                <SheetClose asChild key={l.label}>
                  <Link to={l.to} hash={l.hash} className="rounded-md px-6 py-2 text-sm font-medium text-gray-700 hover:bg-nu-green/10 hover:text-nu-green">
                    {l.label}
                  </Link>
                </SheetClose>
              ))}
              {mainLinks.slice(1).map((l) => (
                <SheetClose asChild key={l.label}>
                  <Link to={l.to} className="rounded-md px-3 py-3 text-sm font-semibold text-gray-700 hover:bg-nu-green/10 hover:text-nu-green">
                    {l.label}
                  </Link>
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
