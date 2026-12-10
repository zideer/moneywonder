export const shoppingItems = [
  { id: 's1', name: '练习本（3 本装）', price: 6, kind: 'need', note: '下周要用，属于必须买', icon: 'notebook' },
  { id: 's2', name: '黑色签字笔', price: 8, kind: 'need', note: '笔已经没水了', icon: 'pencil' },
  { id: 's3', name: '保温水壶', price: 25, kind: 'need', note: '旧水壶漏水，每天要带水', icon: 'bottle' },
  { id: 's4', name: '雨伞', price: 18, kind: 'need', note: '家里没有合用的伞', icon: 'umbrella' },
  { id: 's5', name: '盲盒一个', price: 15, kind: 'want', note: '抽到什么不知道，只是觉得有趣', icon: 'box' },
  { id: 's6', name: '闪光贴纸', price: 5, kind: 'want', note: '好看，但家里已经有一叠', icon: 'sticker' },
  { id: 's7', name: '卡片包', price: 12, kind: 'want', note: '同学在收集，我也想加入', icon: 'cards' },
  { id: 's8', name: '小汽车模型', price: 30, kind: 'want', note: '已经有三辆类似的车', icon: 'car' },
  { id: 's9', name: '漫画书', price: 22, kind: 'want', note: '图书馆可以借到同系列', icon: 'book' },
  { id: 's10', name: '冰淇淋', price: 6, kind: 'want', note: '现在想吃，吃完就没了', icon: 'icecream' },
  { id: 's11', name: '发光笔', price: 10, kind: 'want', note: '很酷，但写字不如普通笔', icon: 'pencil' },
  { id: 's12', name: '钥匙挂件', price: 8, kind: 'want', note: '好看的小装饰', icon: 'tag' },
  { id: 's13', name: '拼图（300 片）', price: 28, kind: 'want', note: '可以和家人一起玩', icon: 'puzzle' },
  { id: 's14', name: '午餐（校外）', price: 12, kind: 'need', note: '当天中午要吃', icon: 'lunch' }
]

export const priceRounds = [
  {
    title: '同款果汁，三种包装',
    unit: '每升单价',
    options: [
      { label: '250 毫升装', spec: '4.5 元 / 0.25 升', value: 18 },
      { label: '1 升装', spec: '15 元 / 1 升', value: 15 },
      { label: '2 升装', spec: '26 元 / 2 升', value: 13 }
    ],
    answer: 2,
    explain: '2 升装折合 13 元/升，单价最低。但如果你一周只喝 1 升，买 2 升会浪费，实际并不一定划算。'
  },
  {
    title: '同款铅笔，三种买法',
    unit: '每支单价',
    options: [
      { label: '单支买', spec: '2 元 / 1 支', value: 2 },
      { label: '6 支装', spec: '9 元 / 6 支', value: 1.5 },
      { label: '12 支装', spec: '20 元 / 12 支', value: 1.67 }
    ],
    answer: 1,
    explain: '9 ÷ 6 = 1.5 元/支，比 12 支装的 20 ÷ 12 ≈ 1.67 元/支更便宜。注意：总价最低的是单支，单价最低的是 6 支装。'
  },
  {
    title: '同款薯片，三种规格',
    unit: '每 100 克单价',
    options: [
      { label: '40 克装', spec: '4 元 / 40 克', value: 10 },
      { label: '100 克装', spec: '9 元 / 100 克', value: 9 },
      { label: '160 克装', spec: '13 元 / 160 克', value: 8.13 }
    ],
    answer: 2,
    explain: '13 ÷ 1.6 ≈ 8.13 元/100 克，单价最低。不过零食吃不完会受潮，买“够吃”的规格更实际。'
  },
  {
    title: '同款笔记本，三种组合',
    unit: '每本单价',
    options: [
      { label: '单本', spec: '5 元 / 1 本', value: 5 },
      { label: '3 本装', spec: '12 元 / 3 本', value: 4 },
      { label: '5 本装', spec: '25 元 / 5 本', value: 5 }
    ],
    answer: 1,
    explain: '12 ÷ 3 = 4 元/本，是最低的。5 本装看起来“买得多”，单价却和单买一样。'
  }
]

