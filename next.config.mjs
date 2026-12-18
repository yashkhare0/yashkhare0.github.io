/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  turbopack: { root: process.cwd() },
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
