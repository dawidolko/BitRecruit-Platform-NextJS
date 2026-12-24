/** @type {import('next').NextConfig} */
const nextConfig = {
  // Plain files for GitHub Pages: nothing runs on a server.
  output: 'export',
  trailingSlash: true,
  experimental: { globalNotFound: true, agentUpgrade: false },
  devIndicators: false,
  agentRules: false,
  images: { unoptimized: true },
};

export default nextConfig;
