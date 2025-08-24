import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ['three'],
  reactStrictMode: false,
  webpack: (config) => {
    config.externals.push({
      'utf-8-validate': 'commonjs utf-8-validate',
      'bufferutil': 'commonjs bufferutil',
    });
    
    // Add this for better R3F compatibility
    config.resolve.alias = {
      ...config.resolve.alias,
      'three': 'three',
    };
    
    return config;
  },
};

export default nextConfig;

