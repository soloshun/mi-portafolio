import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0d0c0a",
    theme_color: "#0d0c0a",
    icons: [
      { src: "/favicon-hero.png", sizes: "512x512", type: "image/png" },
      { src: "/hero-favicon.ico", sizes: "256x256", type: "image/x-icon" },
    ],
  };
}
