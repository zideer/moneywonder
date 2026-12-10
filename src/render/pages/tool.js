import { toolBySlug, tools } from '../../data/tools.js'
import { articleBySlug } from '../../data/articles.js'
import { esc, toAsset, toHref } from '../../lib/util.js'
import { icons } from '../../components/icons.js'
import { articleCard, breadcrumb, disclaimer, sectionHead, toolCard } from '../components.js'
import { pageShell } from '../layout.js'

const toolContent = {
  budget: {
    index: '01',
    intro: '预算是“先安排、再花钱”。把零花钱分成必要支出、储蓄、分享和弹性钱四份，看看每一份占多少比例。',
    steps: [
      '输入这一周（或这一个月）能拿到的零花钱总额',
      '设定三罐的分配比例，总和会自动检查是否为 100%',
      '观察图表与剩余金额，判断会不会超支',
      '点一下示例方案，比较“均衡型”“储蓄型”“自由型”的差别'
    ],
    formulas: ['可分配总额 = 零花钱收入', '储蓄 = 总额 × 储蓄比例', '自由花 = 总额 − 必要支出 − 储蓄 − 分享'],
    tips: [
      '刚开始可以试 50% 必要支出、40% 储蓄、10% 分享',
      '比例不是标准答案，能坚持两周的方案才是好方案',
      '把“弹性钱”单独留出来，遇到小意外不必动用储蓄'
    ],
    mistakes: ['把所有钱都分成储蓄，几乎不留娱乐，往往坚持不了几天。', '预算里没有“必要支出”，看起来储蓄很多，实际会超支。'],
    related: ['what-is-budget', 'record-income', 'weekly-budget']
  },
  savings: {
    index: '02',
    intro: '把大愿望拆成“每周存一点”。计算器会算出需要多少周，并对比三种储蓄速度的差别。',
    steps: [
      '填写目标金额，比如一台 260 元的望远镜',
      '填写目前已经存了多少',
      '填写每周能稳定存下的金额',
      '切换不同的每周储蓄额，看看时间会缩短多少'
    ],
    formulas: ['还差金额 = 目标金额 − 已有金额', '所需周数 = 还差金额 ÷ 每周储蓄额（向上取整）', '需要的月份 ≈ 所需周数 ÷ 4.3'],
    tips: [
      '每周储蓄额要写“真的能做到”的数字，不是希望做到的数字',
      '存到一半时，可以重新检查目标是否还想要',
      '这里不计算任何利息或投资收益，只做最简单的计划'
    ],
    mistakes: ['把压岁钱一次性算进“每周储蓄”，结果平时一分钱没存。', '目标设得太大，试了两周就放弃。'],
    related: ['why-save', 'saving-goal', 'save-plan']
  },
  'business-simulator': {
    index: '03',
    intro: '选一个商品，输入成本、售价、预计销量和其他费用。系统会算出收入、总成本和利润，并画出不同定价下的结果。',
    steps: [
      '选择面包、果汁或文具，系统会带出示例数字',
      '调整单件成本与售价，观察每件毛利的变化',
      '输入预计销量与固定费用（摊位费、包装等）',
      '查看利润表与盈亏柱状图，试着找到“最赚钱的定价”'
    ],
    formulas: ['销售收入 = 售价 × 销售数量', '总成本 = 单件成本 × 数量 + 其他经营费用', '利润 = 销售收入 − 总成本'],
    tips: [
      '收入高不等于利润高，先看成本再看利润',
      '固定费用会被销量分摊：卖得越多，单件平均成本越低',
      '定价提高时销量通常会下降，模拟器会让你手动调整销量'
    ],
    mistakes: ['只算原料成本，忘记摊位费、包装和损耗。', '把“营业额”当成“赚到的钱”。'],
    related: ['revenue-profit', 'cost', 'pricing']
  },
  'supply-demand': {
    index: '04',
    intro: '拖动供应量和需求强度，看看模拟价格怎么变。这是一个教学用的简化模型，不是现实市场的价格预测工具。',
    steps: [
      '先选一个商品情景，或从默认设置开始',
      '调整“供应数量”和“需求强度”两个滑块',
      '观察价格数字、曲线位置和文字解释',
      '试试四种典型情景：供不应求、供大于求、节日需求、丰收季'
    ],
    formulas: ['模拟价格 = 基准价格 × (需求强度 ÷ 供应量) 的调整值', '供不应求 → 价格上升', '供大于求 → 价格下降'],
    tips: [
      '真实价格还受成本、品牌、渠道和政策影响',
      '曲线表示“意愿”，不是精确的成交记录',
      '价格是一种信号：它告诉生产者和顾客该多生产还是少买'
    ],
    mistakes: ['以为价格完全由商家决定，忽略顾客愿不愿意买。', '把简化模型当成真实市场的精确预测。'],
    related: ['supply-demand', 'scarcity', 'opportunity-cost']
  },
  'shopping-challenge': {
    index: '05',
    intro: '你只有 50 元虚拟预算，货架上有必需品，也有让人心动的东西。每选一件，都会显示你放弃了什么。',
    steps: [
      '先看预算和商品清单，注意“需要 / 想要”标记',
      '点击商品加入购物车，随时看剩余金额',
      '如果超支，系统会提醒你调整',
      '结束购物后查看分析：必需品比例、机会成本与建议'
    ],
    formulas: ['剩余预算 = 50 − 已选商品总价', '机会成本 = 因为这次选择而放弃的最佳替代方案'],
    tips: [
      '先把钱留给必需品，再考虑想要的东西',
      '两件想要的东西之间，选“更想要的那一个”',
      '买完之后问自己：如果重来一次，会改变哪个选择？'
    ],
    mistakes: ['为了花完预算而买不需要的东西。', '只看单价，不算总价是否超出预算。'],
    related: ['need-or-want', 'compare-price', 'shopping-list']
  }
}

