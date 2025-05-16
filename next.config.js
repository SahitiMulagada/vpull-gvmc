/** @type {import('next').NextConfig} */
const nextConfig = {
  // Comment these out until you find all server actions
  output: 'export',
  distDir: 'out',
  
  images: {
    domains: ['via.placeholder.com', 'placehold.co', 'localhost'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    // Comment this out too if removing static export
    // unoptimized: true,
  },
 
  poweredByHeader: false,
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: false,
  },
  // Handle static generation for dynamic routes
  // experimental: {
  //   appDir: true,
  //   fallbackNodePolyfills: false
  // },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: require.resolve('path-browserify'),
      };
    }
    return config;
  },
}

module.exports = nextConfig
