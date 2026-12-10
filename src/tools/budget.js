import { formatNumber } from '../lib/util.js'

const STATE = { amount: 40, spend: 18, save: 16, share: 4, period: 'week' }

const pct = (part, whole) => (whole > 0 ? (part / whole) * 100 : 0)

function template() {
  return `<div class="sim">
    <div class="sim-form">
      <div class="sim-field">
        <div class="sim-field-head"><label for="budget-amount">本期零花钱</label><output data-amount-out>40 元</output></div>
        <div class="sim-controls">
          <input class="sim-range" id="budget-amount" type="range" min="10" max="300" step="5" value="40" data-amount-range>
          <input class="sim-number" type="number" min="0" max="2000" step="5" value="40" data-amount-number aria-label="零花钱金额（元）">
        </div>
      </div>
      <div class="sim-field">
        <div class="sim-field-head"><label>这份预算是按什么周期算的？</label></div>
        <div class="segmented" data-period role="group" aria-label="预算周期">
          <button type="button" aria-pressed="true" data-period-value="week">每周</button>
          <button type="button" aria-pressed="false" data-period-value="month">每月</button>
        </div>
      </div>
      <div class="sim-field" data-alloc="spend" style="--tone:#2C7A85">
        <div class="sim-field-head"><label for="budget-spend">必要支出（吃饭、文具、交通）</label><output data-out-spend>18 元</output></div>
        <div class="sim-controls">
          <input class="sim-range" id="budget-spend" type="range" min="0" max="300" step="1" value="18" data-range="spend">
          <input class="sim-number" type="number" min="0" max="2000" step="1" value="18" data-number="spend" aria-label="必要支出金额">
        </div>
      </div>
      <div class="sim-field" data-alloc="save">
        <div class="sim-field-head"><label for="budget-save">储蓄（留给未来的自己）</label><output data-out-save>16 元</output></div>
        <div class="sim-controls">
          <input class="sim-range" id="budget-save" type="range" min="0" max="300" step="1" value="16" data-range="save">
          <input class="sim-number" type="number" min="0" max="2000" step="1" value="16" data-number="save" aria-label="储蓄金额">
        </div>
      </div>
      <div class="sim-field" data-alloc="share">
        <div class="sim-field-head"><label for="budget-share">分享 / 礼物</label><output data-out-share>4 元</output></div>
        <div class="sim-controls">
          <input class="sim-range" id="budget-share" type="range" min="0" max="300" step="1" value="4" data-range="share">
          <input class="sim-number" type="number" min="0" max="2000" step="1" value="4" data-number="share" aria-label="分享金额">
        </div>
      </div>
      <div class="sim-presets" aria-label="示例方案">
        <button type="button" class="sim-preset" data-preset="balance">均衡型 5:4:1</button>
        <button type="button" class="sim-preset" data-preset="saver">储蓄型 4:5:1</button>
        <button type="button" class="sim-preset" data-preset="free">自由型 6:3:1</button>
      </div>
    </div>
    <div class="sim-result">
      <div class="sim-metrics">
        <div class="sim-metric"><span>必要支出</span><strong data-metric="spend">—</strong></div>
        <div class="sim-metric"><span>储蓄</span><strong data-metric="save">—</strong></div>
        <div class="sim-metric"><span>分享 / 礼物</span><strong data-metric="share">—</strong></div>
        <div class="sim-metric sim-metric--accent"><span data-left-label>剩余</span><strong data-metric="left">—</strong></div>
      </div>
      <div class="donut-wrap">
        <svg class="donut" viewBox="0 0 100 100" role="img" aria-label="零花钱分配比例环形图">
          <circle class="donut-bg" cx="50" cy="50" r="42" pathLength="100"/>
          <circle data-donut="spend" cx="50" cy="50" r="42" pathLength="100" stroke="#2C7A85" stroke-dasharray="0 100"/>
          <circle data-donut="save" cx="50" cy="50" r="42" pathLength="100" stroke="#1F6B4F" stroke-dasharray="0 100"/>
          <circle data-donut="share" cx="50" cy="50" r="42" pathLength="100" stroke="#DD6B24" stroke-dasharray="0 100"/>
        </svg>
        <ul class="legend">
          <li><span class="legend-name"><i style="background:#2C7A85"></i>必要支出</span><strong data-pct="spend">—</strong></li>
          <li><span class="legend-name"><i style="background:#1F6B4F"></i>储蓄</span><strong data-pct="save">—</strong></li>
          <li><span class="legend-name"><i style="background:#DD6B24"></i>分享</span><strong data-pct="share">—</strong></li>
        </ul>
      </div>
      <p class="sim-verdict" data-verdict>
        <span data-verdict-ico></span><span data-verdict-text>正在计算…</span>
      </p>
      <p class="sim-note">所有金额都是虚拟示例。比例没有标准答案，能把计划坚持两周的方案，才是好方案。</p>
    </div>
  </div>`
}

