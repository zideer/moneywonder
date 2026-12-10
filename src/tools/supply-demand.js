import { formatNumber } from '../lib/util.js'

const BASE = 10
const MIN_PRICE = 2
const MAX_PRICE = 30

const scenarios = {
  default: { supply: 100, demand: 100, label: '平常的一天' },
  festival: { supply: 100, demand: 180, label: '节日需求' },
  harvest: { supply: 180, demand: 100, label: '丰收季节' },
  limited: { supply: 40, demand: 150, label: '限量供应' }
}

const state = { supply: 100, demand: 100, scenario: 'default' }

function template() {
  return `<div class="sim">
    <div class="sim-form">
      <div class="sim-field">
        <div class="sim-field-head"><label for="sd-supply">供应数量</label><output data-out="supply">100 份</output></div>
        <div class="sim-controls">
          <input class="sim-range" id="sd-supply" type="range" min="20" max="200" step="5" value="100" data-range="supply">
          <input class="sim-number" type="number" min="20" max="200" step="5" value="100" data-number="supply" aria-label="供应数量">
        </div>
      </div>
      <div class="sim-field">
        <div class="sim-field-head"><label for="sd-demand">需求强度（想买的人有多少）</label><output data-out="demand">100 人</output></div>
        <div class="sim-controls">
          <input class="sim-range" id="sd-demand" type="range" min="20" max="200" step="5" value="100" data-range="demand">
          <input class="sim-number" type="number" min="20" max="200" step="5" value="100" data-number="demand" aria-label="需求强度">
        </div>
      </div>
      <div class="sim-presets" aria-label="市场情景">
        ${Object.entries(scenarios)
          .map(
            ([key, item]) =>
              `<button type="button" class="sim-preset${key === 'default' ? ' is-active' : ''}" data-scenario="${key}">${item.label}</button>`
          )
          .join('')}
      </div>
      <button type="button" class="btn btn--ghost btn--sm" data-reset>恢复默认设置</button>
      <p class="sim-hint">基准价格为 10 元。模型只改变供需两个变量，真实市场还有成本、品牌、渠道和政策影响。</p>
    </div>
    <div class="sim-result">
      <div class="sim-big"><span>模拟价格</span><strong data-price>10.0</strong><small>元 / 份</small></div>
      <div class="chart-box">
        <svg class="chart-svg" viewBox="0 0 360 250" role="img" aria-label="供给曲线与需求曲线示意图" data-chart></svg>
        <div class="chart-legend"><span><i style="background:#2C7A85"></i>供给</span><span><i style="background:#C2551F"></i>需求</span><span><i style="background:#C9A227"></i>平衡点</span></div>
      </div>
      <p class="sim-verdict" data-verdict><span data-verdict-text></span></p>
      <p class="sim-note">教学用简化模型，不是现实市场的价格预测工具。价格 = 基准价 × (需求 ÷ 供给)<sup>0.4</sup>，结果只用于观察方向。</p>
    </div>
  </div>`
}

function curvePath(points) {
  return points.map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(' ')
}

