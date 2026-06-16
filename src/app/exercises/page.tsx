'use client';

import { useState, useMemo } from 'react';
import { conicExercises } from '@/data/conic-sections';
import { derivativeExercises } from '@/data/derivatives';
import type { Exercise } from '@/data/types';
import { KatexRenderer } from '@/lib/katex';
import MathContent from '@/components/MathContent';

const allExercises = [...conicExercises, ...derivativeExercises];

export default function ExercisesPage() {
  const [topic, setTopic] = useState<'all' | 'conic' | 'derivative'>('all');
  const [difficulty, setDifficulty] = useState<'all' | 'basic' | 'medium' | 'hard'>('all');
  const [showAnswers, setShowAnswers] = useState<Record<string, boolean>>({});
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    return allExercises.filter(ex => {
      if (topic === 'conic' && ex.topicId !== 'conic-sections') return false;
      if (topic === 'derivative' && ex.topicId !== 'derivatives') return false;
      if (difficulty !== 'all' && ex.difficulty !== difficulty) return false;
      return true;
    });
  }, [topic, difficulty]);

  const toggleAllAnswers = () => {
    const newShow = !showAll;
    setShowAll(newShow);
    const updates: Record<string, boolean> = {};
    filtered.forEach(ex => { updates[ex.id] = newShow; });
    setShowAnswers(updates);
  };

  const difficultyLabel = (d: string) => {
    switch (d) {
      case 'basic': return '基础';
      case 'medium': return '提高';
      case 'hard': return '综合';
      default: return d;
    }
  };

  const difficultyColor = (d: string) => {
    switch (d) {
      case 'basic': return 'tag-green';
      case 'medium': return 'tag-yellow';
      case 'hard': return 'tag-red';
      default: return '';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">✏️ 练习训练</h1>
        <p className="text-gray-600">分阶练习，从基础到综合，逐步提升解题能力</p>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <label className="text-xs text-gray-500 font-medium block mb-1.5">专题</label>
            <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
              {[
                { key: 'all' as const, label: '全部' },
                { key: 'conic' as const, label: '圆锥曲线' },
                { key: 'derivative' as const, label: '导数' },
              ].map(t => (
                <button
                  key={t.key}
                  onClick={() => setTopic(t.key)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                    topic === t.key ? 'bg-white text-primary-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs text-gray-500 font-medium block mb-1.5">难度</label>
            <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
              {[
                { key: 'all' as const, label: '全部' },
                { key: 'basic' as const, label: '基础' },
                { key: 'medium' as const, label: '提高' },
                { key: 'hard' as const, label: '综合' },
              ].map(d => (
                <button
                  key={d.key}
                  onClick={() => setDifficulty(d.key)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                    difficulty === d.key ? 'bg-white text-primary-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
          <div className="ml-auto pt-5">
            <button onClick={toggleAllAnswers} className="btn-secondary text-xs">
              {showAll ? '收起全部答案' : '展开全部答案'}
            </button>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-3">
          共 {filtered.length} 道题目
        </p>
      </div>

      {/* Exercise list */}
      <div className="space-y-4">
        {filtered.map((ex, idx) => (
          <div key={ex.id} className="card border-l-4 border-l-primary-500 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold">
                  {idx + 1}
                </span>
                <h3 className="font-semibold text-gray-900 text-sm">{ex.title}</h3>
              </div>
              <div className="flex items-center gap-2">
                <span className={`tag text-xs ${difficultyColor(ex.difficulty)}`}>
                  {difficultyLabel(ex.difficulty)}
                </span>
                <span className="tag tag-blue text-xs">
                  {ex.topicId === 'conic-sections' ? '圆锥曲线' : '导数'}
                </span>
              </div>
            </div>

            <div className="text-sm text-gray-700 mb-3">
              <MathContent content={ex.question} />
            </div>

            {ex.hint && (
              <p className="text-xs text-gray-400 mb-2">💡 {ex.hint}</p>
            )}

            <button
              onClick={() => setShowAnswers(prev => ({ ...prev, [ex.id]: !prev[ex.id] }))}
              className="text-xs text-primary-600 hover:text-primary-700 font-medium"
            >
              {showAnswers[ex.id] ? '收起答案' : '查看答案'}
            </button>

            {showAnswers[ex.id] && (
              <div className="answer-box mt-3">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-semibold text-gray-700">答案：</span>
                  <KatexRenderer latex={ex.answer} />
                </div>
                {ex.solution && (
                  <div className="mt-2 pt-2 border-t border-gray-100">
                    <p className="text-xs font-semibold text-gray-600 mb-1">解题过程：</p>
                    <MathContent content={ex.solution} />
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-4">📝</p>
          <p>没有匹配的练习题</p>
        </div>
      )}
    </div>
  );
}