export function renderToolsHubPage() {
  const content = `<div class="shell">
    ${breadcrumb([{ label: '首页', href: '/' }, { label: '财商实验室' }], 1)}
    <header class="hub-head">
      <p class="eyebrow">Money Lab</p>
      <h1>财商实验室</h1>
      <p class="lead">五个可以动手玩的模拟器。拖动数字、改变选择，看看预算、储蓄、定价和价格会怎样变化。</p>
      ${disclaimer()}
    </header>
    <div class="tool-grid">
      ${tools.map((tool, index) => toolCard(tool, 1, index)).join('')}
    </div>

    <section class="section lab-note">
      <div class="lab-note-grid">
        <div class="lab-note-card">
          <h2>${icons.shield}安全边界</h2>
          <ul>
            <li>所有金额都是虚拟金币，不涉及真实支付</li>
            <li>不推荐任何金融产品，不提供投资建议</li>
            <li>储蓄与投资严格区分，不把假设收益当成承诺</li>
            <li>任何真实金钱决定，请和家长一起商量</li>
          </ul>
        </div>
        <div class="lab-note-card">
          <h2>${icons.bulb}怎么用效果最好</h2>
          <ul>
            <li>先读一篇相关文章，再动手调参数</li>
            <li>每改一次数字，先猜结果，再看结果</li>
            <li>把模拟结果抄进本子，和真实预算对照</li>
            <li>和家长一起做，讨论“为什么这样变”</li>
          </ul>
        </div>
        <a class="lab-note-card lab-note-card--link" href="${toHref('/games/', 1)}">
          <h2>${icons.trophy}想先热热身？</h2>
          <p>去小游戏区，用三分钟测一测：你会不会被“限时特价”带跑？</p>
          <span class="link-arrow">进入小游戏 ${icons.arrow}</span>
        </a>
      </div>
    </section>
  </div>`

  return pageShell({
    depth: 1,
    path: '/tools/',
    title: '财商实验室｜五个互动模拟器',
    description: '零花钱预算管理器、梦想储蓄计算器、我的第一家小店、神奇的供需市场、购物选择挑战。全部使用虚拟金币，适合小学 1—6 年级。',
    script: '/src/pages/tools.js',
    bodyClass: 'page-tools',
    content
  })
}

