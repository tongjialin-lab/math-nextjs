'use client';

import { useState } from 'react';
import type { Topic, MistakeItem, MethodItem } from '@/data/types';
import Toc from './Toc';
import MathContent from './MathContent';
import { KatexRenderer } from '@/lib/katex';

interface TopicPageProps {
  topic: Topic;
}

export default function TopicPage({ topic }: TopicPageProps) {
  const [showAnswer, setShowAnswer] = useState<Record<string, boolean>>({});

  // 构建目录
  const tocItems = topic.sections.flatMap(section => {
    const items = [{ id: section.id, title: section.title, level: 1 }];
    section.knowledgePoints.forEach(kp => {
      items.push({ id: kp.id, title: kp.title, level: 2 });
    });
    return items;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">{topic.icon}</span>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{topic.title}</h1>
            <p className="text-sm text-gray-500">{topic.subtitle}</p>
          </div>
        </div>
        <p className="text-gray-600 mt-3 max-w-3xl">{topic.description}</p>
      </div>

      <div className="flex gap-8">
        {/* Sidebar TOC */}
        <Toc items={tocItems} />

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {topic.sections.map(section => (
            <section key={section.id} id={section.id} className="mb-12">
              <h2 className="section-heading text-xl font-bold text-gray-900 mb-6">
                {section.title}
              </h2>
              {section.description && (
                <p className="text-gray-600 mb-6">{section.description}</p>
              )}

              {section.knowledgePoints.map(kp => (
                <div key={kp.id} id={kp.id} className="mb-10">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">{kp.title}</h3>

                  {/* Content */}
                  <div className="card mb-4">
                    <MathContent content={kp.content} />
                  </div>

                  {/* Formulas */}
                  {kp.formulas && kp.formulas.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-600 uppercase tracking-wider mb-3">📝 相关公式</h4>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {kp.formulas.map(f => (
                          <div key={f.id} className="card border-l-4 border-l-primary-400 py-3 px-4">
                            <div className="text-xs text-gray-500 mb-1">{f.name}</div>
                            <KatexRenderer latex={f.latex} displayMode />
                            {f.description && (
                              <p className="text-xs text-gray-400 mt-1">{f.description}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Key Points */}
                  {kp.keyPoints && kp.keyPoints.length > 0 && (
                    <div className="tip-box">
                      <p className="text-sm font-semibold text-accent-700 mb-2">💡 重点结论</p>
                      <ul className="space-y-1.5">
                        {kp.keyPoints.map((pt, i) => (
                          <li key={i} className="text-sm text-gray-700 flex gap-2">
                            <span className="text-accent-500 shrink-0">▸</span>
                            <MathContent content={pt} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tips */}
                  {kp.tips && kp.tips.length > 0 && (
                    <div className="warn-box">
                      <p className="text-sm font-semibold text-warn-700 mb-2">⚠️ 易错提醒</p>
                      <ul className="space-y-1">
                        {kp.tips.map((tip, i) => (
                          <li key={i} className="text-sm text-gray-700 flex gap-2">
                            <span className="text-warn-500 shrink-0">•</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Examples */}
                  {kp.examples && kp.examples.length > 0 && (
                    <div className="mt-6">
                      <h4 className="text-sm font-semibold text-gray-600 uppercase tracking-wider mb-3">📖 典型例题</h4>
                      <div className="space-y-4">
                        {kp.examples.map(ex => {
                          const ansKey = `${kp.id}-${ex.id}`;
                          return (
                            <div key={ex.id} className="exercise-card">
                              <div className="flex items-center justify-between mb-3">
                                <h5 className="font-semibold text-gray-900">{ex.title}</h5>
                                <span className={`tag text-xs ${
                                  ex.difficulty === 'basic' ? 'tag-green' :
                                  ex.difficulty === 'medium' ? 'tag-yellow' : 'tag-red'
                                }`}>
                                  {ex.difficulty === 'basic' ? '基础' : ex.difficulty === 'medium' ? '中等' : '提高'}
                                </span>
                              </div>
                              <div className="text-sm text-gray-700 mb-3">
                                <MathContent content={ex.question} />
                              </div>

                              <div className="info-box mb-3">
                                <p className="text-sm font-semibold text-primary-700 mb-1">💭 思路分析</p>
                                <p className="text-sm text-gray-700">{ex.analysis}</p>
                              </div>

                              <button
                                onClick={() => setShowAnswer(prev => ({ ...prev, [ansKey]: !prev[ansKey] }))}
                                className="btn-secondary text-xs"
                              >
                                {showAnswer[ansKey] ? '收起解答' : '查看解答'}
                              </button>

                              {showAnswer[ansKey] && (
                                <div className="answer-box mt-3">
                                  <p className="text-sm font-semibold text-gray-700 mb-2">📝 解答过程</p>
                                  <div className="text-sm text-gray-700 whitespace-pre-line">
                                    <MathContent content={ex.solution} />
                                  </div>
                                  <div className="mt-3 pt-3 border-t border-gray-200">
                                    <span className="text-xs text-gray-500">答案：</span>
                                    <span className="text-sm font-semibold text-primary-700 ml-1">
                                      <KatexRenderer latex={ex.answer} />
                                    </span>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* Section Exercises */}
              {section.exercises && section.exercises.length > 0 && (
                <div className="mt-8">
                  <h4 className="text-sm font-semibold text-gray-600 uppercase tracking-wider mb-3">✏️ 本节练习</h4>
                  <div className="space-y-3">
                    {section.exercises.map(ex => {
                      const ansKey = `sec-ex-${ex.id}`;
                      return (
                        <div key={ex.id} className="card border-l-4 border-l-accent-500">
                          <div className="flex items-center justify-between mb-2">
                            <h5 className="font-semibold text-gray-900 text-sm">{ex.title}</h5>
                            <span className="tag tag-green text-xs">基础</span>
                          </div>
                          <p className="text-sm text-gray-700 mb-3">
                            <MathContent content={ex.question} />
                          </p>
                          {ex.hint && (
                            <p className="text-xs text-gray-400 mb-2">💡 提示：{ex.hint}</p>
                          )}
                          <button
                            onClick={() => setShowAnswer(prev => ({ ...prev, [ansKey]: !prev[ansKey] }))}
                            className="text-xs text-primary-600 hover:text-primary-700 font-medium"
                          >
                            {showAnswer[ansKey] ? '收起答案' : '显示答案'}
                          </button>
                          {showAnswer[ansKey] && (
                            <div className="answer-box mt-2">
                              <p className="text-sm">
                                <span className="font-semibold text-gray-700">答案：</span>
                                <KatexRenderer latex={ex.answer} />
                              </p>
                              {ex.solution && <MathContent content={ex.solution} />}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          ))}

          {/* Common Mistakes */}
          {topic.commonMistakes && topic.commonMistakes.length > 0 && (
            <section className="mb-12">
              <h2 className="section-heading text-xl font-bold text-gray-900 mb-6">
                ⚠️ 易错点总结
              </h2>
              <div className="space-y-3">
                {topic.commonMistakes.map(m => (
                  <div key={m.id} className="warn-box">
                    <p className="font-semibold text-warn-800 text-sm mb-2">{m.title}</p>
                    <div className="grid sm:grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-red-600 font-medium">❌ 错误：</span>
                        <MathContent content={m.mistake} />
                      </div>
                      <div>
                        <span className="text-green-600 font-medium">✅ 正确：</span>
                        <MathContent content={m.correct} />
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      <span className="font-medium">原因：</span>{m.reason}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Method Summary */}
          {topic.methodSummary && topic.methodSummary.length > 0 && (
            <section className="mb-12">
              <h2 className="section-heading text-xl font-bold text-gray-900 mb-6">
                🛠️ 解题方法总结
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {topic.methodSummary.map(m => (
                  <div key={m.id} className="card hover:shadow-md transition-shadow">
                    <h4 className="font-semibold text-gray-900 mb-2">{m.name}</h4>
                    <p className="text-sm text-gray-600 mb-3">{m.description}</p>
                    <div className="mb-3">
                      <p className="text-xs font-semibold text-gray-500 uppercase mb-1">步骤</p>
                      <ol className="list-decimal list-inside text-sm text-gray-700 space-y-0.5">
                        {m.steps.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    </div>
                    <div>
                      <span className="tag tag-blue text-xs">适用：{m.applicable}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
