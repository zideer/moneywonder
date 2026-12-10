import '../client/base.js'
import { getFavorites, isFavorite, markRead } from '../lib/storage.js'

const slug = (document.body.dataset.page || '').split('/')[2] || ''
const favButton = document.querySelector('[data-fav]')

if (slug) markRead(slug)

if (favButton) {
  const active = isFavorite(favButton.dataset.fav)
  favButton.setAttribute('aria-pressed', String(active))
  const label = favButton.querySelector('[data-fav-label]')
  if (label) label.textContent = active ? '已收藏' : '收藏本文'
  document.body.dataset.favSlug = favButton.dataset.fav
  if (getFavorites().length) {
    document.querySelectorAll('[data-fav-count]').forEach((node) => {
      node.textContent = String(getFavorites().length)
      node.hidden = false
    })
  }
}

/* 阅读进度条 */
const bar = document.createElement('div')
bar.className = 'reading-progress'
bar.setAttribute('aria-hidden', 'true')
bar.innerHTML = '<i></i>'
document.body.appendChild(bar)
const fill = bar.querySelector('i')
const articleBody = document.querySelector('.article-body')

function updateProgress() {
  if (!articleBody) return
  const rect = articleBody.getBoundingClientRect()
  const start = window.scrollY + rect.top
  const total = rect.height - window.innerHeight * 0.5
  const current = window.scrollY - start + window.innerHeight * 0.25
  const ratio = Math.min(1, Math.max(0, current / Math.max(total, 1)))
  fill.style.width = `${(ratio * 100).toFixed(2)}%`
}

let ticking = false
window.addEventListener(
  'scroll',
  () => {
    if (ticking) return
    ticking = true
    requestAnimationFrame(() => {
      updateProgress()
      ticking = false
    })
  },
  { passive: true }
)
updateProgress()

/* 目录高亮 */
const tocLinks = [...document.querySelectorAll('.toc a[href^="#"]')]
const headings = tocLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean)

if (headings.length && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        tocLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'true')
          else link.removeAttribute('aria-current')
        })
      })
    },
    { rootMargin: '-25% 0px -65% 0px' }
  )
  headings.forEach((heading) => observer.observe(heading))
}
