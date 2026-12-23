import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Galería",
  description: "Solomon Eshun's journey in photos, year by year.",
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
    </main>
  );
}
