/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Don't let lint warnings (e.g. <img> usage) fail the production build on Vercel.
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
