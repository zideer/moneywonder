# MoneyWonder · 少年财商启蒙馆

面向中国小学 1—6 年级的财商启蒙网站。用故事、插画和互动模拟器，讲清"钱从哪里来、怎样花、怎样存、怎样做选择"。

![首页](docs/screenshots/homepage-desktop.png)

## 内容规模

| 模块 | 数量 | 说明 |
| --- | --- | --- |
| 专题 | 8 | 钱币博物馆、储蓄、消费、预算、商业、经济学、银行、财富与人生 |
| 文章 | 41 | 每篇含要点、例子、给家长的话与延伸阅读 |
| 互动工具 | 5 | 零花钱预算、梦想储蓄、小店经营、供需市场、购物挑战 |
| 小游戏 | 4 | 比单价、辨陷阱、算利润、做选择 |
| 每日挑战 | 25 | 按日期轮换，本地记录答题结果 |
| 财商故事 | 8 | 中长篇故事 + 讨论问题 |

所有插画、封面与角色都是仓库内生成的 SVG，不依赖外部图床，也不加载第三方统计脚本。

## 技术方案

- **Vite 5 + 静态多页面（MPA）**：不使用前端框架，页面为构建期生成的纯 HTML。
- `scripts/build-pages.mjs` 按数据生成 64 个 `index.html`（含 404），因此 GitHub Pages 直接访问任意子路径都不会 404，无需 SPA 回退。
- `vite.config.js` 自动收集这些页面作为 rollup 入口，每个页面只加载自己需要的 JS/CSS。
- 五个工具是真实计算（预算分配、储蓄周数、成本利润、供需价格、购物机会成本），金额全部为虚拟金币。
- 收藏与答题进度只存在浏览器 `localStorage`（键名前缀 `moneywonder.v1.`），不收集任何个人或金融信息。

## 目录结构

```
src/data        内容数据（专题、文章、挑战、故事、工具、商品）
src/render      构建期 HTML 渲染（布局、组件、各页面）
src/tools       工具的计算逻辑
src/client      浏览器端交互（导航、搜索、收藏、答题）
src/pages       各页面的入口脚本
src/styles      样式（基础、首页、内容、工具）
scripts         build-pages / gen-images / check / screenshots / serve-dist
public          静态资源、robots.txt、sitemap.xml、搜索索引
docs/screenshots  构建后的真实截图
.github/workflows/deploy.yml  GitHub Pages 自动部署
```

## 本地运行

```bash
npm install

npm run dev       # 开发服务器 http://localhost:5173/
npm run build     # 生成页面 + vite 打包到 dist/
npm run preview   # 预览 dist，地址 http://localhost:4180/moneywonder/
npm run check     # 校验 dist 中的站内链接与本地资源
npm run gen:images  # 重新生成全部 SVG 插画
node scripts/screenshots.mjs   # 需先开着 npm run preview
```

`npm run preview` 用 `scripts/serve-dist.mjs` 在 `/moneywonder/` 子目录下模拟 GitHub Pages；`vite preview` 不认这个子路径，会 404。

## 部署到 GitHub Pages

仓库已带 `.github/workflows/deploy.yml`：

1. 在仓库 **Settings → Pages → Source** 选择 **GitHub Actions**。
2. 推送到 `main` 分支，工作流会执行 `npm ci` → `npm run build` → `npm run check`，把 `dist/` 发布出去。

首次部署若在 *Configure Pages* 步骤报 `Get Pages site failed ... Not Found`，说明这个仓库还没启用 Pages：先完成第 1 步再重跑工作流。工作流里的 `enablement: true` 会尝试自动开启，但 `github.token` 通常没有创建站点的管理员权限；报 `Resource not accessible by integration` 时删掉该行即可，站点仍会用已启用的配置部署。

站点基路径写死在两处，仓库改名或改用户名时需要同步修改：

- `vite.config.js` 的 `base: '/moneywonder/'`
- `src/data/site.js` 的 `site.url`（同时影响 canonical、OG 图与 `public/sitemap.xml`）

`public/robots.txt` 里的 Sitemap 地址也需一并替换。

## 内容原则

- 不推荐任何金融产品，不提供投资建议。
- 储蓄与投资严格区分，假设收益只作为教学示例。
- 所有金额为虚拟数据，涉及真实金钱的决定建议与家长一起商量。
