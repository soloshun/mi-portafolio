import type { Metadata } from "next";
import { Facts } from "@/components/Facts";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { album, card } from "@/content/seo";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: site.gallery.title },
  description: site.gallery.description,
  openGraph: { type: "website", ...card(site.gallery.title, site.gallery.description) },
};

export default function GalleryPage() {
  return (
    <main id="main" className="wrap page">
      <h1 lang="es">
        Galería<span className="point">.</span>
      </h1>
      <p className="gloss"><span lang="es">Andanzas</span> 🙃 <small>(Spanish for wanderings)</small>
        <br />
        These are mine.</p>
      <GalleryGrid />
      <Facts graph={album} />
    </main>
  );
}
