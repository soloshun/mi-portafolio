import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /** AVIF is smaller than WebP. Browsers without it still get WebP. */
    formats: ["image/avif", "image/webp"],
    imageSizes: [128, 256, 384, 512],
    /** Keep resized photos for a month. To change a photo, give the new file a new name. */
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  /** The site used to have a page for each of these. Old links still land somewhere. */
  async redirects() {
    return [
      { source: "/work", destination: "/#work", permanent: true },
      { source: "/experience", destination: "/#work", permanent: true },
      { source: "/research", destination: "/#research", permanent: true },
      { source: "/writing", destination: "/#writing", permanent: true },
      { source: "/talks", destination: "/gallery", permanent: true },
    ];
  },
};

export default nextConfig;
