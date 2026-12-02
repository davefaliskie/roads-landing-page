/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    scrollRestoration: true,
  },
  async redirects() {
    return [
      // The Black Friday 2026 page became the standing Lifetime page.
      { source: '/black-friday', destination: '/lifetime', permanent: true },
    ];
  },
};

module.exports = nextConfig;
