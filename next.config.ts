import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  trailingSlash: true,
  turbopack: { root: process.cwd() },
};
export default config;
