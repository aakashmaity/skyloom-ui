import type { NextConfig } from "next";
import path from "node:path";
const config: NextConfig = {
  transpilePackages: ["skyloom-ui"],
  poweredByHeader: false,
  devIndicators: false,
  outputFileTracingRoot: path.resolve(process.cwd(), "../.."),
};
export default config;
