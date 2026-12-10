import '../client/base.js'
import { initQuizzes } from '../client/quiz.js'
import { hashString, todayKey } from '../lib/util.js'

initQuizzes()

/* 今日财商发现：按日期轮换，可换一条 */
const dataNode = document.querySelector('[data-daily-data]')
const section = document.querySelector('[data-daily]')

if (dataNode && section) {
  let list = []
  try {
    list = JSON.parse(dataNode.textContent)
  } catch {
    list = []
  }

  const main = section.querySelector('[data-daily-main]')
  const question = section.querySelector('.daily-question')
  const subs = section.querySelector('.daily-sub')
  const link = section.querySelector('[data-daily-link]')
  const button = section.querySelector('[data-daily-btn]')
  const dateLabel = section.querySelector('[data-daily-date]')
  const shuffle = section.querySelector('[data-daily-shuffle]')

  const today = new Date()
  if (dateLabel) {
    dateLabel.textContent = `${today.getFullYear()} / ${String(today.getMonth() + 1).padStart(2, '0')} / ${String(
      today.getDate()
    ).padStart(2, '0')}`
  }

  const render = (item) => {
    if (!item) return
    const href = `${document.body.dataset.root || ''}articles/${item.slug}/`
    if (question) question.textContent = item.question
    if (subs) subs.textContent = `${item.subtitle} · ${item.grades} · 约 ${item.minutes} 分钟`
    if (main) {
      const titleLink = main.querySelector('h2 a')
      if (titleLink) {
        titleLink.textContent = item.title
        titleLink.href = href
      }
    }
    if (link) link.href = href
    if (button) button.href = href
    section.dataset.dailySlug = item.slug
  }

  if (list.length) {
    render(list[hashString(`${todayKey()}-daily`) % list.length])
  }

  if (shuffle && list.length > 1) {
    shuffle.addEventListener('click', () => {
      const current = section.dataset.dailySlug
      const pool = list.filter((item) => item.slug !== current)
      const next = pool[Math.floor(Math.random() * pool.length)]
      render(next)
      shuffle.blur()
    })
  }
}
