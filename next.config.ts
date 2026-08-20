import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
  // Emits a static HTML/CSS/JS export in the `out/` directory
  output: "export",
  // Sets the base path for GitHub Pages subpath deployment only in production
  basePath: isProd ? "/Janarthanan_P__portfolio" : "",
};

export default nextConfig;
