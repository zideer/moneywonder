import { moreLinks, nav, site } from '../data/site.js'
import { topics } from '../data/topics.js'
import { toAsset, toHref } from '../lib/util.js'
import { icons } from '../components/icons.js'

const logoMark = `<svg class="brand-mark" viewBox="0 0 44 44" role="img" aria-label="MoneyWonder 标志">
  <rect x="1" y="1" width="42" height="42" rx="13" fill="#1E6A4D"/>
  <path d="M9 23.5 22 12l13 11.5" fill="none" stroke="#F8E3A8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="22" cy="28" r="8.4" fill="#F5C64F"/>
  <circle cx="22" cy="28" r="8.4" fill="none" stroke="#C9A227" stroke-width="1.4"/>
  <path d="M22 23v10M25.4 25.2h-4.4a2 2 0 0 0 0 4h2.4a2 2 0 0 1 0 4h-4.6" fill="none" stroke="#8A6210" stroke-width="1.8" stroke-linecap="round"/>
</svg>`

function isCurrent(path, href) {
  if (href === '/') return path === '/'
  return path === href || path.startsWith(href)
}

function primaryNav(depth, path) {
  const items = nav
    .map((item) => {
      const current = isCurrent(path, item.href)
      return `<li><a href="${toHref(item.href, depth)}"${current ? ' aria-current="page"' : ''}>${item.label}</a></li>`
    })
    .join('')
  return `<nav class="primary-nav" aria-label="主导航"><ul>${items}</ul></nav>`
}

function mobileNav(depth, path) {
  const topicLinks = topics
    .map(
      (topic) =>
        `<a href="${toHref(`/topics/${topic.slug}/`, depth)}"${isCurrent(path, `/topics/${topic.slug}/`) ? ' aria-current="page"' : ''}>${topic.name}</a>`
    )
    .join('')

  const toolLinks = [
    ['/tools/budget/', '零花钱预算'],
    ['/tools/savings/', '梦想储蓄'],
    ['/tools/business-simulator/', '小店经营'],
    ['/tools/supply-demand/', '供需市场'],
    ['/tools/shopping-challenge/', '购物挑战']
  ]
    .map(
      ([href, label]) =>
        `<a href="${toHref(href, depth)}"${isCurrent(path, href) ? ' aria-current="page"' : ''}>${label}</a>`
    )
    .join('')

  const otherLinks = [
    ['/challenges/', '每日财商挑战'],
    ['/stories/', '财富故事馆'],
    ['/games/', '小游戏'],
    ['/explore/', '全部文章'],
    ['/favorites/', '我的收藏'],
    ['/about/', '关于我们'],
    ['/for-parents/', '给家长的话']
  ]
    .map(
      ([href, label]) =>
        `<a href="${toHref(href, depth)}"${isCurrent(path, href) ? ' aria-current="page"' : ''}>${label}</a>`
    )
    .join('')

  return `<div class="mobile-nav" id="mobile-nav" data-mobile-nav>
    <div class="mobile-nav-inner">
      <div><h2>八大探索世界</h2><ul>${topicLinks}</ul></div>
      <div><h2>互动工具</h2><ul>${toolLinks}</ul></div>
      <div><h2>更多</h2><ul>${otherLinks}</ul></div>
    </div>
  </div>`
}

function searchLayer(depth) {
  return `<div class="search-layer" data-search hidden>
    <div class="search-panel" role="dialog" aria-modal="true" aria-label="站内搜索">
      <div class="search-bar">
        ${icons.search}
        <input type="search" data-search-input placeholder="搜索文章、专题或工具…" autocomplete="off" aria-label="搜索关键词">
        <button type="button" class="icon-btn" data-search-close aria-label="关闭搜索">${icons.close}</button>
      </div>
      <p class="search-hint">试试“利息”“打折”“稀缺”，或直接输入专题名称。</p>
      <ul class="search-results" data-search-results></ul>
      <p class="search-empty" data-search-empty hidden>没有找到相关内容，换个关键词试试。</p>
    </div>
  </div>`
}

