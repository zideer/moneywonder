/**
 * 本地预览 dist（模拟 GitHub Pages 子目录 /moneywonder/）
 * 用法：node scripts/serve-dist.mjs [port]
 */
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize, resolve } from 'node:path'

const DIST = resolve('dist')
const PORT = Number(process.argv[2] || 4180)
const BASE = '/moneywonder'

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
}

const server = createServer(async (req, res) => {
  const url = decodeURIComponent((req.url || '/').split('?')[0])
  if (!url.startsWith(BASE)) {
    res.writeHead(301, { Location: `${BASE}/` })
    res.end()
    return
  }

  let target = url.slice(BASE.length) || '/'
  if (target.endsWith('/')) target += 'index.html'
  const filePath = join(DIST, normalize(target).replace(/^(\.\.[/\\])+/, ''))

  try {
    const info = await stat(filePath)
    if (info.isDirectory()) throw new Error('directory')
    const data = await readFile(filePath)
    res.writeHead(200, {
      'Content-Type': types[extname(filePath)] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    })
    res.end(data)
  } catch {
    try {
      const notFound = await readFile(join(DIST, '404.html'))
      res.writeHead(404, { 'Content-Type': types['.html'] })
      res.end(notFound)
    } catch {
      res.writeHead(404, { 'Content-Type': types['.txt'] })
      res.end('404 Not Found')
    }
  }
})

server.listen(PORT, () => {
  console.log(`Preview: http://localhost:${PORT}${BASE}/`)
})
