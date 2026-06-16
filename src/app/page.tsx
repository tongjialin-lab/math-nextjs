import Link from 'next/link';

const topicCards = [
  {
    href: '/conic-sections',
    icon: '📐',
    title: '圆锥曲线',
    subtitle: '椭圆 · 双曲线 · 抛物线',
    description: '系统学习三大圆锥曲线的定义、标准方程、几何性质，掌握弦长、轨迹、定点定值等综合题型解法。',
    color: 'from-blue-500 to-blue-600',
    bg: 'bg-blue-50',
    textColor: 'text-blue-700',
    tags: ['椭圆', '双曲线', '抛物线', '弦长问题', '轨迹问题'],
  },
  {
    href: '/derivatives',
    icon: '📈',
    title: '导数',
    subtitle: '概念 · 公式 · 应用',
    description: '深入理解导数概念与几何意义，熟练求导运算，掌握利用导数研究单调性、极值、最值和证明不等式的方法。',
    color: 'from-emerald-500 to-emerald-600',
    bg: 'bg-emerald-50',
    textColor: 'text-emerald-700',
    tags: ['求导公式', '单调性', '极值最值', '不等式证明', '含参讨论'],
  },
];

const quickLinks = [
  { href: '/high-frequency', icon: '🎯', title: '高频考点', desc: '考试重点题型与答题策略' },
  { href: '/formulas', icon: '📋', title: '公式速查', desc: '考前快速复习全部公式' },
  { href: '/exercises', icon: '✏️', title: '练习训练', desc: '基础→提高→综合分阶训练' },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white">
        <div className="max-w-4xl mx-auto px-4 py-12 md:py-20">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
              高中数学专题学习
            </h1>
            <p className="text-lg md:text-xl text-primary-100 mb-2">
              圆锥曲线 · 导数
            </p>
            <p className="text-sm md:text-base text-primary-200 max-w-2xl mx-auto leading-relaxed">
              系统梳理核心知识点，精讲典型例题，总结解题方法，助力高效学习和考前冲刺
            </p>
          </div>
        </div>
      </section>

      {/* Topic Cards */}
      <section className="max-w-5xl mx-auto px-4 -mt-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-6">
          {topicCards.map(topic => (
            <Link
              key={topic.href}
              href={topic.href}
              className="group bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${topic.bg} mb-5 text-2xl`}>
                {topic.icon}
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
                {topic.title}
              </h2>
              <p className="text-sm text-gray-500 mb-3">{topic.subtitle}</p>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                {topic.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {topic.tags.map(tag => (
                  <span key={tag} className={`text-xs px-2.5 py-1 rounded-full ${topic.bg} ${topic.textColor}`}>
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Quick Links */}
      <section className="max-w-5xl mx-auto px-4 mt-10">
        <h2 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
          <span className="w-1 h-5 bg-primary-500 rounded-full"></span>
          快速入口
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {quickLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="card-hover flex items-start gap-4"
            >
              <span className="text-2xl shrink-0">{link.icon}</span>
              <div>
                <h3 className="font-semibold text-gray-900 text-sm">{link.title}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{link.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Learning Path */}
      <section className="max-w-5xl mx-auto px-4 mt-12 mb-8">
        <h2 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
          <span className="w-1 h-5 bg-primary-500 rounded-full"></span>
          学习路径建议
        </h2>
        <div className="card">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-0">
            {[
              { step: '1', text: '知识框架', desc: '先看整体结构' },
              { step: '2', text: '知识点精讲', desc: '逐个击破重点' },
              { step: '3', text: '典型例题', desc: '跟练掌握方法' },
              { step: '4', text: '练习训练', desc: '独立练习巩固' },
              { step: '5', text: '高频考点', desc: '考前冲刺复习' },
            ].map((item, i, arr) => (
              <div key={item.step} className="flex items-center gap-2 md:flex-col md:gap-1 flex-1 text-center">
                <div className="w-9 h-9 rounded-full bg-primary-600 text-white flex items-center justify-center text-sm font-bold shrink-0">
                  {item.step}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{item.text}</p>
                  <p className="text-xs text-gray-500 hidden md:block">{item.desc}</p>
                </div>
                {i < arr.length - 1 && (
                  <div className="hidden md:block flex-1 h-0.5 bg-primary-200 mx-2 self-center"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 mt-8 mb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: '📱', title: '手机适配', desc: '随时随地学习' },
            { icon: '🔍', title: '全文搜索', desc: '快速定位内容' },
            { icon: '📝', title: '公式清晰', desc: 'KaTeX 渲染' },
            { icon: '🔄', title: '持续更新', desc: '内容不断丰富' },
          ].map(f => (
            <div key={f.title} className="card text-center py-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <h4 className="text-sm font-semibold text-gray-900">{f.title}</h4>
              <p className="text-xs text-gray-500 mt-0.5">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
