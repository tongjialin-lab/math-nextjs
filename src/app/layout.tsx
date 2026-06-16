import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';
import 'katex/dist/katex.min.css';

export const metadata: Metadata = {
  title: '高中数学专题学习 - 圆锥曲线与导数',
  description: '系统学习高中数学圆锥曲线与导数专题，包含知识讲解、公式速查、典型例题、练习训练和高频考点总结。',
  keywords: '高中数学,圆锥曲线,导数,椭圆,双曲线,抛物线,高考数学,学习网站',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>📐</text></svg>" />
      </head>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
