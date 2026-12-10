import '../styles/base.css'
import '../styles/content.css'
import '../styles/home.css'
import { getFavorites, getReadList, isFavorite, toggleFavorite } from '../lib/storage.js'

const root = () => document.body.dataset.root || ''

let searchIndex = null
let searchPromise = null

function announce(message) {
  const live = document.querySelector('[data-live]')
  if (live) {
    live.textContent = ''
    window.setTimeout(() => {
      live.textContent = message
    }, 30)
  }
}

function updateFavBadges() {
  const count = getFavorites().length
  document.querySelectorAll('[data-fav-count]').forEach((node) => {
    node.textContent = String(count)
    node.hidden = count === 0
  })
}

/* ---------------- 移动端菜单 ---------------- */

function initMenu() {
  const toggle = document.querySelector('[data-menu-toggle]')
  const panel = document.querySelector('[data-mobile-nav]')
  if (!toggle || !panel) return

  const close = () => {
    panel.classList.remove('is-open')
    toggle.setAttribute('aria-expanded', 'false')
    toggle.setAttribute('aria-label', '打开导航菜单')
  }

  toggle.addEventListener('click', () => {
    const open = panel.classList.toggle('is-open')
    toggle.setAttribute('aria-expanded', String(open))
    toggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单')
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && panel.classList.contains('is-open')) {
      close()
      toggle.focus()
    }
  })

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1120 && panel.classList.contains('is-open')) close()
  })
}

/* ---------------- 站内搜索 ---------------- */

function loadIndex() {
  if (searchIndex) return Promise.resolve(searchIndex)
  if (searchPromise) return searchPromise
  searchPromise = fetch(`${root()}data/search-index.json`)
    .then((response) => {
      if (!response.ok) throw new Error('index failed')
      return response.json()
    })
    .then((data) => {
      searchIndex = Array.isArray(data) ? data : []
      return searchIndex
    })
    .catch(() => {
      searchIndex = []
      return searchIndex
    })
  return searchPromise
}

function scoreItem(item, query) {
  const title = (item.title || '').toLowerCase()
  const keywords = (item.keywords || '').toLowerCase()
  if (title.startsWith(query)) return 6
  if (title.includes(query)) return 4
  if (keywords.includes(query)) return 2
  return 0
}

function initSearch() {
  const layer = document.querySelector('[data-search]')
  const opener = document.querySelector('[data-search-open]')
  if (!layer || !opener) return

  const input = layer.querySelector('[data-search-input]')
  const results = layer.querySelector('[data-search-results]')
  const empty = layer.querySelector('[data-search-empty]')
  const closeBtn = layer.querySelector('[data-search-close]')
  const panel = layer.querySelector('.search-panel')

  const render = (items, query) => {
    results.innerHTML = items
      .map(
        (item) => `<li><a href="${root()}${item.href.replace(/^\//, '')}">
          <strong>${item.title}</strong>
          <span>${item.type} · ${item.subtitle || ''}</span>
        </a></li>`
      )
      .join('')
    empty.hidden = items.length > 0 || !query
    empty.textContent = query ? `没有找到与“${query}”相关的内容，换个词试试。` : '输入关键词开始搜索。'
  }

  const runSearch = () => {
    const query = input.value.trim().toLowerCase()
    if (!query) {
      results.innerHTML = ''
      empty.hidden = true
      return
    }
    loadIndex().then((index) => {
      const matches = index
        .map((item) => ({ item, score: scoreItem(item, query) }))
        .filter((entry) => entry.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 9)
        .map((entry) => entry.item)
      render(matches, query)
    })
  }

  const open = () => {
    layer.hidden = false
    document.body.style.overflow = 'hidden'
    window.setTimeout(() => input.focus(), 20)
    loadIndex().then(() => {
      if (!input.value) render([], '')
    })
  }

  const close = () => {
    layer.hidden = true
    document.body.style.overflow = ''
    opener.focus()
  }

  opener.addEventListener('click', open)
  closeBtn.addEventListener('click', close)
  layer.addEventListener('click', (event) => {
    if (event.target === layer) close()
  })

  input.addEventListener('input', runSearch)
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      const first = results.querySelector('a')
      if (first) first.click()
    }
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !layer.hidden) close()
    if ((event.key === 'k' || event.key === 'K') && (event.metaKey || event.ctrlKey)) {
      event.preventDefault()
      open()
    }
  })

  panel.addEventListener('click', (event) => event.stopPropagation())
}

/* ---------------- 收藏 ---------------- */

function initFavorites() {
  updateFavBadges()

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-fav]')
    if (!button) return
    event.preventDefault()
    const slug = button.dataset.fav
    const active = toggleFavorite(slug)
    button.setAttribute('aria-pressed', String(active))
    const label = button.querySelector('[data-fav-label]')
    if (label) label.textContent = active ? '已收藏' : '收藏本文'
    updateFavBadges()
    announce(active ? '已加入收藏' : '已取消收藏')
  })
}

/* ---------------- 阅读进度标记 ---------------- */

function initReadMarks() {
  const read = getReadList()
  if (!read.length) return
  document.querySelectorAll('[data-article-slug]').forEach((node) => {
    if (read.includes(node.dataset.articleSlug)) node.classList.add('is-read')
  })
}

/* ---------------- 滚动入场动画 ---------------- */

function initReveal() {
  const nodes = [...document.querySelectorAll('.reveal')]
  if (!nodes.length) return

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    nodes.forEach((node) => node.classList.add('is-in'))
    return
  }

  let pending = nodes
  nodes.forEach((node, index) => {
    node.style.transitionDelay = `${Math.min(index % 5, 4) * 60}ms`
  })

  const sweep = () => {
    if (!pending.length) return
    const limit = window.scrollY + window.innerHeight + 160
    pending = pending.filter((node) => {
      const top = node.getBoundingClientRect().top + window.scrollY
      if (top < limit) {
        node.classList.add('is-in')
        return false
      }
      return true
    })
  }

  let ticking = false
  const onScroll = () => {
    sweep()
    if (ticking) return
    ticking = true
    requestAnimationFrame(() => {
      sweep()
      ticking = false
    })
  }

  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  window.addEventListener('load', sweep)
  sweep()
  window.setTimeout(sweep, 400)
  window.setTimeout(sweep, 1200)
}

export function initBase() {
  document.documentElement.classList.add('js-ready')
  initMenu()
  initSearch()
  initFavorites()
  initReadMarks()
  initReveal()
  if (isFavorite(document.body.dataset.favSlug || '')) updateFavBadges()
}

initBase()
