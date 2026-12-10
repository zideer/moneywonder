import { esc, toAsset, toHref } from '../lib/util.js'
import { topicBySlug } from '../data/topics.js'
import { relatedArticles } from '../data/articles.js'
import { icons } from '../components/icons.js'
import { articleCard, breadcrumb, disclaimer, levelChip, sectionHead } from './components.js'
import { pageShell } from './layout.js'

function anchorId(text, index) {
  return `sec-${index + 1}-${text.replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, '').slice(0, 12) || 'part'}`
}

function renderSection(section, index) {
  switch (section.type) {
    case 'h':
      return `<h2 id="${anchorId(section.text, index)}">${esc(section.text)}</h2>`
    case 'p':
      return `<p>${esc(section.text)}</p>`
    case 'list': {
      const items = section.items.map((item) => `<li>${esc(item)}</li>`).join('')
      return `<div class="body-block body-list">
        ${section.title ? `<h3>${esc(section.title)}</h3>` : ''}
        <ul>${items}</ul>
      </div>`
    }
    case 'steps': {
      const items = section.items.map((item) => `<li>${esc(item)}</li>`).join('')
      return `<ol class="steps">${items}</ol>`
    }
    case 'table': {
      const head = section.head.map((cell) => `<th scope="col">${esc(cell)}</th>`).join('')
      const rows = section.rows
        .map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`)
        .join('')
      return `<figure class="body-table">
        ${section.caption ? `<figcaption>${esc(section.caption)}</figcaption>` : ''}
        <div class="table-scroll"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>
      </figure>`
    }
    case 'formula': {
      const lines = section.lines.map((line) => `<code>${esc(line)}</code>`).join('')
      return `<div class="formula-card">${lines}</div>`
    }
    case 'quote':
      return `<blockquote class="body-quote"><p>${esc(section.text)}</p>${section.from ? `<cite>${esc(section.from)}</cite>` : ''}</blockquote>`
    case 'callout':
      return `<aside class="callout callout--${section.tone || 'note'}">
        ${section.title ? `<strong>${esc(section.title)}</strong>` : ''}
        <p>${esc(section.text)}</p>
      </aside>`
    default:
      return ''
  }
}

function numbersBlock(numbers) {
  if (!numbers) return ''
  const rows = numbers.rows
    .map((row) => `<li><span>${esc(row.label)}</span><strong class="num">${esc(row.value)}</strong></li>`)
    .join('')
  return `<section class="numbers-card">
    <div class="numbers-head">
      <span class="numbers-eyebrow">${icons.chart}算一算</span>
      <h2>${esc(numbers.title)}</h2>
      <p>${esc(numbers.text)}</p>
    </div>
    <ul class="numbers-list">${rows}</ul>
    ${numbers.note ? `<p class="numbers-note">${esc(numbers.note)}</p>` : ''}
  </section>`
}

function mistakesBlock(mistakes = []) {
  if (!mistakes.length) return ''
  const items = mistakes
    .map(
      (item) => `<div class="mistake-item">
        <p class="mistake-wrong"><span>常见误区</span>${esc(item.wrong)}</p>
        <p class="mistake-right"><span>更准确的理解</span>${esc(item.right)}</p>
      </div>`
    )
    .join('')
  return `<section class="article-section">
    <h2 id="mistakes">容易想错的地方</h2>
    <div class="mistakes">${items}</div>
  </section>`
}

function thinkBlock(think) {
  if (!think) return ''
  return `<section class="article-section think">
    <h2 id="think">想一想</h2>
    <div class="think-card">
      <p class="think-q">${esc(think.q)}</p>
      ${think.hint ? `<p class="think-hint">提示：${esc(think.hint)}</p>` : ''}
      <details>
        <summary>看完整解析 ${icons.chevron}</summary>
        <div class="think-answer"><p>${esc(think.answer)}</p></div>
      </details>
    </div>
  </section>`
}

function extendBlock(extend = [], depth = 0) {
  if (!extend.length) return ''
  const items = extend
    .map(
      (item) =>
        `<a href="${toHref(item.href, depth)}">${esc(item.label)} ${icons.arrow}</a>`
    )
    .join('')
  return `<section class="article-section extend">
    <h2 id="extend">继续探索</h2>
    <div class="extend-links">${items}</div>
  </section>`
}

function toc(article) {
  const headings = article.sections.filter((section) => section.type === 'h')
  const items = headings
    .map((section, index) => `<li><a href="#${anchorId(section.text, article.sections.indexOf(section))}">${esc(section.text)}</a></li>`)
    .join('')
  return `<nav class="toc" aria-label="本文目录">
    <h2>本文目录</h2>
    <ol>${items}<li><a href="#mistakes">容易想错的地方</a></li><li><a href="#think">想一想</a></li></ol>
  </nav>`
}

export function renderArticlePage(article, { depth = 2, prev = null, next = null } = {}) {
  const topic = topicBySlug[article.topic]
  const body = article.sections.map(renderSection).join('')
  const goals = article.goals.map((goal) => `<li>${icons.check}<span>${esc(goal)}</span></li>`).join('')

  const prevNext = `<nav class="article-pn" aria-label="同专题文章">
    ${prev ? `<a class="pn-card" href="${toHref(`/articles/${prev.slug}/`, depth)}"><small>上一篇</small><strong>${esc(prev.title)}</strong></a>` : '<span></span>'}
    ${next ? `<a class="pn-card pn-card--next" href="${toHref(`/articles/${next.slug}/`, depth)}"><small>下一篇</small><strong>${esc(next.title)}</strong></a>` : '<span></span>'}
  </nav>`

  const related = article.related || relatedArticles(article, 3)
  const relatedHtml = related.length
    ? `<section class="section related">
        ${sectionHead({ eyebrow: '继续阅读', title: '相关文章', desc: '换一个角度，把知识连成一张地图。', depth })}
        <div class="card-grid card-grid--3">${related.map((item) => articleCard(item, depth)).join('')}</div>
      </section>`
    : ''

  const content = `<div class="shell">
    ${breadcrumb([{ label: '首页', href: '/' }, { label: topic.name, href: `/topics/${topic.slug}/` }, { label: article.title }], depth)}
    <article class="article" style="--accent:${topic.accent};--tint:${topic.tint}">
      <header class="article-head">
        <div class="article-head-main">
          <p class="article-kicker">
            <a class="chip chip--accent" href="${toHref(`/topics/${topic.slug}/`, depth)}">${esc(topic.name)}</a>
            ${levelChip(article.level)}
            <span class="chip">${esc(article.grades)}</span>
            <span class="chip">${icons.clock}约 ${article.minutes} 分钟</span>
          </p>
          <h1>${esc(article.title)}</h1>
          <p class="article-sub">${esc(article.subtitle)}</p>
          <div class="article-actions">
            <button type="button" class="btn btn--soft btn--sm" data-fav="${article.slug}" aria-pressed="false">${icons.heart}<span data-fav-label>收藏本文</span></button>
            <a class="btn btn--ghost btn--sm" href="${toHref(`/topics/${topic.slug}/`, depth)}">回到${esc(topic.short)} ${icons.arrow}</a>
          </div>
        </div>
        <figure class="article-cover">
          <img src="${toAsset(article.cover, depth)}" alt="${esc(article.title)} 的插画" width="720" height="450" decoding="async">
        </figure>
      </header>

      <div class="article-layout">
        <aside class="article-aside">
          <div class="goals-card">
            <h2>读完你会明白</h2>
            <ul>${goals}</ul>
          </div>
          ${toc(article)}
          <div class="aside-note">
            <strong>学习标签</strong>
            <p>${article.keywords.map((word) => `<span class="chip">${esc(word)}</span>`).join(' ')}</p>
          </div>
        </aside>

        <div class="article-body">
          <p class="article-lead">${esc(article.opening)}</p>
          <div class="article-question">
            <span>生活中的问题</span>
            <p>${esc(article.question)}</p>
          </div>
          ${body}
          ${numbersBlock(article.numbers)}
          ${mistakesBlock(article.mistakes)}
          ${thinkBlock(article.think)}
          ${extendBlock(article.extend, depth)}
          ${disclaimer('本文为财商科普与教学示例，数字均为假设，不构成任何金融建议。')}
          ${prevNext}
        </div>
      </div>
    </article>
    ${relatedHtml}
  </div>`

  return pageShell({
    depth,
    path: `/articles/${article.slug}/`,
    title: `${article.title}｜${topic.name}`,
    description: `${article.subtitle} ${article.goals.join('；')}。适合${article.grades}，约 ${article.minutes} 分钟读完。`,
    script: '/src/pages/article.js',
    bodyClass: 'page-article',
    content,
    ogType: 'article',
    jsonLd: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.opening,
      inLanguage: 'zh-CN',
      isPartOf: { '@type': 'WebSite', name: 'MoneyWonder 少年财商启蒙馆' },
      about: article.keywords
    })
  })
}
