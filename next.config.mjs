/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  turbopack: { root: process.cwd() },
  images: { unoptimized: true },
  trailingSlash: true,
  async redirects() {
    return [
      {
        source: "/voko/",
        destination: "https://github.com/yashkhare0/voko#readme",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
