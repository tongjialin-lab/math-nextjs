'use client';

import { useEffect, useRef } from 'react';

interface MathContentProps {
  content: string;
  className?: string;
}

export default function MathContent({ content, className = '' }: MathContentProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const renderMath = async () => {
      try {
        const katex = (await import('katex')).default;
        const container = ref.current;
        if (!container) return;

        // Process display math $$...$$
        let html = content;
        html = html.replace(/\$\$([\s\S]*?)\$\$/g, (_, formula) => {
          try {
            return katex.renderToString(formula.trim(), {
              displayMode: true,
              throwOnError: false,
              strict: false,
              trust: true,
            });
          } catch {
            return `<pre>${formula.trim()}</pre>`;
          }
        });

        // Process inline math $...$
        html = html.replace(/\$(.*?)\$/g, (_, formula) => {
          try {
            return katex.renderToString(formula.trim(), {
              displayMode: false,
              throwOnError: false,
              strict: false,
              trust: true,
            });
          } catch {
            return formula;
          }
        });

        // Process markdown
        html = html
          .replace(/^### (.+)$/gm, '<h3 class="text-lg font-semibold text-gray-800 mt-6 mb-3">$1</h3>')
          .replace(/^## (.+)$/gm, '<h2 class="text-xl font-bold text-gray-800 mt-8 mb-4">$1</h2>')
          .replace(/^# (.+)$/gm, '<h1 class="text-2xl font-bold text-gray-900 mt-8 mb-4">$1</h1>')
          .replace(/^> (.+)$/gm, '<blockquote class="border-l-4 border-primary-300 bg-primary-50 px-4 py-2 my-3 text-gray-700 rounded-r-lg">$1</blockquote>')
          .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-gray-900">$1</strong>')
          .replace(/\n\n/g, '</p><p class="mb-3">')
          .replace(/\n- (.+)/g, '\n<li class="ml-4 list-disc text-gray-700 mb-1">$1</li>')
          .replace(/(<li[\s\S]*?<\/li>)/g, '<ul class="mb-3">$1</ul>')
          .replace(/<ul class="mb-3"><\/p><p class="mb-3">/g, '<ul class="mb-3">')
          .replace(/---/g, '<hr class="my-6 border-gray-200">')
          .replace(/\|(.+)\|/g, (match) => {
            if (!match.includes('---')) return match;
            return '<div class="overflow-x-auto my-4"><table class="min-w-full border-collapse border border-gray-200 rounded-lg"><tbody>' + match + '</tbody></table></div>';
          });

        container.innerHTML = '<p class="mb-3">' + html + '</p>';
      } catch (e) {
        if (ref.current) {
          ref.current.textContent = content;
        }
      }
    };

    renderMath();
  }, [content]);

  return <div ref={ref} className={`prose-content ${className}`} />;
}
