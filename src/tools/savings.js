import { formatNumber } from '../lib/util.js'

const STATE = { target: 300, current: 50, weekly: 20 }

function template() {
  return `<div class="sim">
    <div class="sim-form">
      <div class="sim-field">
        <div class="sim-field-head"><label for="save-target">目标金额</label><output data-out="target">300 元</output></div>
        <div class="sim-controls">
          <input class="sim-range" id="save-target" type="range" min="0" max="2000" step="10" value="300" data-range="target">
          <input class="sim-number" type="number" min="0" max="99999" step="10" value="300" data-number="target" aria-label="目标金额">
        </div>
      </div>
      <div class="sim-field">
        <div class="sim-field-head"><label for="save-current">已经存了多少</label><output data-out="current">50 元</output></div>
        <div class="sim-controls">
          <input class="sim-range" id="save-current" type="range" min="0" max="2000" step="5" value="50" data-range="current">
          <input class="sim-number" type="number" min="0" max="99999" step="5" value="50" data-number="current" aria-label="已有金额">
        </div>
      </div>
      <div class="sim-field">
        <div class="sim-field-head"><label for="save-weekly">每周能存下</label><output data-out="weekly">20 元</output></div>
        <div class="sim-controls">
          <input class="sim-range" id="save-weekly" type="range" min="0" max="500" step="5" value="20" data-range="weekly">
          <input class="sim-number" type="number" min="0" max="9999" step="5" value="20" data-number="weekly" aria-label="每周储蓄额">
        </div>
      </div>
      <p class="sim-hint">这里不计算任何利息或投资收益，只做最简单的“金额 ÷ 每周储蓄”计划。</p>
    </div>
    <div class="sim-result">
      <div class="sim-big"><span>需要</span><strong data-weeks>—</strong><small data-weeks-unit>周</small></div>
      <div class="progress-track" aria-hidden="true"><div class="progress-fill" data-progress style="width:0%"></div></div>
      <p class="sim-hint" data-progress-label>—</p>
      <div class="plan-compare" data-compare></div>
      <p class="sim-verdict" data-verdict><span data-verdict-text></span></p>
      <p class="sim-note">买之前再看一眼：这个东西一个月后还会让你开心吗？如果会，这个计划就值得坚持。</p>
    </div>
  </div>`
}

export function mountSavings(root) {
  root.innerHTML = template()
  const q = (selector) => root.querySelector(selector)

  const state = { ...STATE }

  const setInput = (key, value) => {
    state[key] = Math.max(0, Math.round(value))
    q(`[data-range="${key}"]`).value = String(Math.min(state[key], Number(q(`[data-range="${key}"]`).max)))
    q(`[data-number="${key}"]`).value = String(state[key])
    q(`[data-out="${key}"]`).textContent = `${formatNumber(state[key])} 元`
  }

  function planFor(weekly) {
    if (state.current >= state.target) return 0
    if (weekly <= 0) return Infinity
    return Math.ceil((state.target - state.current) / weekly)
  }

  function render() {
    const weeks = planFor(state.weekly)
    const weeksNode = q('[data-weeks]')
    const unit = q('[data-weeks-unit]')
    const progress = q('[data-progress]')
    const label = q('[data-progress-label]')
    const verdict = q('[data-verdict]')
    const verdictText = q('[data-verdict-text]')

    const achieved = state.current >= state.target
    const ratio = state.target > 0 ? Math.min(1, state.current / state.target) : 1
    progress.style.width = `${(ratio * 100).toFixed(1)}%`

    if (achieved) {
      weeksNode.textContent = '0'
      unit.textContent = '周 · 已经存够了'
      label.textContent = `已有 ${formatNumber(state.current)} 元，目标 ${formatNumber(state.target)} 元。`
      verdict.dataset.state = 'ok'
      verdictText.textContent = '目标已经达成。下一步可以做两件事：把钱用在计划上，或者设一个新目标继续练习。'
    } else if (!Number.isFinite(weeks)) {
      weeksNode.textContent = '—'
      unit.textContent = '周'
      label.textContent = '每周储蓄额是 0，所以永远存不到目标。'
      verdict.dataset.state = 'warn'
      verdictText.textContent = '把“每周能存多少”写成 0，计划就无法开始。哪怕每周只存 5 元，也比 0 更接近目标。'
    } else {
      weeksNode.textContent = formatNumber(weeks)
      unit.textContent = '周'
      const rest = state.target - state.current
      const months = (weeks / 4.3).toFixed(1)
      label.textContent = `还差 ${formatNumber(rest)} 元，按每周 ${formatNumber(
        state.weekly
      )} 元计算，大约 ${months} 个月。进度 ${Math.round(ratio * 100)}%。`
      verdict.dataset.state = weeks > 40 ? 'warn' : 'ok'
      verdictText.textContent =
        weeks > 40
          ? '超过 40 周了。可以考虑把目标拆小一点，或者提高每周储蓄额——计划太久，容易中途放弃。'
          : `计划可行。把 ${formatNumber(state.weekly)} 元在拿到零花钱的第一天就存起来，比“花剩了再存”可靠得多。`
    }

    const options = [
      { label: `少存一点（每周 ${formatNumber(Math.max(0, state.weekly - 5))} 元）`, weekly: state.weekly - 5, key: 'low' },
      { label: `现在的计划（每周 ${formatNumber(state.weekly)} 元）`, weekly: state.weekly, key: 'base' },
      { label: `多存一点（每周 ${formatNumber(state.weekly + 5)} 元）`, weekly: state.weekly + 5, key: 'high' }
    ]

    const compare = q('[data-compare]')
    compare.innerHTML = options
      .map((option) => {
        const computed = planFor(option.weekly)
        const text = achieved
          ? '已经达成'
          : Number.isFinite(computed)
            ? `${computed} 周`
            : '无法完成'
        const best = options
          .filter((item) => Number.isFinite(planFor(item.weekly)))
          .sort((a, b) => planFor(a.weekly) - planFor(b.weekly))[0]
        return `<div class="plan-row${best && best.key === option.key && !achieved ? ' is-best' : ''}">
          <span>${option.label}</span><strong>${text}</strong>
        </div>`
      })
      .join('')
  }

  root.querySelectorAll('[data-range]').forEach((input) => {
    input.addEventListener('input', () => {
      setInput(input.dataset.range, Number(input.value))
      render()
    })
  })

  root.querySelectorAll('[data-number]').forEach((input) => {
    input.addEventListener('input', () => {
      const value = Number(input.value)
      if (!Number.isFinite(value)) return
      setInput(input.dataset.number, value)
      render()
    })
  })

  Object.keys(STATE).forEach((key) => setInput(key, STATE[key]))
  render()
  window.setTimeout(() => {
    q('[data-progress]').style.width = `${(Math.min(1, state.current / Math.max(state.target, 1)) * 100).toFixed(1)}%`
  }, 120)
}
