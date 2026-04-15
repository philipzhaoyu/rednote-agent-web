'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function WritePage() {
  const [topic, setTopic] = useState('');
  const [style, setStyle] = useState('popular');
  const [keywords, setKeywords] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const styles = [
    { id: 'popular', name: '热门爆款', icon: '🔥' },
    { id: 'emotional', name: '情感共鸣', icon: '💕' },
    { id: 'professional', name: '专业干货', icon: '📚' },
    { id: 'humorous', name: '幽默搞笑', icon: '😂' },
    { id: 'literary', name: '文艺清新', icon: '🌸' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult('');

    try {
      const keywordList = keywords.split(/[,，]/).map(k => k.trim()).filter(k => k);
      
      const response = await fetch('/api/agent/write', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          style,
          keywords: keywordList,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || '生成失败');
      }

      const data = await response.json();
      setResult(data.response);
    } catch (err) {
      setError(err instanceof Error ? err.message : '生成失败');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    alert('已复制到剪贴板！');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 头部导航 */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <Link href="/dashboard" className="text-2xl font-bold text-gray-900">
            小红书写作助手
          </Link>
          <Link
            href="/dashboard"
            className="text-gray-600 hover:text-gray-900"
          >
            返回首页
          </Link>
        </div>
      </header>

      {/* 主内容 */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 左侧：输入表单 */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">创作小红书笔记</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 主题输入 */}
              <div>
                <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-2">
                  主题 <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none"
                  placeholder="请输入您想写的主题，例如：推荐一款好用的美白精华"
                  required
                />
              </div>

              {/* 风格选择 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  文案风格 <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {styles.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setStyle(s.id)}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        style === s.id
                          ? 'border-pink-500 bg-pink-50 text-pink-700'
                          : 'border-gray-200 hover:border-pink-300'
                      }`}
                    >
                      <div className="text-2xl mb-1">{s.icon}</div>
                      <div className="text-sm font-medium">{s.name}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 关键词输入 */}
              <div>
                <label htmlFor="keywords" className="block text-sm font-medium text-gray-700 mb-2">
                  关键词（可选）
                </label>
                <input
                  id="keywords"
                  type="text"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  placeholder="请输入关键词，用逗号分隔，例如：美白,护肤,精华"
                />
                <p className="text-xs text-gray-500 mt-1">多个关键词用逗号分隔</p>
              </div>

              {/* 提交按钮 */}
              <button
                type="submit"
                disabled={loading || !topic.trim()}
                className="w-full py-3 px-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg hover:from-pink-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
              >
                {loading ? '生成中...' : '✨ 生成文案'}
              </button>
            </form>

            {error && (
              <div className="mt-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}
          </div>

          {/* 右侧：结果展示 */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900">生成结果</h2>
              {result && (
                <button
                  onClick={copyToClipboard}
                  className="px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all"
                >
                  📋 复制
                </button>
              )}
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 text-gray-500">
                <div className="text-4xl mb-4">✨</div>
                <p>正在为您生成文案...</p>
              </div>
            ) : result ? (
              <div className="bg-gray-50 rounded-lg p-6">
                <pre className="whitespace-pre-wrap font-sans text-gray-800 leading-relaxed">
                  {result}
                </pre>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                <div className="text-4xl mb-4">📝</div>
                <p>在左侧输入内容，生成结果将显示在这里</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
