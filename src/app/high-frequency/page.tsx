'use client';

import { useState } from 'react';
import { conicHighFrequency, derivativeHighFrequency, examStrategies } from '@/data/high-frequency';

export default function HighFrequencyPage() {
  const [activeTab, setActiveTab] = useState<'conic' | 'derivative'>('conic');

  const data = activeTab === 'conic' ? conicHighFrequency : derivativeHighFrequency;
  const strategy = activeTab === 'conic' ? examStrategies.conic : examStrategies.derivative;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">🎯 高频考点</h1>
        <p className="text-gray-600">总结历年高考常考题型和解题策略，助力精准复习</p>
      </div>

      {/* Tab switch */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-8 max-w-xs">
        {[
          { key: 'conic' as const, label: '圆锥曲线' },
          { key: 'derivative' as const, label: '导数' },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.key
                ? 'bg-white text-primary-700 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Frequency stars */}
      <div className="flex items-center gap-4 mb-6 text-xs text-gray-500">
        <span>频次说明：</span>
        {[1,2,3,4,5].map(n => (
          <span key={n} className="flex items-center gap-1">
            {'★'.repeat(n)}{'☆'.repeat(5-n)}
            <span className="ml-1">{n === 5 ? '必考' : n === 4 ? '高频' : n === 3 ? '常考' : n === 2 ? '偶考' : '冷门'}</span>
          </span>
        ))}
      </div>

      {/* High frequency points */}
      <div className="space-y-5 mb-12">
        {data.map((item, idx) => (
          <div key={item.id} className="card hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-7 h-7 rounded-full bg-primary-600 text-white flex items-center justify-center text-xs font-bold">
                    {idx + 1}
                  </span>
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>
                </div>
                <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {item.tips.map((tip, i) => (
                    <span key={i} className="tag tag-blue text-xs">{tip}</span>
                  ))}
                </div>
                {item.examPattern && (
                  <p className="text-xs text-gray-400">
                    📝 常见考法：{item.examPattern}
                  </p>
                )}
              </div>
              <div className="shrink-0 text-yellow-500 text-sm">
                {'★'.repeat(item.frequency)}{'☆'.repeat(5 - item.frequency)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Exam Strategy */}
      <section>
        <h2 className="section-heading text-xl font-bold text-gray-900 mb-6">
          💪 {strategy.title}
        </h2>
        <div className="card bg-gradient-to-br from-primary-50 to-white border-primary-200">
          <ul className="space-y-3">
            {strategy.tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                <span className="w-6 h-6 rounded-full bg-primary-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span className="pt-0.5">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
