import { mkdirSync, writeFileSync, rmSync, existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { site } from '../src/data/site.js'
import { articles, articleBySlug, articlesOfTopic } from '../src/data/articles.js'
import { topics } from '../src/data/topics.js'
import { tools } from '../src/data/tools.js'
import { stories } from '../src/data/stories.js'
import { challenges } from '../src/data/challenges.js'
import { renderHomePage } from '../src/render/pages/home.js'
import { renderTopicPage } from '../src/render/pages/topic.js'
import { renderArticlePage } from '../src/render/article.js'
import { renderToolPage, renderToolsHubPage } from '../src/render/pages/tool.js'
import {
  renderAboutPage,
  renderChallengesPage,
  renderExplorePage,
  renderFavoritesPage,
  renderGamesPage,
  renderNotFoundPage,
  renderParentsPage,
  renderStoriesPage
} from '../src/render/pages/misc.js'

const root = resolve('.')
const isDev = process.argv.includes('--dev')

function write(relativePath, html) {
  const full = join(root, relativePath)
  mkdirSync(dirname(full), { recursive: true })
  writeFileSync(full, html, 'utf8')
}

const generatedDirs = [
  'topics',
  'articles',
  'tools',
  'challenges',
  'stories',
  'games',
  'explore',
  'favorites',
  'about',
  'for-parents'
]

for (const dir of generatedDirs) {
  const full = join(root, dir)
  if (existsSync(full)) rmSync(full, { recursive: true, force: true })
}

let pageCount = 0
const urls = []

/* 首页 */
write('index.html', renderHomePage())
pageCount += 1
urls.push('/')

/* 专题页 */
for (const topic of topics) {
  write(join('topics', topic.slug, 'index.html'), renderTopicPage(topic))
  pageCount += 1
  urls.push(`/topics/${topic.slug}/`)
}

/* 文章页 */
for (const topic of topics) {
  const list = articlesOfTopic(topic.slug)
  list.forEach((article, index) => {
    const prev = list[index - 1] || null
    const next = list[index + 1] || null
    write(
      join('articles', article.slug, 'index.html'),
      renderArticlePage(article, { depth: 2, prev, next })
    )
    pageCount += 1
    urls.push(`/articles/${article.slug}/`)
  })
}

/* 工具页 */
write(join('tools', 'index.html'), renderToolsHubPage())
pageCount += 1
urls.push('/tools/')
for (const tool of tools) {
  write(join('tools', tool.slug, 'index.html'), renderToolPage(tool.slug))
  pageCount += 1
  urls.push(`/tools/${tool.slug}/`)
}

/* 其他页面 */
const otherPages = [
  ['challenges', renderChallengesPage()],
  ['stories', renderStoriesPage()],
  ['games', renderGamesPage()],
  ['explore', renderExplorePage()],
  ['favorites', renderFavoritesPage()],
  ['about', renderAboutPage()],
  ['for-parents', renderParentsPage()]
]

for (const [slug, html] of otherPages) {
  write(join(slug, 'index.html'), html)
  pageCount += 1
  urls.push(`/${slug}/`)
}

write('404.html', renderNotFoundPage())
pageCount += 1

/* sitemap.xml */
if (!isDev) {
  const today = new Date().toISOString().slice(0, 10)
  const entries = urls
    .map((path) => `  <url><loc>${site.url}${path.replace(/^\//, '')}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')
  writeFileSync(
    join(root, 'public', 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
    'utf8'
  )
}

/* 站内搜索索引 */
const searchIndex = [
  ...articles.map((article) => ({
    type: '文章',
    title: article.title,
    subtitle: article.subtitle,
    href: `/articles/${article.slug}/`,
    topic: article.topic,
    level: article.level,
    keywords: [article.title, article.subtitle, ...article.keywords, ...article.goals].join(' ')
  })),
  ...topics.map((topic) => ({
    type: '专题',
    title: topic.name,
    subtitle: topic.tagline,
    href: `/topics/${topic.slug}/`,
    topic: topic.slug,
    keywords: [topic.name, topic.short, topic.tagline, topic.summary, ...topic.learn].join(' ')
  })),
  ...tools.map((tool) => ({
    type: '工具',
    title: tool.name,
    subtitle: tool.tagline,
    href: `/tools/${tool.slug}/`,
    keywords: [tool.name, tool.short, tool.summary, ...tool.points].join(' ')
  })),
  ...stories.map((story) => ({
    type: '故事',
    title: story.title,
    subtitle: story.subtitle,
    href: `/stories/#story-${story.slug}`,
    keywords: [story.title, story.subtitle, story.summary, story.era].join(' ')
  })),
  {
    type: '页面',
    title: '每日财商挑战',
    subtitle: `${challenges.length} 道财商题目`,
    href: '/challenges/',
    keywords: '每日挑战 题目 问答 测验 财商挑战'.split(' ').join(' ')
  },
  { type: '页面', title: '小游戏', subtitle: '价格比较 · 陷阱识别 · 利润练习', href: '/games/', keywords: '游戏 单价 陷阱 利润' },
  { type: '页面', title: '给家长的话', subtitle: '如何陪孩子学财商', href: '/for-parents/', keywords: '家长 亲子 零花钱' },
  { type: '页面', title: '关于我们', subtitle: '品牌理念与安全边界', href: '/about/', keywords: '关于 理念 安全' }
]

mkdirSync(join(root, 'public', 'data'), { recursive: true })
writeFileSync(join(root, 'public', 'data', 'search-index.json'), JSON.stringify(searchIndex), 'utf8')

/* 完整性检查 */
const missingAssets = []
function checkAsset(path) {
  if (!path || /^https?:/.test(path)) return
  const full = join(root, 'public', path)
  if (!existsSync(full)) missingAssets.push(path)
}

for (const article of articles) checkAsset(article.cover)
for (const topic of topics) checkAsset(topic.cover)
for (const tool of tools) checkAsset(tool.cover)
for (const story of stories) checkAsset(story.cover)

console.log(`✓ 生成 ${pageCount} 个页面，${articles.length} 篇文章，${topics.length} 个专题，${tools.length} 个工具`)
if (missingAssets.length) {
  console.warn(`! 缺失 ${missingAssets.length} 张图片：\n  ${[...new Set(missingAssets)].join('\n  ')}`)
} else {
  console.log('✓ 所有引用的本地图片均已存在')
}
