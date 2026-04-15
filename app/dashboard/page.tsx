'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [usage, setUsage] = useState({ count: 0, limit: 100 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: 获取用户信息和使用量
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const response = await fetch('/api/user/profile');
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
        setUsage({
          count: data.usage_count || 0,
          limit: data.usage_limit || 100,
        });
      }
    } catch (error) {
      console.error('获取用户信息失败:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">加载中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 头部导航 */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">小红书写作助手</h1>
          <div className="flex items-center gap-4">
            <Link
              href="/write"
              className="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg hover:from-pink-600 hover:to-purple-700 transition-all"
            >
              开始写作
            </Link>
            {user?.role === 'admin' && (
              <Link
                href="/admin"
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                管理后台
              </Link>
            )}
            <button
              onClick={() => {
                // TODO: 登出逻辑
                window.location.href = '/login';
              }}
              className="text-gray-600 hover:text-gray-900"
            >
              退出登录
            </button>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            欢迎回来，{user?.full_name || user?.email?.split('@')[0]} 👋
          </h2>
          <p className="text-gray-600">今天想写什么内容呢？</p>
        </div>

        {/* 使用量卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">本月使用次数</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{usage.count}</p>
              </div>
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">✨</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">本月限额</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{usage.limit}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">📊</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">剩余次数</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{usage.limit - usage.count}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">🎯</span>
              </div>
            </div>
          </div>
        </div>

        {/* 快捷操作 */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">快速开始</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link
              href="/write?type=product"
              className="p-4 border border-gray-200 rounded-lg hover:border-pink-300 hover:bg-pink-50 transition-all cursor-pointer"
            >
              <div className="text-2xl mb-2">🛍️</div>
              <h4 className="font-semibold text-gray-900">产品推荐</h4>
              <p className="text-sm text-gray-600 mt-1">种草好物，分享体验</p>
            </Link>

            <Link
              href="/write?type=experience"
              className="p-4 border border-gray-200 rounded-lg hover:border-pink-300 hover:bg-pink-50 transition-all cursor-pointer"
            >
              <div className="text-2xl mb-2">📖</div>
              <h4 className="font-semibold text-gray-900">经验分享</h4>
              <p className="text-sm text-gray-600 mt-1">知识科普，技巧干货</p>
            </Link>

            <Link
              href="/write?type=lifestyle"
              className="p-4 border border-gray-200 rounded-lg hover:border-pink-300 hover:bg-pink-50 transition-all cursor-pointer"
            >
              <div className="text-2xl mb-2">🌸</div>
              <h4 className="font-semibold text-gray-900">生活方式</h4>
              <p className="text-sm text-gray-600 mt-1">日常记录，生活点滴</p>
            </Link>

            <Link
              href="/write?type=travel"
              className="p-4 border border-gray-200 rounded-lg hover:border-pink-300 hover:bg-pink-50 transition-all cursor-pointer"
            >
              <div className="text-2xl mb-2">✈️</div>
              <h4 className="font-semibold text-gray-900">旅行攻略</h4>
              <p className="text-sm text-gray-600 mt-1">景点推荐，行程规划</p>
            </Link>

            <Link
              href="/write?type=food"
              className="p-4 border border-gray-200 rounded-lg hover:border-pink-300 hover:bg-pink-50 transition-all cursor-pointer"
            >
              <div className="text-2xl mb-2">🍜</div>
              <h4 className="font-semibold text-gray-900">美食探店</h4>
              <p className="text-sm text-gray-600 mt-1">餐厅评测，美食制作</p>
            </Link>

            <Link
              href="/write?type=custom"
              className="p-4 border border-gray-200 rounded-lg hover:border-pink-300 hover:bg-pink-50 transition-all cursor-pointer"
            >
              <div className="text-2xl mb-2">✨</div>
              <h4 className="font-semibold text-gray-900">自定义主题</h4>
              <p className="text-sm text-gray-600 mt-1">自由发挥，创意无限</p>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