export function mountSupplyDemand(root) {
  root.innerHTML = template()
  const q = (selector) => root.querySelector(selector)

  const xFor = (quantity) => 44 + (Math.min(quantity, 220) / 220) * 296
  const yFor = (price) => 200 - (Math.min(price, MAX_PRICE) / MAX_PRICE) * 178

  function render() {
    const { supply, demand } = state
    const ratio = demand / supply
    const price = Math.min(MAX_PRICE, Math.max(MIN_PRICE, BASE * Math.pow(ratio, 0.4)))
    const equilibriumQty = Math.sqrt(supply * demand)

    q('[data-price]').textContent = formatNumber(price, 1)
    q('[data-out="supply"]').textContent = `${formatNumber(supply)} 份`
    q('[data-out="demand"]').textContent = `${formatNumber(demand)} 人`

    const supplyPoints = []
    const demandPoints = []
    for (let quantity = 4; quantity <= 220; quantity += 4) {
      const supplyPrice = BASE * Math.pow(Math.max(quantity, 1) / supply, 0.8)
      const demandPrice = BASE * Math.pow(demand / Math.max(quantity, 1), 0.8)
      if (supplyPrice <= MAX_PRICE) supplyPoints.push({ x: xFor(quantity), y: yFor(supplyPrice) })
      if (demandPrice <= MAX_PRICE) demandPoints.push({ x: xFor(quantity), y: yFor(demandPrice) })
    }

    const eqX = xFor(equilibriumQty)
    const eqY = yFor(price)

    q('[data-chart]').innerHTML = `
      <g stroke="#e3dbc9" stroke-width="1">
        <line x1="44" y1="${yFor(0)}" x2="44" y2="22"/>
        <line x1="44" y1="${yFor(0)}" x2="340" y2="${yFor(0)}"/>
        <line x1="44" y1="${yFor(10)}" x2="340" y2="${yFor(10)}" stroke-dasharray="3 5" opacity=".7"/>
      </g>
      <path d="${curvePath(supplyPoints)}" fill="none" stroke="#2C7A85" stroke-width="3" stroke-linecap="round"/>
      <path d="${curvePath(demandPoints)}" fill="none" stroke="#C2551F" stroke-width="3" stroke-linecap="round"/>
      <line x1="${eqX}" y1="${eqY}" x2="${eqX}" y2="${yFor(0)}" stroke="#B3831C" stroke-width="1.4" stroke-dasharray="4 4"/>
      <line x1="44" y1="${eqY}" x2="${eqX}" y2="${eqY}" stroke="#B3831C" stroke-width="1.4" stroke-dasharray="4 4"/>
      <circle cx="${eqX}" cy="${eqY}" r="6" fill="#F5C64F" stroke="#8A6210" stroke-width="2"/>
      <text x="46" y="16" font-size="10" fill="#7b8b8f">价格（元）</text>
      <text x="300" y="${yFor(0) + 18}" font-size="10" fill="#7b8b8f">数量</text>
      <text x="${Math.min(eqX + 10, 300)}" y="${eqY - 10}" font-size="10" fill="#8A6210">平衡</text>
      <text x="48" y="${yFor(10) - 5}" font-size="9" fill="#a89a86">10 元</text>`

    const verdict = q('[data-verdict]')
    const text = q('[data-verdict-text]')
    let tone = 'ok'
    let message = ''
    if (ratio > 1.15) {
      tone = 'warn'
      message = `想买的有 ${formatNumber(demand)} 人，能卖的只有 ${formatNumber(
        supply
      )} 份，供不应求，价格倾向上涨到约 ${formatNumber(price, 1)} 元。商家可能加价，顾客可能排队。`
    } else if (ratio < 0.87) {
      tone = 'warn'
      message = `货有 ${formatNumber(supply)} 份，想买的人只有 ${formatNumber(
        demand
      )} 人，供大于求，价格倾向下降到约 ${formatNumber(price, 1)} 元。打折、促销往往出现在这种时候。`
    } else {
      tone = 'ok'
      message = `供给与需求大致平衡，价格稳定在约 ${formatNumber(
        price,
        1
      )} 元。注意：这只是简化模型，真实价格还受成本、竞争和规则影响。`
    }
    verdict.dataset.state = tone
    text.textContent = message
  }

  function setValue(key, value) {
    state[key] = Math.round(value)
    q(`[data-range="${key}"]`).value = String(state[key])
    q(`[data-number="${key}"]`).value = String(state[key])
    render()
  }

  root.querySelectorAll('[data-range]').forEach((input) => {
    input.addEventListener('input', () => setValue(input.dataset.range, Number(input.value)))
  })

  root.querySelectorAll('[data-number]').forEach((input) => {
    input.addEventListener('input', () => {
      const value = Number(input.value)
      if (!Number.isFinite(value)) return
      setValue(input.dataset.number, Math.min(200, Math.max(20, value)))
    })
  })

  root.querySelectorAll('[data-scenario]').forEach((button) => {
    button.addEventListener('click', () => {
      const item = scenarios[button.dataset.scenario]
      state.scenario = button.dataset.scenario
      root.querySelectorAll('[data-scenario]').forEach((node) => {
        node.classList.toggle('is-active', node === button)
      })
      state.supply = item.supply
      state.demand = item.demand
      q('[data-range="supply"]').value = String(item.supply)
      q('[data-number="supply"]').value = String(item.supply)
      q('[data-range="demand"]').value = String(item.demand)
      q('[data-number="demand"]').value = String(item.demand)
      render()
    })
  })

  q('[data-reset]').addEventListener('click', () => {
    state.supply = 100
    state.demand = 100
    state.scenario = 'default'
    root.querySelectorAll('[data-scenario]').forEach((node) => {
      node.classList.toggle('is-active', node.dataset.scenario === 'default')
    })
    q('[data-range="supply"]').value = '100'
    q('[data-number="supply"]').value = '100'
    q('[data-range="demand"]').value = '100'
    q('[data-number="demand"]').value = '100'
    render()
  })

  render()
}
