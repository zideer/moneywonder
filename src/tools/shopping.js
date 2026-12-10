import { formatNumber } from '../lib/util.js'
import { productIcon } from '../components/productIcons.js'
import { shoppingItems } from '../data/products.js'

const state = { budget: 50, selected: new Set(['s1', 's2']) }

function template() {
  return `<div class="sim">
    <div class="sim-form">
      <div class="sim-field">
        <div class="sim-field-head"><label>虚拟预算</label><output data-budget-out>50 元</output></div>
        <div class="segmented" data-budget role="group" aria-label="虚拟预算">
          <button type="button" aria-pressed="false" data-budget-value="30">30 元</button>
          <button type="button" aria-pressed="true" data-budget-value="50">50 元</button>
          <button type="button" aria-pressed="false" data-budget-value="80">80 元</button>
        </div>
      </div>
      <div class="shop-grid" data-shop></div>
      <p class="sim-hint">点击商品加入或取消。留意“需要 / 想要”标记：先把钱留给必需品。</p>
    </div>
    <div class="sim-result">
      <div class="cart-summary">
        <span data-cart-label>已选 0 件 · 花了 0 元</span>
        <strong data-left>剩余 50 元</strong>
      </div>
      <div class="cart-chips" data-cart></div>
      <p class="sim-verdict" data-verdict><span data-verdict-text></span></p>
      <div class="analysis" data-analysis></div>
      <div class="plan-compare" data-plans></div>
      <button type="button" class="btn btn--ghost btn--sm" data-reset>清空重选</button>
      <p class="sim-note">机会成本 = 因为买了这些，你放弃了什么。购物挑战模拟的是 50 元预算的一次选择。</p>
    </div>
  </div>`
}