export function mountBudget(root) {
  root.innerHTML = template()
  const q = (selector) => root.querySelector(selector)

  const amountRange = q('[data-amount-range]')
  const amountNumber = q('[data-amount-number]')
  const amountOut = q('[data-amount-out]')
  const verdict = q('[data-verdict]')
  const verdictText = q('[data-verdict-text]')

  const readNumber = (name, fallback) => {
    const node = q(`[data-number="${name}"]`)
    const value = Number(node?.value)
    return Number.isFinite(value) ? Math.max(0, value) : fallback
  }

  function syncInputs() {
    STATE.spend = readNumber('spend', STATE.spend)
    STATE.save = readNumber('save', STATE.save)
    STATE.share = readNumber('share', STATE.share)
    q('[data-range="spend"]').value = String(STATE.spend)
    q('[data-range="save"]').value = String(STATE.save)
    q('[data-range="share"]').value = String(STATE.share)
    amountRange.value = String(STATE.amount)
    amountNumber.value = String(STATE.amount)
  }

  function applyPreset(name) {
    const map = {
      balance: [0.5, 0.4, 0.1],
      saver: [0.4, 0.5, 0.1],
      free: [0.6, 0.3, 0.1]
    }[name]
    if (!map) return
    STATE.spend = Math.round(STATE.amount * map[0])
    STATE.save = Math.round(STATE.amount * map[1])
    STATE.share = Math.max(0, STATE.amount - STATE.spend - STATE.save)
    root.querySelectorAll('.sim-preset').forEach((button) => {
      button.classList.toggle('is-active', button.dataset.preset === name)
    })
    syncInputs()
    render()
  }

  function render() {
    const total = STATE.amount
    const sum = STATE.spend + STATE.save + STATE.share
    const left = total - sum
    const periodLabel = STATE.period === 'week' ? '每周' : '每月'

    amountOut.textContent = `${formatNumber(total)} 元 · ${periodLabel}`
    q('[data-out-spend]').textContent = `${formatNumber(STATE.spend)} 元`
    q('[data-out-save]').textContent = `${formatNumber(STATE.save)} 元`
    q('[data-out-share]').textContent = `${formatNumber(STATE.share)} 元`

    q('[data-metric="spend"]').textContent = `${formatNumber(STATE.spend)} 元`
    q('[data-metric="save"]').textContent = `${formatNumber(STATE.save)} 元`
    q('[data-metric="share"]').textContent = `${formatNumber(STATE.share)} 元`
    const leftNode = q('[data-metric="left"]')
    leftNode.textContent = `${left < 0 ? '−' : ''}${formatNumber(Math.abs(left))} 元`
    leftNode.parentElement.classList.toggle('sim-metric--warn', left < 0)
    q('[data-left-label]').textContent = left < 0 ? '超出预算' : '剩余（弹性钱）'

    const share = sum > 0 ? sum : 1
    let offset = 0
    const order = [
      ['spend', STATE.spend, '#2C7A85'],
      ['save', STATE.save, '#1F6B4F'],
      ['share', STATE.share, '#DD6B24']
    ]
    order.forEach(([key, value]) => {
      const length = (value / share) * 100
      const circle = q(`[data-donut="${key}"]`)
      circle.setAttribute('stroke-dasharray', `${length} ${100 - length}`)
      circle.setAttribute('stroke-dashoffset', String(-offset))
      offset += length
      q(`[data-pct="${key}"]`).textContent = `${Math.round(pct(value, total))}%`
    })

    const saveRate = pct(STATE.save, total)
    const spendRate = pct(STATE.spend, total)
    let state = 'ok'
    let text = `结构不错：必要支出 ${Math.round(spendRate)}%，储蓄 ${Math.round(
      saveRate
    )}%，还留下 ${formatNumber(left)} 元应对小意外。`
    if (left < 0) {
      state = 'bad'
      text = `分配总额超出了 ${formatNumber(Math.abs(left))} 元。预算是“先安排再花”，先减掉一些，或者提高本期金额。`
    } else if (total > 0 && saveRate < 10) {
      state = 'warn'
      text = `储蓄只有 ${Math.round(saveRate)}%。可以先把零花钱的 10% 存起来，再决定怎么花——顺序反过来，结果往往不一样。`
    } else if (total > 0 && spendRate > 85) {
      state = 'warn'
      text = `必要支出占了 ${Math.round(spendRate)}%，几乎没有余地。再看看有没有可以提前准备的支出。`
    }
    verdict.dataset.state = state
    verdictText.textContent = text
  }

  amountRange.addEventListener('input', () => {
    STATE.amount = Number(amountRange.value)
    amountNumber.value = amountRange.value
    render()
  })

  amountNumber.addEventListener('input', () => {
    const value = Number(amountNumber.value)
    STATE.amount = Number.isFinite(value) ? Math.max(0, value) : 0
    amountRange.value = String(Math.min(STATE.amount, Number(amountRange.max)))
    render()
  })

  root.querySelectorAll('[data-range]').forEach((input) => {
    input.addEventListener('input', () => {
      const key = input.dataset.range
      STATE[key] = Number(input.value)
      q(`[data-number="${key}"]`).value = input.value
      root.querySelectorAll('.sim-preset').forEach((button) => button.classList.remove('is-active'))
      render()
    })
  })

  root.querySelectorAll('[data-number]').forEach((input) => {
    input.addEventListener('input', () => {
      const key = input.dataset.number
      const value = Number(input.value)
      STATE[key] = Number.isFinite(value) ? Math.max(0, value) : 0
      q(`[data-range="${key}"]`).value = String(Math.min(STATE[key], Number(q(`[data-range="${key}"]`).max)))
      root.querySelectorAll('.sim-preset').forEach((button) => button.classList.remove('is-active'))
      render()
    })
  })

  root.querySelectorAll('[data-period-value]').forEach((button) => {
    button.addEventListener('click', () => {
      STATE.period = button.dataset.periodValue
      root.querySelectorAll('[data-period-value]').forEach((item) => {
        item.setAttribute('aria-pressed', String(item === button))
      })
      render()
    })
  })

  root.querySelectorAll('[data-preset]').forEach((button) => {
    button.addEventListener('click', () => applyPreset(button.dataset.preset))
  })

  syncInputs()
  render()
}
