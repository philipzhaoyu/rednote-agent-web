'use client';

import { useEffect } from 'react';

export default function HomePage() {
  useEffect(() => {
    // TODO: 检查用户是否已登录
    // 如果已登录，跳转到仪表盘
    // 否则跳转到登录页
    window.location.href = '/login';
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-gray-500">跳转中...</div>
    </div>
  );
}
