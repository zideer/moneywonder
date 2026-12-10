/**
 * 构建产物校验：检查 dist 中所有页面里的站内链接与本地资源是否存在
 * 用法：node scripts/check.mjs
 */
import { readdir, readFile, stat } from 'node:fs/promises'
import { dirname, extname, join, normalize, resolve, sep } from 'node:path'

const DIST = resolve('dist')
const BASE = '/moneywonder'
const SKIP_PROTOCOL = /^(?:[a-z]+:|\/\/|#)/i

async function walk(dir, acc = []) {
  for (const name of await readdir(dir)) {
    const full = join(dir, name)
    const info = await stat(full)
    if (info.isDirectory()) await walk(full, acc)
    else acc.push(full)
  }
  return acc
}

async function exists(filePath) {
  try {
    return (await stat(filePath)).isFile()
  } catch {
    return false
  }
}

const files = await walk(DIST)
const pages = files.filter((file) => extname(file) === '.html')
const problems = []
const checked = new Set()

for (const page of pages) {
  const html = await readFile(page, 'utf8')
  const rel = page.slice(DIST.length).replace(/\\/g, '/')
  const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1])

  for (const raw of refs) {
    if (SKIP_PROTOCOL.test(raw) || raw.startsWith('data:')) continue
    let target = raw
    let root = dirname(page)
    if (target.startsWith(BASE)) {
      target = target.slice(BASE.length) || '/'
      root = DIST
    } else if (target.startsWith('/')) continue // 站外绝对路径，交给部署环境
    target = target.split('#')[0].split('?')[0]
    if (!target) continue

    let filePath
    if (target.endsWith('/')) filePath = join(root, normalize(target), 'index.html')
    else if (extname(target)) filePath = join(root, normalize(target))
    else filePath = join(root, normalize(target), 'index.html')

    const key = `${rel} -> ${target}`
    if (checked.has(key)) continue
    checked.add(key)
    if (!(await exists(filePath))) problems.push(`${rel} 引用缺失：${raw}`)
  }
}

const articles = files.filter((file) => file.includes(`${sep}articles${sep}`) && file.endsWith('index.html')).length
const images = files.filter((file) => file.includes(`${sep}assets${sep}`) && /\.(?:svg|png|webp)$/i.test(file)).length

console.log(`页面 ${pages.length} 个，文章 ${articles} 篇，图片 ${images} 张，检查链接 ${checked.size} 条`)

if (problems.length) {
  console.log(`\n发现 ${problems.length} 个问题：`)
  problems.forEach((problem) => console.log(` - ${problem}`))
  process.exitCode = 1
} else {
  console.log('\n✓ 站内链接与本地资源全部可访问')
}
