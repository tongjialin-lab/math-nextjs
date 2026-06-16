# 高中数学专题学习网站

基于 Next.js + TypeScript + Tailwind CSS + KaTeX 构建的高中数学专题学习网站，涵盖**圆锥曲线**和**导数**两大核心专题。

## ✨ 特性

- 📐 **完整的学习内容**：系统讲解圆锥曲线（椭圆/双曲线/抛物线）和导数的所有核心知识点
- 📝 **公式清晰渲染**：使用 KaTeX 渲染数学公式，支持行内和块级公式
- 🔍 **全文搜索**：支持搜索知识点、公式、题型
- 📱 **响应式设计**：完美适配手机端和电脑端
- ✏️ **分阶练习**：基础→提高→综合三阶训练，附答案和解析
- 🎯 **高频考点**：历年高考常考题型和解题策略总结
- 📋 **公式速查**：考前快速复习全部核心公式
- 🏗️ **静态导出**：支持纯静态部署，适合长期保存

## 🚀 本地运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 打开浏览器访问 http://localhost:3000
```

## 📦 构建

```bash
# 构建生产版本
npm run build

# 静态导出（输出到 out/ 目录）
# 注意：next.config.js 已配置 output: 'export'
# 直接 npm run build 即可，静态文件在 out/ 目录
```

## 🌐 部署

### Cloudflare Pages（推荐）

1. 将代码推送到 GitHub
2. 在 Cloudflare Pages 中连接仓库
3. 构建设置：
   - **框架预设**：Next.js
   - **构建命令**：`npm run build`
   - **输出目录**：`out`
4. 点击部署

### GitHub Pages

1. 将代码推送到 GitHub 仓库
2. 在 Settings → Pages 中：
   - Source: GitHub Actions
   - 或使用 Deploy from branch，选择 `gh-pages` 分支
3. 如果使用 GitHub Actions，创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./out
```

### Vercel

1. 将代码推送到 GitHub
2. 在 Vercel 中导入仓库
3. 框架自动识别为 Next.js
4. 直接部署

## 📂 项目结构

```
src/
├── app/                    # Next.js App Router 页面
│   ├── layout.tsx          # 全局布局
│   ├── page.tsx            # 首页
│   ├── globals.css         # 全局样式
│   ├── conic-sections/     # 圆锥曲线专题页
│   ├── derivatives/        # 导数专题页
│   ├── high-frequency/     # 高频考点页
│   ├── formulas/           # 公式速查页
│   └── exercises/          # 练习训练页
├── components/             # 可复用组件
│   ├── Navbar.tsx          # 顶部导航栏（含搜索）
│   ├── Footer.tsx          # 页脚
│   ├── Toc.tsx             # 目录导航（侧边栏）
│   ├── TopicPage.tsx       # 通用专题页面组件
│   └── MathContent.tsx     # 数学内容渲染组件
├── data/                   # 结构化内容数据
│   ├── types.ts            # TypeScript 类型定义
│   ├── conic-sections.ts   # 圆锥曲线内容数据
│   ├── derivatives.ts      # 导数内容数据
│   ├── formulas.ts         # 公式速查数据
│   ├── high-frequency.ts   # 高频考点数据
│   └── index.ts            # 数据导出入口
└── lib/                    # 工具库
    ├── katex.tsx           # KaTeX 渲染组件
    └── search.ts           # 搜索引擎
```

## ✏️ 如何修改学习内容

所有学习内容存储在 `src/data/` 目录下的 TypeScript 文件中：

- `conic-sections.ts` - 圆锥曲线知识点、例题、练习题
- `derivatives.ts` - 导数知识点、例题、练习题
- `formulas.ts` - 公式速查数据
- `high-frequency.ts` - 高频考点数据

### 添加新知识点

在对应的数据文件中，按照 `KnowledgePoint` 接口添加新条目：

```typescript
{
  id: 'unique-id',
  title: '知识点标题',
  content: `Markdown 格式的内容，支持 $LaTeX$ 公式`,
  formulas: [...],   // 相关公式
  examples: [...],   // 典型例题
  tips: [...],       // 易错提醒
  keyPoints: [...],  // 重点结论
}
```

### 添加新专题

1. 在 `src/data/` 创建新的数据文件
2. 在 `src/app/` 创建新的页面路由
3. 在导航栏 `Navbar.tsx` 添加链接

## 🧮 数学公式配置

本网站使用 **KaTeX** 渲染数学公式：

- 行内公式：`$...$`
- 块级公式：`$$...$$`
- KaTeX 样式通过 `katex/dist/katex.min.css` 导入
- 所有公式在手机端均可正常显示

## 💡 长期维护建议

1. **源码托管**：将代码托管在 GitHub，便于版本管理和协作
2. **内容更新**：修改 `src/data/` 中的数据文件，重新构建部署
3. **静态优先**：项目配置为静态导出，不依赖后端服务
4. **定期备份**：建议定期将仓库 clone 到本地备份
5. **版本记录**：使用 Git 记录每次内容更新

## 📄 License

MIT
