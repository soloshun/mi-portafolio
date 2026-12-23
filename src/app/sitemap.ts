import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { journey } from "@/content/gallery";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: site.url, lastModified, images: [`${site.url}/img/speaking.jpeg`] },
    {
      url: `${site.url}/gallery`,
      lastModified,
      images: journey.flatMap((y) => y.photos.map((p) => site.url + p.src)),
    },
  ];
}
