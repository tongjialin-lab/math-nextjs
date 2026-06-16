export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-500">
            <span className="font-medium text-gray-700">高中数学专题学习网站</span>
            <span className="mx-2">·</span>
            圆锥曲线与导数
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <span>内容仅供学习参考</span>
            <span>持续更新中</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
