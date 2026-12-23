import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** The site used to have a page for each of these. Old links still land somewhere. */
  async redirects() {
    return [
      { source: "/work", destination: "/#work", permanent: false },
      { source: "/experience", destination: "/#work", permanent: false },
      { source: "/research", destination: "/#research", permanent: false },
      { source: "/writing", destination: "/#writing", permanent: false },
      { source: "/talks", destination: "/gallery", permanent: false },
    ];
  },
};

export default nextConfig;
