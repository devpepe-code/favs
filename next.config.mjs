/** @type {import('next').NextConfig} */
const nextConfig = {
  // Reduce problemas de caché en desarrollo que causan pérdida de estilos
  webpack: (config, { dev }) => {
    if (dev) {
      config.cache = false;
    }
    return config;
  },
};

export default nextConfig;