export function mountShopping(root) {
  root.innerHTML = template()
  const q = (selector) => root.querySelector(selector)

  const selectedItems = () => shoppingItems.filter((item) => state.selected.has(item.id))
  const totalOf = (items) => items.reduce((sum, item) => sum + item.price, 0)

  function renderShop() {
    q('[data-shop]').innerHTML = shoppingItems
      .map((item) => {
        const active = state.selected.has(item.id)
        return `<button type="button" class="shop-item" data-item="${item.id}" aria-pressed="${active}">
          <span class="shop-icon">${productIcon(item.icon)}</span>
          <span>
            <strong>${item.name}<span class="shop-kind shop-kind--${item.kind}">${item.kind === 'need' ? '需要' : '想要'}</span></strong>
            <small>${item.note}</small>
          </span>
          <span class="shop-price">${item.price} 元</span>
        </button>`
      })
      .join('')
  }

  function renderAnalysis() {
    const items = selectedItems()
    const total = totalOf(items)
    const left = state.budget - total
    const needs = items.filter((item) => item.kind === 'need')
    const wants = items.filter((item) => item.kind === 'want')
    const missingNeeds = shoppingItems.filter((item) => item.kind === 'need' && !state.selected.has(item.id))
    const unselected = shoppingItems.filter((item) => !state.selected.has(item.id))

    /* 顶部汇总 */
    q('[data-cart-label]').textContent = `已选 ${items.length} 件 · 花了 ${formatNumber(total)} 元`
    const leftNode = q('[data-left]')
    leftNode.textContent = left >= 0 ? `剩余 ${formatNumber(left)} 元` : `超出 ${formatNumber(Math.abs(left))} 元`
    leftNode.style.color = left >= 0 ? '' : 'var(--danger)'

    q('[data-cart]').innerHTML = items.length
      ? items.map((item) => `<span class="cart-chip">${item.name}</span>`).join('')
      : '<span class="cart-empty">购物车是空的，点左边的商品开始选择。</span>'

    /* 结论 */
    const verdict = q('[data-verdict]')
    const text = q('[data-verdict-text]')
    if (left < 0) {
      verdict.dataset.state = 'bad'
      text.textContent = `超出预算 ${formatNumber(Math.abs(left))} 元。预算是硬边界，需要先拿掉一些东西——建议从“想要”里减。`
    } else if (!needs.length && wants.length) {
      verdict.dataset.state = 'warn'
      text.textContent = '你选的全是“想要”的东西，一件必需品都没有。先把预算留给需要的部分，再用剩下的钱奖励自己。'
    } else if (wants.length > needs.length) {
      verdict.dataset.state = 'warn'
      text.textContent = `“想要”比“需要”还多。没有超支是好事，但可以再问一次：这些东西里，哪一件一个月后还会让你开心？`
    } else {
      verdict.dataset.state = 'ok'
      text.textContent =
        left === 0
          ? '刚好花完预算。如果下一周还要用钱，建议留一点弹性钱，而不是每次都花到 0。'
          : `计划不错：先满足需要，还剩 ${formatNumber(left)} 元。可以选择存起来，或者再买一件真正想要的。`
    }

    /* 机会成本 */
    const opportunities = [
      ...unselected.filter((item) => item.kind === 'want').sort((a, b) => b.price - a.price).slice(0, 2),
      ...unselected.filter((item) => item.kind === 'need').slice(0, 1)
    ]
    q('[data-analysis]').innerHTML = `
      <p><strong>这次选择里：</strong>需要 ${needs.length} 件，想要 ${wants.length} 件${
        missingNeeds.length ? `，还有 ${missingNeeds.length} 件必需品没买` : '，必需品都买齐了'
      }。</p>
      <p><strong>机会成本：</strong>${
        opportunities.length
          ? `因为这次选择，你放弃了这些可能：${opportunities.map((item) => item.name).join('、')}。`
          : '货架上的东西你都考虑过了，没有放弃什么。'
      }</p>
      ${
        opportunities.length
          ? `<ul>${opportunities
              .map(
                (item) =>
                  `<li>${item.name}（${item.price} 元，${item.kind === 'need' ? '需要' : '想要'}）——${item.note}</li>`
              )
              .join('')}</ul>`
          : ''
      }
    `

    /* 方案对比 */
    const needsOnly = shoppingItems.filter((item) => item.kind === 'need')
    const needsTotal = totalOf(needsOnly)
    const priciestWant = shoppingItems
      .filter((item) => item.kind === 'want')
      .sort((a, b) => b.price - a.price)[0]
    const plusOne = [...needsOnly, priciestWant]
    const plusOneTotal = totalOf(plusOne)

    const plans = [
      { label: '当前方案', items, total },
      {
        label: '只买必需品',
        items: needsOnly,
        total: needsTotal,
        note: needsTotal > state.budget ? '预算不够买齐全部必需品' : '把钱留给真正需要的'
      },
      {
        label: `必需品 + 最想要的一件（${priciestWant?.name || '—'}）`,
        items: plusOne.filter(Boolean),
        total: plusOneTotal,
        note: plusOneTotal > state.budget ? '这个组合会超支' : '需要与想要的平衡'
      }
    ]

    q('[data-plans]').innerHTML = plans
      .map((plan) => {
        const rest = state.budget - plan.total
        return `<div class="plan-row">
          <span>${plan.label}${plan.note ? `<br><small style="font-size:.68rem;color:var(--ink-mute)">${plan.note}</small>` : ''}</span>
          <strong>${formatNumber(plan.total)} 元 · ${rest >= 0 ? `剩 ${formatNumber(rest)}` : `超 ${formatNumber(-rest)}`}</strong>
        </div>`
      })
      .join('')
  }

  function render() {
    q('[data-budget-out]').textContent = `${state.budget} 元`
    root.querySelectorAll('[data-budget-value]').forEach((button) => {
      button.setAttribute('aria-pressed', String(Number(button.dataset.budgetValue) === state.budget))
    })
    renderShop()
    renderAnalysis()
  }

  root.addEventListener('click', (event) => {
    const item = event.target.closest('[data-item]')
    if (item) {
      const id = item.dataset.item
      if (state.selected.has(id)) state.selected.delete(id)
      else state.selected.add(id)
      render()
      return
    }
    const budgetButton = event.target.closest('[data-budget-value]')
    if (budgetButton) {
      state.budget = Number(budgetButton.dataset.budgetValue)
      render()
      return
    }
    if (event.target.closest('[data-reset]')) {
      state.selected.clear()
      render()
    }
  })

  render()
}
