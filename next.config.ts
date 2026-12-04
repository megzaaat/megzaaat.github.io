import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  // Vinext beta prerenders subpages without a trailing slash. Export .html
  // files so GitHub Pages can serve each case study without a server.
  trailingSlash: false,
};

export default nextConfig;