export const trapRounds = [
  {
    quote: '“限时最后 3 小时，明天恢复原价！”',
    isTrap: true,
    explain: '制造时间压力，让你来不及比较和思考。真正需要的东西，明天买也不会消失。'
  },
  {
    quote: '“商品明码标价，7 天无理由退换，开具小票。”',
    isTrap: false,
    explain: '这是正常的商家承诺，信息透明、可退换，反而降低了你的风险。'
  },
  {
    quote: '“第二件半价！只限今天，买两件更划算。”',
    isTrap: true,
    explain: '只有当你本来就需要两件时才划算。只想要一件时，第二件是额外支出。'
  },
  {
    quote: '“您已购满 170 元，再买 30 元就能减 20 元！”',
    isTrap: true,
    explain: '典型的凑单诱导。为了减 20 元多花 30 元，净多花 10 元，还多了一件不需要的东西。'
  },
  {
    quote: '“本产品保本高息，稳赚不赔，仅限内部名额。”',
    isTrap: true,
    explain: '高收益必然伴随风险，“保本高息”同时成立几乎不可能，还加上“内部名额”制造稀缺，是典型骗局话术。'
  },
  {
    quote: '“这本练习册 80 页，纸张 70 克，售价 6 元。”',
    isTrap: false,
    explain: '这是可核实的产品信息：页数、纸张、价格都明确，方便你比较，不算陷阱。'
  }
]

export const profitRounds = [
  {
    story: '一杯柠檬水售价 6 元，每杯原料成本 2 元，卖出 30 杯，摊位费 30 元。',
    revenue: 180,
    cost: 90,
    options: ['利润 90 元', '利润 60 元', '亏损 30 元', '利润 150 元'],
    answer: 0,
    explain: '收入 6 × 30 = 180 元；总成本 2 × 30 + 30 = 90 元；利润 180 − 90 = 90 元。'
  },
  {
    story: '一个手工发夹售价 8 元，材料成本 5 元，卖出 12 个，包装费共 10 元。',
    revenue: 96,
    cost: 70,
    options: ['利润 26 元', '利润 36 元', '利润 16 元', '亏损 10 元'],
    answer: 0,
    explain: '收入 96 元；成本 5 × 12 + 10 = 70 元；利润 26 元，利润率约 27%。'
  },
  {
    story: '一本旧书售价 10 元，收书成本 4 元，卖出 15 本，摊位费 100 元。',
    revenue: 150,
    cost: 160,
    options: ['利润 50 元', '亏损 10 元', '利润 90 元', '不赚不亏'],
    answer: 1,
    explain: '收入 150 元；成本 4 × 15 + 100 = 160 元；亏 10 元。固定成本太高时，卖得不够多就会亏。'
  },
  {
    story: '一份三明治售价 12 元，成本 7 元，卖出 20 份，包装和其他费用共 40 元。',
    revenue: 240,
    cost: 180,
    options: ['利润 60 元', '利润 100 元', '利润 40 元', '亏损 20 元'],
    answer: 0,
    explain: '成本 7 × 20 + 40 = 180 元；利润 240 − 180 = 60 元。'
  },
  {
    story: '一支笔售价 4 元，成本 2.5 元，卖出 40 支，没有其他费用。',
    revenue: 160,
    cost: 100,
    options: ['利润 60 元', '利润 40 元', '利润 100 元', '利润 20 元'],
    answer: 0,
    explain: '每支利润 1.5 元，40 支共 60 元。收入 160 − 成本 100 = 60 元。'
  },
  {
    story: '一杯奶茶售价 10 元，原料 4 元，杯子和吸管 1 元，卖出 25 杯，摊位费 60 元。',
    revenue: 250,
    cost: 185,
    options: ['利润 65 元', '利润 125 元', '利润 185 元', '亏损 5 元'],
    answer: 0,
    explain: '每杯变动成本 5 元，25 杯共 125 元，加摊位费 60 元，总成本 185 元；利润 65 元。'
  }
]

export const businessPresets = {
  bakery: {
    name: '小面包店',
    unit: '个',
    goods: '面包',
    cost: 3.5,
    price: 8,
    quantity: 60,
    overhead: 120,
    note: '面包需要在当天卖完，卖不完会浪费，所以销量估计要保守一些。'
  },
  juice: {
    name: '果汁小摊',
    unit: '杯',
    goods: '果汁',
    cost: 2.2,
    price: 6,
    quantity: 80,
    overhead: 60,
    note: '摊位费是固定成本：卖得越多，每杯分摊到的摊位费越少。'
  },
  stationery: {
    name: '文具小店',
    unit: '件',
    goods: '文具',
    cost: 4,
    price: 10,
    quantity: 40,
    overhead: 150,
    note: '文具不像食品那样容易过期，但积压的货会占住本钱。'
  }
}
