const PREFIX = 'moneywonder.v1.'

export const STORE_KEYS = {
  favorites: `${PREFIX}favorites`,
  quiz: `${PREFIX}quiz`,
  read: `${PREFIX}read`
}

export function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function getFavorites() {
  const list = readStore(STORE_KEYS.favorites, [])
  return Array.isArray(list) ? list : []
}

export function isFavorite(slug) {
  return getFavorites().includes(slug)
}

export function toggleFavorite(slug) {
  const list = getFavorites()
  const index = list.indexOf(slug)
  if (index >= 0) list.splice(index, 1)
  else list.unshift(slug)
  writeStore(STORE_KEYS.favorites, list)
  return list.includes(slug)
}

export function removeFavorite(slug) {
  writeStore(
    STORE_KEYS.favorites,
    getFavorites().filter((item) => item !== slug)
  )
}

export function getReadList() {
  const list = readStore(STORE_KEYS.read, [])
  return Array.isArray(list) ? list : []
}

export function markRead(slug) {
  const list = getReadList()
  if (list.includes(slug)) return list
  list.unshift(slug)
  writeStore(STORE_KEYS.read, list.slice(0, 200))
  return list
}

export function getQuizState() {
  const state = readStore(STORE_KEYS.quiz, {})
  return state && typeof state === 'object' ? state : {}
}

export function saveQuizResult(id, correct) {
  const state = getQuizState()
  const previous = state[id]
  state[id] = {
    correct: Boolean(correct),
    attempts: (previous?.attempts || 0) + 1,
    at: new Date().toISOString()
  }
  writeStore(STORE_KEYS.quiz, state)
  return state
}
