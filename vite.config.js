import { defineConfig } from 'vite'
import { existsSync, readdirSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

const PROJECT_ROOT = resolve('.')
const SKIP_DIRS = new Set(['node_modules', 'dist', '.git', '.github', 'src', 'public', 'docs', 'scripts'])

/** 收集所有生成的静态页面入口（多页面方案，保证 GitHub Pages 直接访问不 404） */
function collectHtmlEntries(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    const stat = statSync(full)
    if (stat.isDirectory()) {
      if (SKIP_DIRS.has(name)) continue
      collectHtmlEntries(full, acc)
    } else if (name === 'index.html' && dir !== PROJECT_ROOT) {
      acc.push(relative(PROJECT_ROOT, full).replace(/\\/g, '/'))
    }
  }
  return acc
}

export default defineConfig(({ command }) => {
  const entries = ['index.html', '404.html', ...collectHtmlEntries(PROJECT_ROOT)].filter((file) => existsSync(resolve(file)))
  return {
    base: command === 'build' ? '/moneywonder/' : '/',
    appType: 'mpa',
    server: { port: 5173, strictPort: false },
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      cssCodeSplit: true,
      target: 'es2019',
      rollupOptions: { input: entries }
    }
  }
})
