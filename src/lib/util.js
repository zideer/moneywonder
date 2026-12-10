export function esc(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/** 页面深度 → 回到站点根目录的相对前缀 */
export function rootPrefix(depth = 0) {
  return depth > 0 ? '../'.repeat(depth) : ''
}

/** 把站点绝对路径（/topics/saving/）转成当前页可用的相对链接 */
export function toHref(path = '/', depth = 0) {
  if (!path.startsWith('/')) return path
  return rootPrefix(depth) + path.slice(1)
}

export function toAsset(relPath = '', depth = 0) {
  return rootPrefix(depth) + String(relPath).replace(/^\//, '')
}

export function formatNumber(value, digits = 0) {
  const number = Number(value)
  if (!Number.isFinite(number)) return '—'
  return number.toLocaleString('zh-CN', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  })
}

export function formatYuan(value, digits = 0) {
  return `${formatNumber(value, digits)} 元`
}

export function todayKey(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/** 稳定散列，用于按日期挑选每日内容 */
export function hashString(text = '') {
  let hash = 0
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) % 1000000007
  }
  return hash
}
