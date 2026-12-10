import { esc, toAsset, toHref } from '../lib/util.js'
import { topicBySlug } from '../data/topics.js'
import { icons } from '../components/icons.js'

export const levelTone = {
  入门: 'green',
  进阶: 'orange',
  探索: 'plum'
}

export function levelChip(level, extra = '') {
  return `<span class="chip chip--level chip--${levelTone[level] || 'green'} ${extra}">${esc(level)}</span>`
}

export function articleCard(article, depth = 0, options = {}) {
  const topic = topicBySlug[article.topic]
  return `<article class="article-card reveal" style="--accent:${topic.accent}" data-article-slug="${article.slug}">
    <a class="article-card-media" href="${toHref(`/articles/${article.slug}/`, depth)}" aria-hidden="true" tabindex="-1">
      <img src="${toAsset(article.cover, depth)}" alt="" width="640" height="400" loading="lazy" decoding="async">
      ${levelChip(article.level, 'article-card-level')}
    </a>
    <div class="article-card-body">
      <p class="article-card-topic">${esc(topic.name)}</p>
      <h3><a href="${toHref(`/articles/${article.slug}/`, depth)}">${esc(article.title)}</a></h3>
      <p class="article-card-sub">${esc(article.subtitle)}</p>
      <p class="article-card-meta">${esc(article.grades)} · 约 ${article.minutes} 分钟${options.showGoal ? ` · ${esc(article.goals[0])}` : ''}</p>
    </div>
  </article>`
}

export function articleRow(article, depth = 0) {
  const topic = topicBySlug[article.topic]
  return `<a class="article-row" href="${toHref(`/articles/${article.slug}/`, depth)}" style="--accent:${topic.accent}" data-article-slug="${article.slug}">
    <span class="article-row-num num">${String(article.order).padStart(2, '0')}</span>
    <span class="article-row-main">
      <strong>${esc(article.title)}</strong>
      <small>${esc(article.subtitle)}</small>
    </span>
    ${levelChip(article.level)}
    ${icons.arrow}
  </a>`
}

export function topicCard(topic, depth = 0, options = {}) {
  const { size = 'm', index = 0 } = options
  const learn = (topic.learn || [])
    .slice(0, size === 'l' ? 4 : 2)
    .map((item) => `<li>${esc(item)}</li>`)
    .join('')
  return `<a class="topic-card topic-card--${size} reveal" href="${toHref(`/topics/${topic.slug}/`, depth)}" style="--accent:${topic.accent};--tint:${topic.tint}">
    <span class="topic-card-top">
      <span class="topic-letter num">${topic.letter}</span>
      <span class="topic-tagline">${esc(topic.tagline)}</span>
    </span>
    <h3>${esc(topic.name)}</h3>
    <p class="topic-summary">${esc(topic.summary)}</p>
    ${size === 'l' ? `<ul class="topic-learn">${learn}</ul>` : ''}
    <span class="topic-more">进入专题 ${icons.arrow}</span>
    <img class="topic-cover" src="${toAsset(topic.cover, depth)}" alt="" width="420" height="280" loading="lazy" decoding="async">
  </a>`
}

export function toolCard(tool, depth = 0, index = 0) {
  return `<a class="tool-card reveal" href="${toHref(`/tools/${tool.slug}/`, depth)}" style="--accent:${tool.accent}">
    <span class="tool-card-num num">${String(index + 1).padStart(2, '0')}</span>
    <img class="tool-card-cover" src="${toAsset(tool.cover, depth)}" alt="" width="360" height="240" loading="lazy" decoding="async">
    <div class="tool-card-body">
      <h3>${esc(tool.short)}</h3>
      <p>${esc(tool.tagline)}</p>
      <span class="tool-card-link">开始模拟 ${icons.arrow}</span>
    </div>
  </a>`
}

export function breadcrumb(items, depth = 0) {
  const parts = items
    .map((item, i) => {
      const last = i === items.length - 1
      if (item.href && !last) {
        return `<li><a href="${toHref(item.href, depth)}">${esc(item.label)}</a></li>`
      }
      return `<li${last ? ' aria-current="page"' : ''}>${esc(item.label)}</li>`
    })
    .join('')
  return `<nav class="breadcrumb" aria-label="面包屑"><ol>${parts}</ol></nav>`
}

export function sectionHead({ eyebrow, title, desc, href, linkLabel = '查看全部', depth = 0 }) {
  return `<div class="section-head">
    <div class="section-title">
      ${eyebrow ? `<span class="eyebrow">${esc(eyebrow)}</span>` : ''}
      <h2>${esc(title)}</h2>
      ${desc ? `<p>${esc(desc)}</p>` : ''}
    </div>
    ${href ? `<a class="link-arrow" href="${toHref(href, depth)}">${esc(linkLabel)} ${icons.arrow}</a>` : ''}
  </div>`
}

export function disclaimer(text = '本页所有金额均为虚拟教学数据，不涉及真实交易；涉及真实金钱的决定，请与家长商量。') {
  return `<p class="disclaimer">${icons.info}<span>${esc(text)}</span></p>`
}
