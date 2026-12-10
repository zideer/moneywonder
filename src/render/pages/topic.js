import { articlesOfTopic } from '../../data/articles.js'
import { topics, topicBySlug } from '../../data/topics.js'
import { tools } from '../../data/tools.js'
import { esc, toAsset, toHref } from '../../lib/util.js'
import { icons } from '../../components/icons.js'
import { articleRow, breadcrumb, levelChip, sectionHead, topicCard } from '../components.js'
import { pageShell } from '../layout.js'

const topicTools = {
  'money-history': ['/tools/shopping-challenge/'],
  saving: ['/tools/savings/', '/tools/budget/'],
  consumption: ['/tools/shopping-challenge/'],
  budget: ['/tools/budget/', '/tools/savings/'],
  business: ['/tools/business-simulator/'],
  economics: ['/tools/supply-demand/'],
  banking: ['/tools/savings/'],
  'life-values': ['/tools/savings/']
}

export function renderTopicPage(topic) {
  const list = articlesOfTopic(topic.slug)
  const start = list.find((item) => item.slug === topic.start) || list[0]
  const others = topics.filter((item) => item.slug !== topic.slug).slice(0, 3)
  const relatedTools = (topicTools[topic.slug] || [])
    .map((href) => tools.find((tool) => href === `/tools/${tool.slug}/`))
    .filter(Boolean)

  const rows = list.map((item, index) => articleRow({ ...item, order: index + 1 }, 2)).join('')
  const keywords = [...new Set(list.flatMap((item) => item.keywords))].slice(0, 10)

  const content = `<div class="shell">${breadcrumb([{ label: '首页', href: '/' }, { label: '探索世界', href: '/explore/' }, { label: topic.name }], 2)}</div>
  <header class="topic-hero" style="--accent:${topic.accent};--tint:${topic.tint}">
    <div class="shell topic-hero-inner">
      <div class="topic-hero-copy">
        <p class="topic-index"><span class="num">${topic.letter}</span> / 8 个探索世界</p>
        <h1>${esc(topic.name)}</h1>
        <p class="topic-tagline">${esc(topic.tagline)}</p>
        <p class="topic-lead">${esc(topic.intro[0])}</p>
        <p class="topic-lead topic-lead--soft">${esc(topic.intro[1])}</p>
        <div class="topic-actions">
          <a class="btn" href="${toHref(`/articles/${start.slug}/`, 2)}">从《${esc(start.title)}》开始 ${icons.arrow}</a>
          ${relatedTools.length ? `<a class="btn btn--ghost" href="${toHref(`/tools/${relatedTools[0].slug}/`, 2)}">配套模拟器</a>` : ''}
        </div>
        <ul class="topic-meta">
          <li><strong class="num">${list.length}</strong><span>篇文章</span></li>
          <li><strong class="num">${new Set(list.map((item) => item.level)).size}</strong><span>个难度层次</span></li>
          <li><strong>1—6</strong><span>年级覆盖</span></li>
        </ul>
      </div>
      <figure class="topic-hero-figure">
        <img src="${toAsset(topic.cover, 2)}" alt="${esc(topic.name)}专题插画" width="560" height="380" fetchpriority="high">
        <figcaption>${esc(topic.short)}</figcaption>
      </figure>
    </div>
  </header>

  <div class="shell topic-body">
    <section class="topic-main">
      <div class="section-head section-head--tight">
        <div class="section-title">
          <span class="eyebrow">Reading Path</span>
          <h2>按顺序读，或挑一篇开始</h2>
          <p>每篇都有开场故事、生活案例、数字练习和思考题，可以独立阅读，也可以顺着读成一个完整的知识地图。</p>
        </div>
      </div>
      <div class="article-rows">${rows}</div>
    </section>

    <aside class="topic-side">
      <div class="side-card">
        <h2>你会学到</h2>
        <ul class="check-list">${topic.learn.map((item) => `<li>${icons.check}<span>${esc(item)}</span></li>`).join('')}</ul>
      </div>
      <div class="side-card">
        <h2>知识关键词</h2>
        <div class="keyword-cloud">${keywords.map((word) => `<span class="chip">${esc(word)}</span>`).join('')}</div>
      </div>
      ${relatedTools.length
        ? `<div class="side-card side-card--tools">
            <h2>动手试试</h2>
            ${relatedTools
              .map(
                (tool) => `<a class="side-tool" href="${toHref(`/tools/${tool.slug}/`, 2)}" style="--accent:${tool.accent}">
                  <img src="${toAsset(tool.cover, 2)}" alt="" width="160" height="110" loading="lazy">
                  <span><strong>${esc(tool.short)}</strong><small>${esc(tool.tagline)}</small></span>
                </a>`
              )
              .join('')}
          </div>`
        : ''}
      <div class="side-card side-card--note">
        <h2>难度说明</h2>
        <p>${levelChip('入门')} 适合 1—2 年级，家长可陪读</p>
        <p>${levelChip('进阶')} 适合 3—4 年级，可独立阅读</p>
        <p>${levelChip('探索')} 适合 5—6 年级，含更多计算与辨析</p>
      </div>
    </aside>
  </div>

  <section class="section more-topics">
    <div class="shell">
      ${sectionHead({ eyebrow: 'Keep Exploring', title: '换一个世界看看', depth: 2, href: '/explore/', linkLabel: '全部专题' })}
      <div class="topic-mini-grid">${others.map((item) => topicCard(item, 2, { size: 'm' })).join('')}</div>
    </div>
  </section>`

  return pageShell({
    depth: 2,
    path: `/topics/${topic.slug}/`,
    title: `${topic.name}｜${topic.tagline}`,
    description: `${topic.summary} 共 ${list.length} 篇原创中文文章，适合小学 1—6 年级。`,
    script: '/src/pages/topic.js',
    bodyClass: `page-topic page-topic--${topic.slug}`,
    content,
    jsonLd: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: topic.name,
      description: topic.summary,
      inLanguage: 'zh-CN',
      hasPart: list.map((item) => ({
        '@type': 'Article',
        headline: item.title,
        url: `https://zideer.github.io/moneywonder/articles/${item.slug}/`
      }))
    })
  })
}

export const topicPageMeta = topics.map((topic) => ({ path: `/topics/${topic.slug}/`, topic: topicBySlug[topic.slug] }))
