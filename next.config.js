/** @type {import('next').NextConfig} */
// Static export for GitHub Pages — v2 is a standalone site/repo.
// Lives alongside v1 (kingandqueenbarber-ca) so designs can be compared side by side.
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  basePath: '/kingandqueenbarber-ca-v2',
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'kingandqueenbarber.ca', pathname: '/storage/**' },
    ],
  },
};

module.exports = nextConfig;