export function renderToolPage(slug) {
  const tool = toolBySlug[slug]
  const info = toolContent[slug]
  const related = (info.related || []).map((item) => articleBySlug[item]).filter(Boolean)

  const content = `<div class="shell">
    ${breadcrumb([{ label: '首页', href: '/' }, { label: '财商实验室', href: '/tools/' }, { label: tool.short }], 2)}
    <header class="tool-head" style="--accent:${tool.accent}">
      <div class="tool-head-copy">
        <p class="eyebrow">工具 ${info.index} / 05</p>
        <h1>${esc(tool.name)}</h1>
        <p class="tool-tagline">${esc(tool.tagline)}</p>
        <p class="tool-summary">${esc(tool.summary)}</p>
        <ul class="tool-points">${tool.points.map((point) => `<li>${icons.check}${esc(point)}</li>`).join('')}</ul>
      </div>
      <figure class="tool-head-figure">
        <img src="${toAsset(tool.cover, 2)}" alt="${esc(tool.name)} 的插画" width="460" height="320">
      </figure>
    </header>

    <section class="tool-stage" aria-label="${esc(tool.name)} 互动区域">
      <div class="tool-stage-head">
        <h2>动手试一试</h2>
        <span class="tool-live">${icons.spark}实时计算</span>
      </div>
      <div class="tool-app" data-tool="${slug}" data-accent="${tool.accent}">
        <p class="tool-loading">正在加载模拟器…如果长时间没有显示，请刷新页面。</p>
      </div>
      ${disclaimer('本工具使用虚拟金额与假设数据，仅用于教学演示，不构成任何金融建议。')}
    </section>

    <section class="tool-guide">
      <div class="guide-col">
        <h2>${icons.compass}怎么玩</h2>
        <ol class="guide-steps">${info.steps.map((step) => `<li>${esc(step)}</li>`).join('')}</ol>
        <h2>${icons.chart}背后的公式</h2>
        <div class="formula-stack">${info.formulas.map((line) => `<code>${esc(line)}</code>`).join('')}</div>
      </div>
      <div class="guide-col">
        <h2>${icons.bulb}小提示</h2>
        <ul class="guide-list">${info.tips.map((tip) => `<li>${esc(tip)}</li>`).join('')}</ul>
        <h2>${icons.info}容易出错的地方</h2>
        <ul class="guide-list guide-list--warn">${info.mistakes.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
      </div>
    </section>

    <section class="section">
      ${sectionHead({ eyebrow: 'Read First', title: '先读这几篇，再回来玩', desc: '理解了概念，模拟器里的数字才有意义。', depth: 2 })}
      <div class="card-grid card-grid--3">${related.map((item) => articleCard(item, 2)).join('')}</div>
    </section>

    <section class="section tool-next">
      <h2>其他工具</h2>
      <div class="tool-strip tool-strip--small">
        ${tools
          .filter((item) => item.slug !== slug)
          .map((item, index) => toolCard(item, 2, index))
          .join('')}
      </div>
    </section>
  </div>`

  return pageShell({
    depth: 2,
    path: `/tools/${slug}/`,
    title: `${tool.name}｜互动财商工具`,
    description: `${tool.summary} 全站使用虚拟金币，不涉及真实交易。`,
    script: `/src/pages/tools/${slug}.js`,
    bodyClass: `page-tool page-tool--${slug}`,
    content,
    jsonLd: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'LearningResource',
      name: tool.name,
      description: tool.summary,
      learningResourceType: 'Interactive simulation',
      inLanguage: 'zh-CN',
      educationalLevel: '小学 1—6 年级'
    })
  })
}

export const toolIndex = tools.map((tool) => tool.slug)
