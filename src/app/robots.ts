import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** Everyone may read everything, search engines and AI assistants alike. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` };
}
