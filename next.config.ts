import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/hakkimizda", destination: "/about", permanent: true },
      { source: "/iletisim", destination: "/contact", permanent: true },
      { source: "/fiyatlar", destination: "/", permanent: true },
      { source: "/blog/:path*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
