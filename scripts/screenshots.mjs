/**
 * 用真实 Chromium 截取构建后的网站页面
 * 用法：node scripts/screenshots.mjs
 */
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'

const BASE = process.env.MW_PREVIEW || 'http://localhost:4180/moneywonder'
const OUT = resolve('docs', 'screenshots')
mkdirSync(OUT, { recursive: true })

const shots = [
  { name: 'homepage-desktop', path: '/', width: 1440, height: 960 },
  { name: 'homepage-full', path: '/', width: 1440, height: 960, fullPage: true },
  { name: 'homepage-mobile', path: '/', width: 390, height: 844, mobile: true },
  { name: 'homepage-mobile-full', path: '/', width: 390, height: 844, mobile: true, fullPage: true },
  { name: 'topic-saving', path: '/topics/saving/', width: 1440, height: 980 },
  { name: 'article-detail', path: '/articles/barter-start/', width: 1440, height: 1050 },
  { name: 'article-mobile', path: '/articles/barter-start/', width: 390, height: 844, mobile: true },
  { name: 'budget-tool', path: '/tools/budget/', width: 1440, height: 1000, scrollTo: '.tool-stage' },
  { name: 'savings-tool', path: '/tools/savings/', width: 1440, height: 1000, scrollTo: '.tool-stage' },
  { name: 'business-simulator', path: '/tools/business-simulator/', width: 1440, height: 1050, scrollTo: '.tool-stage' },
  { name: 'supply-demand', path: '/tools/supply-demand/', width: 1440, height: 1050, scrollTo: '.tool-stage' },
  { name: 'shopping-challenge', path: '/tools/shopping-challenge/', width: 1440, height: 1050, scrollTo: '.tool-stage' },
  { name: 'explore', path: '/explore/', width: 1440, height: 1000 },
  { name: 'challenges', path: '/challenges/', width: 1440, height: 1000 },
  { name: 'stories', path: '/stories/', width: 1440, height: 1000 },
  { name: 'tools-hub', path: '/tools/', width: 1440, height: 1000 },
  { name: 'notfound', path: '/404-demo/', width: 1440, height: 900, expect404: true }
]

const browser = await chromium.launch()
const issues = []

for (const shot of shots) {
  const context = await browser.newContext({
    viewport: { width: shot.width, height: shot.height },
    deviceScaleFactor: 1,
    isMobile: Boolean(shot.mobile),
    hasTouch: Boolean(shot.mobile),
    locale: 'zh-CN'
  })
  const page = await context.newPage()

  page.on('console', (message) => {
    if (shot.expect404) return
    if (message.type() === 'error') issues.push(`[${shot.name}] console: ${message.text()}`)
  })
  page.on('pageerror', (error) => issues.push(`[${shot.name}] pageerror: ${error.message}`))
  page.on('requestfailed', (request) => {
    if (shot.expect404) return
    const failure = request.failure()?.errorText || ''
    if (!failure.includes('ERR_ABORTED')) issues.push(`[${shot.name}] request failed: ${request.url()} ${failure}`)
  })

  await page.goto(`${BASE}${shot.path}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(400)

  // 触发滚动入场动画后再回到目标位置
  await page.addStyleTag({ content: 'html{scroll-behavior:auto !important}' })
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.8
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((resolve) => setTimeout(resolve, 90))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(900)

  if (shot.scrollTo) {
    const offset = await page.evaluate((selector) => {
      const el = document.querySelector(selector)
      return el ? el.getBoundingClientRect().top + window.scrollY - 88 : 0
    }, shot.scrollTo)
    await page.evaluate((y) => window.scrollTo(0, y), offset)
  }

  await page.waitForTimeout(350)
  await page.screenshot({ path: join(OUT, `${shot.name}.png`), fullPage: Boolean(shot.fullPage) })
  console.log(`✓ ${shot.name}.png`)

  await context.close()
}

await browser.close()

if (issues.length) {
  console.log(`\n发现 ${issues.length} 个前端问题：`)
  issues.forEach((issue) => console.log(` - ${issue}`))
} else {
  console.log('\n✓ 所有页面无控制台错误与失败请求')
}
