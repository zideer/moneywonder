export const tools = [
  {
    slug: 'budget',
    name: '我的零花钱预算管理器',
    short: '零花钱预算',
    tagline: '把一块钱分成三份，看看会发生什么。',
    cover: 'assets/images/tools/budget.svg',
    accent: '#2C7A85',
    summary:
      '输入你的零花钱，把它分给“消费、储蓄、分享”三个小罐子。预算管理器会实时显示每一份的金额、比例和剩余，并告诉你这样的分配有什么优缺点。',
    points: ['按周或按月设置预算', '三罐分配与比例图', '超出预算即时提醒', '内置三种示例方案供对比'],
    tool: 'budget'
  },
  {
    slug: 'savings',
    name: '梦想储蓄计算器',
    short: '梦想储蓄',
    tagline: '想要的东西，用几周能存到？',
    cover: 'assets/images/tools/savings.svg',
    accent: '#1F6B4F',
    summary:
      '设定目标金额、已有金额和每周能存的钱，计算器会算出需要的周数，并用进度条和对比方案帮你看清：多存 5 元，能提前多少天。',
    points: ['按周计算所需时间', '进度条动画展示', '三种储蓄速度对比', '不预测任何投资收益'],
    tool: 'savings'
  },
  {
    slug: 'business-simulator',
    name: '我的第一家小店',
    short: '小店经营',
    tagline: '卖出一百杯果汁，到底赚了多少？',
    cover: 'assets/images/tools/business-simulator.svg',
    accent: '#A8482C',
    summary:
      '选择商品、设置成本与售价、填写预计销量和其他费用。系统会算出销售收入、总成本和利润，并用图表展示不同定价下的盈亏变化。',
    points: ['收入 = 售价 × 销量', '总成本 = 商品成本 + 其他费用', '利润 = 收入 − 总成本', '多种定价方案对比'],
    tool: 'business'
  },
  {
    slug: 'supply-demand',
    name: '神奇的供需市场',
    short: '供需市场',
    tagline: '想买的人多了，价格会怎么走？',
    cover: 'assets/images/tools/supply-demand.svg',
    accent: '#5B4B8A',
    summary:
      '拖动供应量和需求强度，观察模拟价格的变化，并在坐标图上看到供给曲线与需求曲线的移动。这是一个教学用的简化模型，不是现实价格预测工具。',
    points: ['供给与需求曲线', '价格变化的文字解释', '四种典型市场情景', '一键恢复默认设置'],
    tool: 'supply-demand'
  },
  {
    slug: 'shopping-challenge',
    name: '购物选择挑战',
    short: '购物挑战',
    tagline: '预算只有 50 元，你会放弃什么？',
    cover: 'assets/images/tools/shopping-challenge.svg',
    accent: '#C2551F',
    summary:
      '在有限的预算里挑选商品，实时查看剩余金额。每次选择都会显示你放弃了哪些可能，帮孩子真正理解“机会成本”和“需要优先于想要”。',
    points: ['虚拟预算 50 元', '实时剩余与超支提示', '需要/想要自动标注', '机会成本与选择分析'],
    tool: 'shopping'
  }
]

export const toolBySlug = Object.fromEntries(tools.map((tool) => [tool.slug, tool]))

export const games = [
  {
    slug: 'quiz',
    name: '金钱知识问答',
    tagline: '10 道题，检验你的财商基础。',
    cover: 'assets/images/games/quiz.svg',
    accent: '#2C7A85'
  },
  {
    slug: 'price',
    name: '商品价格比较赛',
    tagline: '同一件商品，三种包装，哪个更划算？',
    cover: 'assets/images/games/price.svg',
    accent: '#C2551F'
  },
  {
    slug: 'traps',
    name: '消费陷阱识别',
    tagline: '六句广告语，哪一句藏着陷阱？',
    cover: 'assets/images/games/traps.svg',
    accent: '#A8482C'
  },
  {
    slug: 'profit',
    name: '成本与利润练习',
    tagline: '快速判断：这笔生意赚钱了吗？',
    cover: 'assets/images/games/profit.svg',
    accent: '#1F6B4F'
  }
]
