import '../client/base.js'
import { initQuizzes, quizStats } from '../client/quiz.js'

initQuizzes()

const total = document.querySelectorAll('[data-question]').length
const text = document.querySelector('[data-progress-text]')

function updateProgress() {
  if (!text) return
  const { answered, correct } = quizStats(total)
  if (!answered) {
    text.textContent = '还没有开始今天的挑战'
    return
  }
  text.textContent = `已作答 ${answered} 题 · 答对 ${correct} 题 · 题目共 ${total} 道`
}

updateProgress()
document.addEventListener('mw:quiz-answered', updateProgress)
