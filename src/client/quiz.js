import { getQuizState, saveQuizResult } from '../lib/storage.js'

/**
 * 为页面上所有 [data-quiz] 卡片绑定答题交互。
 * 结构约定：data-quiz / data-quiz-id / [data-option][data-correct] / [data-quiz-explain]
 */
export function initQuizzes(scope = document) {
  scope.querySelectorAll('[data-quiz]').forEach((card) => {
    const id = card.dataset.quizId
    const explain = card.querySelector('[data-quiz-explain]')
    const options = [...card.querySelectorAll('[data-option]')]

    options.forEach((button) => {
      button.addEventListener('click', () => {
        if (card.dataset.answered === '1') return
        card.dataset.answered = '1'
        const correct = button.dataset.correct === 'true'

        options.forEach((item) => {
          item.disabled = true
          if (item.dataset.correct === 'true') item.classList.add('is-correct')
        })
        if (!correct) button.classList.add('is-wrong')
        if (explain) explain.hidden = false

        saveQuizResult(id, correct)
        document.dispatchEvent(new CustomEvent('mw:quiz-answered', { detail: { id, correct } }))
      })
    })
  })
}

export function quizStats(total) {
  const state = getQuizState()
  const entries = Object.values(state)
  return {
    answered: entries.length,
    correct: entries.filter((item) => item && item.correct).length,
    total
  }
}
