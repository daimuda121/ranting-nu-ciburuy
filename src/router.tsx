import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import { Layout } from "@/components/layout/Layout";
import { Beranda } from "@/pages/Beranda";
import { Profil } from "@/pages/Profil";
import { BanomLembaga } from "@/pages/BanomLembaga";
import { Berita } from "@/pages/Berita";
import { Agenda } from "@/pages/Agenda";
import { Galeri } from "@/pages/Galeri";
import { Dokumen } from "@/pages/Dokumen";
import { Donasi } from "@/pages/Donasi";
import { Kontak } from "@/pages/Kontak";

const rootRoute = createRootRoute({ component: Layout });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Beranda,
});

const profilRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profil",
  component: Profil,
});

const banomRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/banom-lembaga",
  component: BanomLembaga,
});

const beritaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/berita",
  component: Berita,
});

const agendaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/agenda",
  component: Agenda,
});

const galeriRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/galeri",
  component: Galeri,
});

const dokumenRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dokumen",
  component: Dokumen,
});

const donasiRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/donasi",
  component: Donasi,
});

const kontakRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/kontak",
  component: Kontak,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  profilRoute,
  banomRoute,
  beritaRoute,
  agendaRoute,
  galeriRoute,
  dokumenRoute,
  donasiRoute,
  kontakRoute,
]);

export const router = createRouter({
  routeTree,
  scrollRestoration: true,
  defaultHashScrollIntoView: { behavior: "smooth" },
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
