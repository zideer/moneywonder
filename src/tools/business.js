import { formatNumber } from '../lib/util.js'
import { businessPresets } from '../data/products.js'

const FIELDS = {
  cost: { label: '单件成本', unit: '元', min: 0, max: 60, step: 0.5, value: 3.5 },
  price: { label: '售价', unit: '元', min: 0, max: 120, step: 0.5, value: 8 },
  quantity: { label: '预计销量', unit: '件', min: 0, max: 300, step: 5, value: 60 },
  overhead: { label: '其他经营费用（摊位、包装等）', unit: '元', min: 0, max: 2000, step: 10, value: 120 }
}

const state = {
  preset: 'bakery',
  cost: 3.5,
  price: 8,
  quantity: 60,
  overhead: 120
}

function field(key) {
  const config = FIELDS[key]
  return `<div class="sim-field">
    <div class="sim-field-head"><label for="biz-${key}">${config.label}</label><output data-out="${key}">${formatNumber(
    state[key],
    config.step < 1 ? 1 : 0
  )} ${config.unit}</output></div>
    <div class="sim-controls">
      <input class="sim-range" id="biz-${key}" type="range" min="${config.min}" max="${config.max}" step="${config.step}" value="${state[key]}" data-range="${key}">
      <input class="sim-number" type="number" min="${config.min}" max="99999" step="${config.step}" value="${state[key]}" data-number="${key}" aria-label="${config.label}">
    </div>
  </div>`
}

function template() {
  return `<div class="sim">
    <div class="sim-form">
      <div class="sim-field">
        <div class="sim-field-head"><label for="biz-preset">选择一种小店</label></div>
        <select class="sim-select" id="biz-preset" data-preset>
          <option value="bakery">小面包店（面包）</option>
          <option value="juice">果汁小摊（果汁）</option>
          <option value="stationery">文具小店（文具）</option>
        </select>
      </div>
      ${field('cost')}
      ${field('price')}
      ${field('quantity')}
      ${field('overhead')}
      <p class="sim-hint" data-preset-note>${businessPresets.bakery.note}</p>
    </div>
    <div class="sim-result">
      <div class="sim-metrics">
        <div class="sim-metric"><span>销售收入</span><strong data-metric="revenue">—</strong></div>
        <div class="sim-metric"><span>商品成本</span><strong data-metric="goods">—</strong></div>
        <div class="sim-metric"><span>总成本</span><strong data-metric="cost">—</strong></div>
        <div class="sim-metric sim-metric--accent"><span>利润</span><strong data-metric="profit">—</strong></div>
      </div>
      <div class="chart-box">
        <svg class="chart-svg" viewBox="0 0 360 230" role="img" aria-label="不同定价下的利润对比柱状图" data-chart></svg>
        <div class="chart-legend"><span><i style="background:#1F6B4F"></i>利润</span><span><i style="background:#DD6B24"></i>当前定价</span><span>假设销量不变</span></div>
      </div>
      <p class="sim-verdict" data-verdict><span data-verdict-text></span></p>
      <p class="sim-note">公式：收入 = 售价 × 销量；总成本 = 单件成本 × 销量 + 其他费用；利润 = 收入 − 总成本。所有数据为教学示例。</p>
    </div>
  </div>`
}

function money(value, digits = null) {
  const number = Number(value)
  const fixed = digits === null ? (Number.isInteger(number) ? 0 : 1) : digits
  return `${number < 0 ? '−' : ''}${formatNumber(Math.abs(number), fixed)} 元`
}

