'use client';

import { useEffect, useRef } from 'react';

interface KatexRendererProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

export function KatexRenderer({ latex, displayMode = false, className = '' }: KatexRendererProps) {
  const containerRef = useRef<HTMLSpanElement | HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const renderMath = async () => {
      try {
        const katex = (await import('katex')).default;
        if (containerRef.current) {
          katex.render(latex, containerRef.current, {
            displayMode,
            throwOnError: false,
            strict: false,
            trust: true,
          });
        }
      } catch (e) {
        if (containerRef.current) {
          containerRef.current.textContent = latex;
        }
      }
    };

    renderMath();
  }, [latex, displayMode]);

  if (displayMode) {
    return <div ref={containerRef as React.RefObject<HTMLDivElement>} className={`katex-block ${className}`} />;
  }
  return <span ref={containerRef as React.RefObject<HTMLSpanElement>} className={`katex-inline ${className}`} />;
}
