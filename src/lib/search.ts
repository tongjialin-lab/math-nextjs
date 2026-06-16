import type { SearchItem } from '@/data/types';
import { conicSectionsTopic, conicExercises, derivativesTopic, derivativeExercises, allFormulas, conicHighFrequency, derivativeHighFrequency } from '@/data';

export function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = [];

  // 圆锥曲线内容
  for (const section of conicSectionsTopic.sections) {
    for (const kp of section.knowledgePoints) {
      items.push({
        title: kp.title,
        path: `/conic-sections#${kp.id}`,
        snippet: kp.content.substring(0, 100).replace(/[#$*_\\]/g, ''),
        category: '圆锥曲线',
        keywords: [kp.title, section.title],
      });
      kp.examples?.forEach(ex => {
        items.push({
          title: ex.title,
          path: `/conic-sections#${kp.id}`,
          snippet: ex.question.substring(0, 100),
          category: '圆锥曲线·例题',
          keywords: ex.tags || [],
        });
      });
    }
  }

  // 圆锥曲线练习
  for (const ex of conicExercises) {
    items.push({
      title: ex.title,
      path: '/exercises?topic=conic',
      snippet: ex.question.substring(0, 100),
      category: '圆锥曲线·练习',
      keywords: ex.tags,
    });
  }

  // 导数内容
  for (const section of derivativesTopic.sections) {
    for (const kp of section.knowledgePoints) {
      items.push({
        title: kp.title,
        path: `/derivatives#${kp.id}`,
        snippet: kp.content.substring(0, 100).replace(/[#$*_\\]/g, ''),
        category: '导数',
        keywords: [kp.title, section.title],
      });
      kp.examples?.forEach(ex => {
        items.push({
          title: ex.title,
          path: `/derivatives#${kp.id}`,
          snippet: ex.question.substring(0, 100),
          category: '导数·例题',
          keywords: ex.tags || [],
        });
      });
    }
  }

  // 导数练习
  for (const ex of derivativeExercises) {
    items.push({
      title: ex.title,
      path: '/exercises?topic=derivative',
      snippet: ex.question.substring(0, 100),
      category: '导数·练习',
      keywords: ex.tags,
    });
  }

  // 公式
  for (const group of allFormulas) {
    for (const f of group.formulas) {
      items.push({
        title: f.name,
        path: '/formulas',
        snippet: f.latex,
        category: `公式·${group.category}`,
        keywords: [f.name, group.category, f.description || ''],
      });
    }
  }

  // 高频考点
  for (const hf of conicHighFrequency) {
    items.push({
      title: hf.title,
      path: '/high-frequency',
      snippet: hf.description.substring(0, 100),
      category: '高频考点·圆锥曲线',
      keywords: [hf.title],
    });
  }
  for (const hf of derivativeHighFrequency) {
    items.push({
      title: hf.title,
      path: '/high-frequency',
      snippet: hf.description.substring(0, 100),
      category: '高频考点·导数',
      keywords: [hf.title],
    });
  }

  return items;
}

export function search(query: string, index: SearchItem[]): SearchItem[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase();
  return index.filter(item => {
    if (item.title.toLowerCase().includes(q)) return true;
    if (item.snippet.toLowerCase().includes(q)) return true;
    if (item.keywords.some(k => k.toLowerCase().includes(q))) return true;
    if (item.category.toLowerCase().includes(q)) return true;
    return false;
  }).slice(0, 20);
}
