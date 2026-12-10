import '../client/base.js'
import '../styles/tools.css'
import { priceRounds, profitRounds, trapRounds } from '../data/products.js'

/**
 * 通用回合制小游戏
 */
function runGame(container, rounds, config) {
  let index = 0
  let score = 0
  let answered = false

  container.innerHTML = ''

  function paint() {
    if (index >= rounds.length) {
      const ratio = score / rounds.length
      const comment =
        ratio >= 0.85 ? '判断力很稳，可以去做更难的挑战了。' : ratio >= 0.5 ? '基础不错，把解析再看一遍会更牢。' : '没关系，先读几篇文章，再回来试一次。'
      container.innerHTML = `<div class="game-ui"><div class="game-done">
        <span class="chip chip--accent">完成</span>
        <strong>${score} / ${rounds.length}</strong>
        <p class="sim-hint">${comment}</p>
        <button type="button" class="btn btn--sm" data-restart>再玩一次</button>
      </div></div>`
      container.querySelector('[data-restart]').addEventListener('click', () => {
        index = 0
        score = 0
        answered = false
        paint()
      })
      return
    }

    const round = rounds[index]
    const options = config.options(round)
    const progress = ((index + (answered ? 1 : 0)) / rounds.length) * 100

    container.innerHTML = `<div class="game-ui">
      <div class="game-topbar">
        <span>第 ${index + 1} / ${rounds.length} 回合</span>
        <span class="game-progress"><i style="width:${progress}%"></i></span>
        <span>得分 ${score}</span>
      </div>
      <div class="game-card">
        <p class="game-prompt">${config.prompt(round)}</p>
        ${config.sub ? `<p class="game-sub">${config.sub(round)}</p>` : ''}
        <ul class="game-options"${options.length === 2 ? ' data-two="1"' : ''}>
          ${options
            .map(
              (option, optionIndex) =>
                `<li><button type="button" class="game-option" data-option="${optionIndex}" data-correct="${option.correct}">${config.option(option, round)}</button></li>`
            )
            .join('')}
        </ul>
        <div class="game-feedback" data-feedback hidden></div>
        <div class="game-actions">
          <span class="game-score">本回合得分：${score}</span>
          <button type="button" class="btn btn--sm" data-next hidden>${index === rounds.length - 1 ? '看总成绩' : '下一回合'}</button>
        </div>
      </div>
    </div>`

    const optionButtons = [...container.querySelectorAll('[data-option]')]
    const feedback = container.querySelector('[data-feedback]')
    const next = container.querySelector('[data-next]')

    optionButtons.forEach((button) => {
      button.addEventListener('click', () => {
        if (answered) return
        answered = true
        const correct = button.dataset.correct === 'true'
        if (correct) score += 1
        optionButtons.forEach((item) => {
          item.disabled = true
          if (item.dataset.correct === 'true') item.classList.add('is-correct')
        })
        if (!correct) button.classList.add('is-wrong')
        feedback.hidden = false
        feedback.innerHTML = `<strong>${correct ? '答对了。' : '再看一眼：'}</strong>${config.feedback(round)}`
        next.hidden = false
        next.focus({ preventScroll: true })
        container.querySelector('.game-score').textContent = `当前得分：${score}`
      })
    })

    next.addEventListener('click', () => {
      index += 1
      answered = false
      paint()
    })
  }

  paint()
}

/* 回合 1：单价比较 */
const priceApp = document.querySelector('[data-game="price"]')
if (priceApp) {
  runGame(
    priceApp,
    priceRounds,
    {
      prompt: (round) => `${round.title}：下面哪个选项的${round.unit}最低？`,
      sub: (round) => '先把总价除以数量，再比较单价。',
      options: (round) =>
        round.options.map((option, optionIndex) => ({
          label: option.label,
          spec: option.spec,
          correct: optionIndex === round.answer
        })),
      option: (option) =>
        `<span><strong>${option.label}</strong><small>${option.spec}</small></span><span>${option.correct ? '' : ''}</span>`,
      feedback: (round) => `${round.explain}`
    }
  )
}

/* 回合 2：消费陷阱识别 */
const trapApp = document.querySelector('[data-game="traps"]')
if (trapApp) {
  runGame(trapApp, trapRounds, {
    prompt: (round) => `“${round.quote}”`,
    sub: () => '判断标准：它是在提供信息，还是在制造压力、诱导你多买？',
    options: () => [
      { label: '这是陷阱', correct: true, text: '藏着诱导或压力' },
      { label: '正常介绍', correct: false, text: '信息透明，可核实' }
    ],
    option: (option) =>
      `<span><strong>${option.label}</strong><small>${option.text}</small></span><span></span>`,
    feedback: (round) => round.explain
  })
}

/* 回合 3：成本与利润 */
const profitApp = document.querySelector('[data-game="profit"]')
if (profitApp) {
  runGame(profitApp, profitRounds, {
    prompt: (round) => round.story,
    sub: (round) =>
      `收入 ${round.revenue} 元 · 总成本 ${round.cost} 元 —— 这笔生意赚钱了吗？利润是多少？`,
    options: (round) =>
      round.options.map((label, optionIndex) => ({
        label,
        correct: optionIndex === round.answer
      })),
    option: (option) => `<span>${option.label}</span><span></span>`,
    feedback: (round) => round.explain
  })
}
