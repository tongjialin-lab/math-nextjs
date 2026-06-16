// 知识点
export interface KnowledgePoint {
  id: string;
  title: string;
  content: string;       // Markdown 格式
  formulas?: Formula[];
  examples?: Example[];
  tips?: string[];       // 易错提醒
  keyPoints?: string[];  // 重点结论
}

// 章节
export interface Section {
  id: string;
  title: string;
  description?: string;
  knowledgePoints: KnowledgePoint[];
  exercises?: Exercise[];
}

// 专题
export interface Topic {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
  sections: Section[];
  commonMistakes?: MistakeItem[];
  methodSummary?: MethodItem[];
}

// 公式
export interface Formula {
  id: string;
  name: string;
  latex: string;
  description?: string;
  category?: string;
}

// 例题
export interface Example {
  id: string;
  title: string;
  question: string;
  analysis: string;
  solution: string;
  answer: string;
  tags?: string[];
  difficulty?: 'basic' | 'medium' | 'hard';
}

// 练习题
export interface Exercise {
  id: string;
  title: string;
  question: string;
  answer: string;
  hint?: string;
  solution?: string;
  difficulty: 'basic' | 'medium' | 'hard';
  topicId: string;
  tags: string[];
}

// 高频考点
export interface HighFrequencyPoint {
  id: string;
  title: string;
  frequency: number; // 1-5 星
  description: string;
  tips: string[];
  relatedFormulas?: string[];
  examPattern?: string; // 常见考法
}

// 易错点
export interface MistakeItem {
  id: string;
  title: string;
  mistake: string;
  correct: string;
  reason: string;
}

// 方法总结
export interface MethodItem {
  id: string;
  name: string;
  description: string;
  steps: string[];
  applicable: string;
}

// 搜索索引项
export interface SearchItem {
  title: string;
  path: string;
  snippet: string;
  category: string;
  keywords: string[];
}
