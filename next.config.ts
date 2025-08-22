import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
    domains: ['www.google.com', 'images.unsplash.com'],

  },
  // experimental: {
  //   ppr: 'incremental',
  // },
  devIndicators: {
    appIsrStatus: true,
    buildActivity: true,
    buildActivityPosition: 'bottom-right',
  }
};

export default nextConfig;
