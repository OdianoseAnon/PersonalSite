// Next.js configuration: enables strict React behaviour for the App Router build.
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
};

export default nextConfig;

initOpenNextCloudflareForDev();
