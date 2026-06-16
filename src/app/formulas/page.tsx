'use client';

import { useState, useMemo } from 'react';
import { allFormulas } from '@/data/formulas';
import { KatexRenderer } from '@/lib/katex';

export default function FormulasPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('全部');

  const categories = ['全部', ...allFormulas.map(g => g.category)];

  const filtered = useMemo(() => {
    return allFormulas
      .map(group => ({
        ...group,
        formulas: group.formulas.filter(f => {
          const matchCat = activeCategory === '全部' || group.category === activeCategory;
          const matchSearch = !search || 
            f.name.includes(search) || 
            f.latex.includes(search) || 
            (f.description || '').includes(search) ||
            group.category.includes(search);
          return matchCat && matchSearch;
        }),
      }))
      .filter(g => g.formulas.length > 0);
  }, [activeCategory, search]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">📋 公式速查</h1>
        <p className="text-gray-600">考前快速复习，一页掌握所有核心公式</p>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="搜索公式名称或表达式..."
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          <svg className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeCategory === cat
                ? 'bg-primary-600 text-white shadow-sm'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-300 hover:text-primary-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Formula cards */}
      <div className="space-y-8">
        {filtered.map(group => (
          <div key={group.category}>
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary-500"></span>
              {group.category}
              <span className="text-xs text-gray-400 font-normal">({group.formulas.length}条)</span>
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {group.formulas.map(f => (
                <div key={f.id} className="card py-3 px-4 border-l-4 border-l-primary-400 hover:shadow-md transition-shadow">
                  <div className="text-xs text-gray-500 mb-1.5 font-medium">{f.name}</div>
                  <div className="mb-1">
                    <KatexRenderer latex={f.latex} displayMode />
                  </div>
                  {f.description && (
                    <p className="text-xs text-gray-400 mt-1">{f.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-4">🔍</p>
          <p>没有找到匹配的公式</p>
        </div>
      )}
    </div>
  );
}
