/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopackPluginRuntimeStrategy: 'workerThreads',
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
