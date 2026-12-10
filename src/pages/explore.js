import '../client/base.js'

/* 全部文章：专题 / 难度 / 关键词筛选 */
const grid = document.querySelector('[data-explore-grid]')
const status = document.querySelector('[data-filter-status]')
const empty = document.querySelector('[data-explore-empty]')

if (grid) {
  const items = [...grid.querySelectorAll('.explore-item')]
  const state = { topic: 'all', level: 'all', q: '' }

  const topicChips = [...document.querySelectorAll('[data-filter-topic]')]
  const levelChips = [...document.querySelectorAll('[data-filter-level]')]
  const searchInput = document.querySelector('[data-filter-q]')

  const params = new URLSearchParams(window.location.search)
  if (params.get('topic')) state.topic = params.get('topic')
  if (params.get('level')) state.level = params.get('level')
  if (params.get('q')) state.q = params.get('q')

  if (searchInput && state.q) searchInput.value = state.q

  function syncChips() {
    topicChips.forEach((chip) => {
      const active = chip.dataset.filterTopic === state.topic
      chip.classList.toggle('is-active', active)
      chip.setAttribute('aria-pressed', String(active))
    })
    levelChips.forEach((chip) => {
      const active = chip.dataset.filterLevel === state.level
      chip.classList.toggle('is-active', active)
      chip.setAttribute('aria-pressed', String(active))
    })
  }

  function apply() {
    const query = state.q.trim().toLowerCase()
    let visible = 0
    items.forEach((item) => {
      const matchTopic = state.topic === 'all' || item.dataset.topic === state.topic
      const matchLevel = state.level === 'all' || item.dataset.level === state.level
      const matchQuery = !query || (item.dataset.keywords || '').toLowerCase().includes(query)
      const show = matchTopic && matchLevel && matchQuery
      item.hidden = !show
      if (show) visible += 1
    })

    if (status) status.textContent = `显示 ${visible} / ${items.length} 篇文章`
    if (empty) empty.hidden = visible !== 0

    const next = new URLSearchParams()
    if (state.topic !== 'all') next.set('topic', state.topic)
    if (state.level !== 'all') next.set('level', state.level)
    if (state.q) next.set('q', state.q)
    const queryString = next.toString()
    window.history.replaceState(null, '', queryString ? `?${queryString}` : window.location.pathname)
  }

  topicChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      state.topic = chip.dataset.filterTopic
      syncChips()
      apply()
    })
  })

  levelChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      state.level = chip.dataset.filterLevel
      syncChips()
      apply()
    })
  })

  searchInput?.addEventListener('input', () => {
    state.q = searchInput.value
    apply()
  })

  syncChips()
  apply()
}
