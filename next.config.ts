import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    domains: ["juantap.info"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "juantap.info",
        pathname: "/avatars/**",
      },
      {
        protocol: "https",
        hostname: "juantap.info",
        pathname: "/defaults/**",
      },
      // Allow local API images during development
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
        pathname: "/avatars/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
        pathname: "/defaults/**",
      },
    ],
  },
};

export default nextConfig;
