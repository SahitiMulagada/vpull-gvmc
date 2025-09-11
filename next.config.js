/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable static export
  // output: 'export',
  // distDir: 'out',
  
  images: {
    domains: ['via.placeholder.com', 'placehold.co', 'localhost'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    // Enable unoptimized for static export
    unoptimized: true,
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
        canvas: false,
      };
    }
    
    // Handle PDF files
    config.module.rules.push({
      test: /\.pdf$/,
      use: {
        loader: 'file-loader',
        options: {
          publicPath: '/_next/static/files/',
          outputPath: 'static/files/',
        },
      },
    });
    
    return config;
  },
}

module.exports = nextConfig