function footer(depth) {
  const topicLinks = topics
    .slice(0, 4)
    .map((topic) => `<li><a href="${toHref(`/topics/${topic.slug}/`, depth)}">${topic.name}</a></li>`)
    .join('')
  const topicLinks2 = topics
    .slice(4)
    .map((topic) => `<li><a href="${toHref(`/topics/${topic.slug}/`, depth)}">${topic.name}</a></li>`)
    .join('')
  const toolLinks = [
    ['/tools/budget/', '零花钱预算管理器'],
    ['/tools/savings/', '梦想储蓄计算器'],
    ['/tools/business-simulator/', '我的第一家小店'],
    ['/tools/supply-demand/', '神奇的供需市场'],
    ['/tools/shopping-challenge/', '购物选择挑战']
  ]
    .map(([href, label]) => `<li><a href="${toHref(href, depth)}">${label}</a></li>`)
    .join('')

  return `<footer class="site-footer">
    <div class="shell">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="brand" href="${toHref('/', depth)}">
            ${logoMark}
            <span class="brand-text"><strong>MoneyWonder</strong><small>少年财商启蒙馆</small></span>
          </a>
          <p>一座可以探索的儿童金融与经济知识博物馆。用故事、插画和互动模拟，帮孩子理解金钱的由来、价值与社会作用。</p>
          <p class="footer-slogan">懂得金钱，更懂得生活。</p>
        </div>
        <div class="footer-col">
          <h2>探索世界</h2>
          <ul>${topicLinks}</ul>
        </div>
        <div class="footer-col">
          <h2>更多专题</h2>
          <ul>${topicLinks2}<li><a href="${toHref('/explore/', depth)}">全部文章</a></li></ul>
        </div>
        <div class="footer-col">
          <h2>工具与说明</h2>
          <ul>${toolLinks}</ul>
        </div>
      </div>
      <div class="footer-note">
        <p>本网站为儿童财商教育科普项目，所有金额均为虚拟示例，不推荐任何金融产品，不提供投资建议，不收集儿童个人金融信息。真实金钱决定请与家长商量。</p>
        <p>© ${site.builtYear} MoneyWonder · 少年财商启蒙馆</p>
      </div>
    </div>
  </footer>`
}

function tabbar(depth, path) {
  const items = [
    ['/', '首页', icons.compass],
    ['/explore/', '探索', icons.book],
    ['/tools/', '工具', icons.tool],
    ['/challenges/', '挑战', icons.trophy],
    ['/favorites/', '收藏', icons.heart]
  ]
    .map(
      ([href, label, icon]) =>
        `<li><a href="${toHref(href, depth)}"${isCurrent(path, href) ? ' aria-current="page"' : ''}>${icon}<span>${label}</span></a></li>`
    )
    .join('')
  return `<nav class="tabbar" aria-label="快捷导航"><ul>${items}</ul></nav>`
}

export function pageShell({
  depth = 0,
  path = '/',
  title,
  description,
  script,
  bodyClass = '',
  content = '',
  extraHead = '',
  ogType = 'website',
  jsonLd = ''
}) {
  const canonical = `${site.url}${path.replace(/^\//, '')}`
  const fullTitle = title.includes('MoneyWonder') ? title : `${title} · MoneyWonder 少年财商启蒙馆`
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${fullTitle}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" href="${toAsset('favicon.svg', depth)}" type="image/svg+xml">
  <meta name="theme-color" content="#fffdf9">
  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="MoneyWonder 少年财商启蒙馆">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${site.url}assets/images/hero/town.svg">
  <meta property="og:locale" content="zh_CN">
  <meta name="twitter:card" content="summary_large_image">
  <script type="module" src="${script}"></script>
  ${extraHead}
  ${jsonLd ? `<script type="application/ld+json">${jsonLd}</script>` : ''}
</head>
<body class="${bodyClass}" data-root="${'../'.repeat(depth)}" data-page="${path}">
  <a class="skip-link" href="#main">跳到主要内容</a>
  <header class="site-header">
    <div class="shell header-inner">
      <a class="brand" href="${toHref('/', depth)}">
        ${logoMark}
        <span class="brand-text"><strong>MoneyWonder</strong><small>少年财商启蒙馆</small></span>
      </a>
      ${primaryNav(depth, path)}
      <div class="header-actions">
        <button type="button" class="icon-btn" data-search-open aria-label="搜索全站内容" aria-haspopup="dialog">${icons.search}</button>
        <a class="icon-btn" href="${toHref('/favorites/', depth)}" aria-label="我的收藏">${icons.heart}<span class="fav-count" data-fav-count hidden>0</span></a>
        <button type="button" class="icon-btn menu-btn" data-menu-toggle aria-label="打开导航菜单" aria-expanded="false" aria-controls="mobile-nav">${icons.menu}</button>
      </div>
    </div>
    ${mobileNav(depth, path)}
  </header>
  <main id="main" class="page-main">${content}</main>
  ${footer(depth)}
  ${tabbar(depth, path)}
  ${searchLayer(depth)}
  <div class="visually-hidden" aria-live="polite" data-live></div>
</body>
</html>
`
}