export function mountBusiness(root) {
  root.innerHTML = template()
  const q = (selector) => root.querySelector(selector)

  const readField = (key) => {
    const config = FIELDS[key]
    const node = q(`[data-number="${key}"]`)
    const value = Number(node.value)
    return Number.isFinite(value) ? Math.max(config.min, value) : 0
  }

  function loadPreset(key) {
    const preset = businessPresets[key]
    if (!preset) return
    state.preset = key
    state.cost = preset.cost
    state.price = preset.price
    state.quantity = preset.quantity
    state.overhead = preset.overhead
    Object.keys(FIELDS).forEach((fieldKey) => {
      q(`[data-range="${fieldKey}"]`).value = String(state[fieldKey])
      q(`[data-number="${fieldKey}"]`).value = String(state[fieldKey])
    })
    q('[data-preset-note]').textContent = preset.note
    render()
  }

  function chart(prices) {
    const values = prices.map((price) => (price - state.cost) * state.quantity - state.overhead)
    const max = Math.max(0, ...values)
    const min = Math.min(0, ...values)
    const span = max - min || 1
    const plotTop = 24
    const plotHeight = 150
    const zeroY = plotTop + (max / span) * plotHeight
    const barWidth = 46
    const gap = 12
    const startX = 24

    const bars = prices
      .map((price, index) => {
        const value = values[index]
        const height = (Math.abs(value) / span) * plotHeight
        const x = startX + index * (barWidth + gap)
        const y = value >= 0 ? zeroY - height : zeroY
        const isCurrent = index === 2
        return `<g>
          <rect x="${x}" y="${y}" width="${barWidth}" height="${Math.max(height, 1)}" rx="5" fill="${
            value >= 0 ? '#1F6B4F' : '#B33B2C'
          }" opacity="${isCurrent ? '1' : '.5'}"/>
          <text x="${x + barWidth / 2}" y="${value >= 0 ? y - 6 : y + height + 13}" text-anchor="middle" font-size="10" fill="#51646a">${formatNumber(
            value,
            0
          )}</text>
          <text x="${x + barWidth / 2}" y="${zeroY + 20}" text-anchor="middle" font-size="10" fill="#7b8b8f">¥${formatNumber(
            price,
            1
          )}</text>
        </g>`
      })
      .join('')

    return `<line x1="16" y1="${zeroY}" x2="344" y2="${zeroY}" stroke="#d3c5ac" stroke-width="1.5"/>
      ${bars}
      <text x="16" y="16" font-size="10" fill="#7b8b8f">利润（元）</text>`
  }

  function render() {
    const revenue = state.price * state.quantity
    const goods = state.cost * state.quantity
    const totalCost = goods + state.overhead
    const profit = revenue - totalCost
    const margin = revenue > 0 ? (profit / revenue) * 100 : 0
    const unitProfit = state.price - state.cost
    const breakEven = unitProfit > 0 ? Math.ceil(state.overhead / unitProfit) : null

    q('[data-metric="revenue"]').textContent = money(revenue, 0)
    q('[data-metric="goods"]').textContent = money(goods, 0)
    q('[data-metric="cost"]').textContent = money(totalCost, 0)
    const profitNode = q('[data-metric="profit"]')
    profitNode.textContent = money(profit, 0)
    profitNode.parentElement.classList.toggle('sim-metric--warn', profit < 0)

    const prices = [-0.2, -0.1, 0, 0.1, 0.2].map((ratio) =>
      Math.max(0.5, Math.round(state.price * (1 + ratio) * 10) / 10)
    )
    q('[data-chart]').innerHTML = chart(prices)

    const verdict = q('[data-verdict]')
    const text = q('[data-verdict-text]')
    if (profit > 0) {
      verdict.dataset.state = 'ok'
      text.textContent = `这一天赚了 ${money(profit, 0)}，利润率 ${margin.toFixed(1)}%。每卖出一件赚 ${money(
        unitProfit
      )}；卖出 ${breakEven} 件以上，才开始覆盖 ${money(state.overhead, 0)} 的其他费用。`
    } else if (profit === 0) {
      verdict.dataset.state = 'warn'
      text.textContent = '刚好不赚不亏。收入全部被成本吃掉了——可以试试提高销量、降低成本，或调整定价。'
    } else {
      verdict.dataset.state = 'bad'
      text.textContent = `亏损 ${money(Math.abs(profit), 0)}。${
        unitProfit <= 0
          ? `每卖一件都在亏 ${money(Math.abs(unitProfit))}，卖得越多亏得越多。`
          : `每件只赚 ${money(unitProfit)}，需要卖 ${breakEven} 件才能覆盖固定费用，但现在只卖 ${state.quantity} 件。`
      }`
    }
  }

  Object.keys(FIELDS).forEach((key) => {
    const config = FIELDS[key]
    const range = q(`[data-range="${key}"]`)
    const number = q(`[data-number="${key}"]`)

    range.addEventListener('input', () => {
      state[key] = Number(range.value)
      number.value = range.value
      q(`[data-out="${key}"]`).textContent = `${formatNumber(state[key], config.step < 1 ? 1 : 0)} ${config.unit}`
      render()
    })

    number.addEventListener('input', () => {
      state[key] = readField(key)
      range.value = String(Math.min(state[key], Number(range.max)))
      q(`[data-out="${key}"]`).textContent = `${formatNumber(state[key], config.step < 1 ? 1 : 0)} ${config.unit}`
      render()
    })
  })

  q('[data-preset]').addEventListener('change', (event) => loadPreset(event.target.value))

  render()
}
