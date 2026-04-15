import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // 配置服务器监听所有网络接口
  output: 'standalone',
  experimental: {
    // 确保正确处理跨域
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
};

export default nextConfig;
