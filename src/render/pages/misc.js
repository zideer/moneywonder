import { articles, levels } from '../../data/articles.js'
import { topics } from '../../data/topics.js'
import { challenges } from '../../data/challenges.js'
import { stories } from '../../data/stories.js'
import { site } from '../../data/site.js'
import { esc, hashString, toAsset, toHref, todayKey } from '../../lib/util.js'
import { icons } from '../../components/icons.js'
import { articleCard, breadcrumb, disclaimer, levelChip, sectionHead } from '../components.js'
import { pageShell } from '../layout.js'

const letters = ['A', 'B', 'C', 'D']

function topicName(slug) {
  return topics.find((topic) => topic.slug === slug)?.name || slug
}

/* ------------------------------ 每日挑战 ------------------------------ */

export function renderChallengesPage() {
  const today = challenges[hashString(`${todayKey()}-challenge`) % challenges.length]
  const quizCards = challenges
    .map(
      (item) => `<article class="question-card reveal" data-question="${item.id}">
        <header class="question-head">
          <span class="question-id num">${item.id.toUpperCase()}</span>
          <span class="chip">${esc(topicName(item.topic))}</span>
          ${levelChip(item.level)}
        </header>
        <p class="question-q">${esc(item.q)}</p>
        <ul class="quiz-options quiz-options--static">
          ${item.options
            .map(
              (option, index) =>
                `<li><button type="button" class="quiz-option" data-option="${index}" data-correct="${index === item.answer ? 'true' : 'false'}"><span class="quiz-letter">${letters[index]}</span><span>${esc(option)}</span></button></li>`
            )
            .join('')}
        </ul>
        <details class="question-details">
          <summary>查看解析 ${icons.chevron}</summary>
          <p>${esc(item.explain)}</p>
        </details>
      </article>`
    )
    .join('')

  const content = `<div class="shell">
    ${breadcrumb([{ label: '首页', href: '/' }, { label: '每日财商挑战' }], 1)}
    <header class="hub-head hub-head--challenge">
      <p class="eyebrow">Daily Challenge</p>
      <h1>每日财商挑战</h1>
      <p class="lead">每天一道小题，练的是判断力，不是记忆力。选完立刻看解析，比答对更重要。</p>
      <div class="challenge-progress" data-challenge-progress aria-live="polite">
        <span data-progress-text>还没有开始今天的挑战</span>
      </div>
    </header>

    <section class="today-quiz" aria-label="今日挑战">
      <div class="today-quiz-head">
        <span class="eyebrow">Today · ${todayKey()}</span>
        <h2>今天这道题</h2>
      </div>
      <div class="quiz-card quiz-card--large" data-quiz data-quiz-id="${today.id}">
        <div class="quiz-head">
          <span class="chip chip--accent">${esc(topicName(today.topic))}</span>
          ${levelChip(today.level)}
        </div>
        <p class="quiz-q">${esc(today.q)}</p>
        <ul class="quiz-options">
          ${today.options
            .map(
              (option, index) =>
                `<li><button type="button" class="quiz-option" data-option="${index}" data-correct="${index === today.answer ? 'true' : 'false'}"><span class="quiz-letter">${letters[index]}</span><span>${esc(option)}</span></button></li>`
            )
            .join('')}
        </ul>
        <div class="quiz-explain" data-quiz-explain hidden>
          <strong>${icons.bulb}解析</strong>
          <p>${esc(today.explain)}</p>
        </div>
      </div>
    </section>

    <section class="section">
      ${sectionHead({ eyebrow: 'Question Bank', title: `${challenges.length} 道常驻题目`, desc: '按专题排列。可以先选一个专题，读完文章再来回答，正确率会明显提高。', depth: 1 })}
      <div class="question-grid">${quizCards}</div>
    </section>

    <p class="note-box">${icons.info}<strong>提示：</strong> 本页所有题目都来自站内文章。答错时，解析里会告诉你该去哪一篇补一补。学习记录只保存在你自己的浏览器里。</p>
  </div>`

  return pageShell({
    depth: 1,
    path: '/challenges/',
    title: '每日财商挑战｜25 道儿童财商题',
    description: '每天一道财商小题：货币历史、储蓄、消费、预算、商业、经济学、银行与人生智慧。选完即看解析，学习记录保存在本地浏览器。',
    script: '/src/pages/challenges.js',
    bodyClass: 'page-challenges',
    content
  })
}

/* ------------------------------ 财富故事馆 ------------------------------ */

export function renderStoriesPage() {
  const navList = stories
    .map((story) => `<li><a href="#story-${story.slug}"><span class="num">${esc(story.era.split(' · ')[0])}</span>${esc(story.title)}</a></li>`)
    .join('')

  const body = stories
    .map(
      (story) => `<article class="story-article reveal" id="story-${story.slug}" style="--accent:${story.accent}">
        <header class="story-head">
          <p class="story-era">${esc(story.era)}</p>
          <h2>${esc(story.title)}</h2>
          <p class="story-sub">${esc(story.subtitle)}</p>
          <img src="${toAsset(story.cover, 1)}" alt="${esc(story.title)} 的插画" width="760" height="400" loading="lazy" decoding="async">
        </header>
        <p class="story-summary">${esc(story.summary)}</p>
        <div class="story-body">
          ${story.body
            .map((block) => `<section><h3>${esc(block.h)}</h3><p>${esc(block.p)}</p></section>`)
            .join('')}
        </div>
        <footer class="story-foot">
          <p class="story-takeaway"><span>${icons.bulb}这个故事告诉我们</span>${esc(story.takeaway)}</p>
          <a class="link-arrow" href="${toHref(story.related, 1)}">读相关的知识文章 ${icons.arrow}</a>
        </footer>
      </article>`
    )
    .join('')

  const content = `<div class="shell">
    ${breadcrumb([{ label: '首页', href: '/' }, { label: '财富故事馆' }], 1)}
    <header class="hub-head hub-head--stories">
      <p class="eyebrow">Story House</p>
      <h1>财富故事馆</h1>
      <p class="lead">历史里藏着最好的财商课。有人因为信任创造了纸币，有人因为贪心付出了代价。读一个故事，记住一个道理。</p>
    </header>

    <div class="story-layout">
      <aside class="story-side">
        <h2>故事目录</h2>
        <ol>${navList}</ol>
        <p class="story-side-note">标注“虚构 · 教学故事”的篇目，是为讲解概念而编写的，不是历史事件。</p>
      </aside>
      <div class="story-main">${body}</div>
    </div>
  </div>`

  return pageShell({
    depth: 1,
    path: '/stories/',
    title: '财富故事馆｜从交子到郁金香',
    description: '交子、郁金香狂热、小镇集市、面包师的账本……用 8 个故事理解货币、价格、成本、储蓄与诚信。',
    script: '/src/pages/static.js',
    bodyClass: 'page-stories',
    content
  })
}

/* ------------------------------ 小游戏 ------------------------------ */

export function renderGamesPage() {
  const content = `<div class="shell">
    ${breadcrumb([{ label: '首页', href: '/' }, { label: '小游戏' }], 1)}
    <header class="hub-head">
      <p class="eyebrow">Mini Games</p>
      <h1>财商小游戏</h1>
      <p class="lead">三分钟一局的小练习：比单价、辨陷阱、算利润。答错不要紧，看懂解析才是真的赢。</p>
      ${disclaimer('所有游戏都使用虚拟数据，不涉及真实金钱。')}
    </header>

    <section class="game-block" id="price" style="--accent:#C2551F">
      <div class="game-head">
        <span class="game-num num">01</span>
        <div><h2>商品价格比较赛</h2><p>同款商品，不同包装。先算单价，再判断哪个更划算。</p></div>
        <span class="game-tag">4 回合</span>
      </div>
      <div class="game-app" data-game="price">
        <noscript><p>这个游戏需要开启 JavaScript 才能运行。</p></noscript>
      </div>
    </section>

    <section class="game-block" id="traps" style="--accent:#A8482C">
      <div class="game-head">
        <span class="game-num num">02</span>
        <div><h2>消费陷阱识别</h2><p>看一句广告语，判断它是正常介绍，还是在制造压力。</p></div>
        <span class="game-tag">6 回合</span>
      </div>
      <div class="game-app" data-game="traps"></div>
    </section>

    <section class="game-block" id="profit" style="--accent:#1F6B4F">
      <div class="game-head">
        <span class="game-num num">03</span>
        <div><h2>成本与利润练习</h2><p>给出售价、成本、销量和固定费用，你能快速算出利润吗？</p></div>
        <span class="game-tag">6 回合</span>
      </div>
      <div class="game-app" data-game="profit"></div>
    </section>

    <section class="game-block game-block--link" id="quiz">
      <div class="game-head">
        <span class="game-num num">04</span>
        <div><h2>金钱知识问答</h2><p>25 道题覆盖八大专题，适合当作复习或亲子抢答。</p></div>
        <a class="btn btn--soft btn--sm" href="${toHref('/challenges/', 1)}">去挑战 ${icons.arrow}</a>
      </div>
    </section>
  </div>`

  return pageShell({
    depth: 1,
    path: '/games/',
    title: '财商小游戏｜比单价、辨陷阱、算利润',
    description: '三个可以在几分钟内完成的财商小游戏：商品单价比较、消费陷阱识别、成本与利润计算，全部使用虚拟数据。',
    script: '/src/pages/games.js',
    bodyClass: 'page-games',
    content
  })
}

/* ------------------------------ 全部文章 ------------------------------ */

export function renderExplorePage() {
  const cards = articles
    .map(
      (item) => `<div class="explore-item" data-topic="${item.topic}" data-level="${item.level}" data-keywords="${esc(
        [item.title, item.subtitle, ...item.keywords, topicName(item.topic)].join(' ')
      )}">
        ${articleCard(item, 1)}
      </div>`
    )
    .join('')

  const topicChips = topics
    .map(
      (topic) =>
        `<button type="button" class="filter-chip" data-filter-topic="${topic.slug}" aria-pressed="false"><span class="filter-dot" style="background:${topic.accent}"></span>${esc(topic.name)}</button>`
    )
    .join('')

  const content = `<div class="shell">
    ${breadcrumb([{ label: '首页', href: '/' }, { label: '全部文章' }], 1)}
    <header class="hub-head">
      <p class="eyebrow">Library</p>
      <h1>全部文章</h1>
      <p class="lead">${articles.length} 篇原创中文文章，覆盖 ${topics.length} 个专题、三个难度层次。可以按专题筛选，也可以按年级找。</p>
    </header>

    <section class="explore-filters" aria-label="筛选文章">
      <div class="filter-row">
        <span class="filter-label">专题</span>
        <div class="filter-chips" data-filter-topics>
          <button type="button" class="filter-chip is-active" data-filter-topic="all" aria-pressed="true">全部</button>
          ${topicChips}
        </div>
      </div>
      <div class="filter-row">
        <span class="filter-label">难度</span>
        <div class="filter-chips" data-filter-levels>
          <button type="button" class="filter-chip is-active" data-filter-level="all" aria-pressed="true">全部</button>
          ${levels
            .map(
              (level) =>
                `<button type="button" class="filter-chip" data-filter-level="${level}" aria-pressed="false">${level}</button>`
            )
            .join('')}
        </div>
      </div>
      <div class="filter-row filter-row--search">
        <label class="filter-label" for="explore-q">关键词</label>
        <input id="explore-q" type="search" class="filter-input" data-filter-q placeholder="例如：利息、打折、稀缺、成本" autocomplete="off">
      </div>
      <p class="filter-status" data-filter-status aria-live="polite">共 ${articles.length} 篇文章</p>
    </section>

    <div class="explore-grid" data-explore-grid>${cards}</div>
    <p class="explore-empty" data-explore-empty hidden>没有符合条件的文章，试试减少筛选条件或换一个关键词。</p>
  </div>`

  return pageShell({
    depth: 1,
    path: '/explore/',
    title: `全部文章｜${articles.length} 篇儿童财商长文`,
    description: `按专题与年级浏览 ${articles.length} 篇原创财商文章：钱币历史、储蓄、消费、预算、商业、经济学、银行与人生智慧。`,
    script: '/src/pages/explore.js',
    bodyClass: 'page-explore',
    content
  })
}

/* ------------------------------ 收藏 ------------------------------ */

export function renderFavoritesPage() {
  const content = `<div class="shell">
    ${breadcrumb([{ label: '首页', href: '/' }, { label: '我的收藏' }], 1)}
    <header class="hub-head">
      <p class="eyebrow">My Shelf</p>
      <h1>我的收藏</h1>
      <p class="lead">收藏的文章会记录在这台设备的浏览器里，不需要注册，也不会上传到任何服务器。</p>
    </header>

    <div class="favorites-app" data-favorites-app>
      <div class="favorites-empty" data-favorites-empty>
        <img src="${toAsset('assets/images/characters/buddy.svg', 1)}" alt="金币机器人 Buddy 正在等你收藏文章" width="180" height="180">
        <h2>书架还是空的</h2>
        <p>在任意文章页点击“收藏本文”，它就会出现在这里。也可以先去随便逛逛。</p>
        <div class="favorites-actions">
          <a class="btn btn--sm" href="${toHref('/explore/', 1)}">浏览全部文章</a>
          <a class="btn btn--ghost btn--sm" href="${toHref('/challenges/', 1)}">做一道每日挑战</a>
        </div>
      </div>
      <ul class="favorites-list" data-favorites-list></ul>
    </div>

    <p class="note-box">${icons.info}<strong>关于隐私：</strong> 收藏和学习进度保存在 localStorage 中。清除浏览器数据会同时清除这些记录；换设备不会同步。</p>
  </div>`

  return pageShell({
    depth: 1,
    path: '/favorites/',
    title: '我的收藏｜MoneyWonder',
    description: '查看你收藏的财商文章。收藏记录仅保存在本地浏览器，不上传服务器。',
    script: '/src/pages/favorites.js',
    bodyClass: 'page-favorites',
    content,
    extraHead: '<meta name="robots" content="noindex,follow">'
  })
}

/* ------------------------------ 关于 ------------------------------ */

export function renderAboutPage() {
  const counts = {
    articles: articles.length,
    topics: topics.length,
    stories: stories.length,
    challenges: challenges.length
  }

  const content = `<div class="shell">
    ${breadcrumb([{ label: '首页', href: '/' }, { label: '关于我们' }], 1)}
    <header class="about-hero">
      <p class="eyebrow">About MoneyWonder</p>
      <h1>一座可以走进去的<br>儿童金钱博物馆</h1>
      <p class="about-lead">MoneyWonder 不是金融产品网站，不是零花钱记账工具，也不是“教孩子炒股”的地方。它想做的事很简单：让孩子在看故事、玩模拟、算小账的过程中，第一次真正理解“钱”是什么。</p>
    </header>

    <section class="about-grid">
      <div class="about-card about-card--story">
        <h2>为什么做这个网站</h2>
        <p>孩子每天都能看到钱，却很少有机会系统地想清楚：钱从哪里来？为什么有的东西贵？存钱到底为了什么？</p>
        <p>这些问题，很多大人也是在成年后才慢慢弄明白。我们想把它们提前，变成 8 个可以探索的世界、${counts.articles} 篇文章和 5 个可以动手玩的模拟器。</p>
      </div>
      <div class="about-card">
        <h2>三条内容原则</h2>
        <ul class="check-list">
          <li>${icons.check}<span><strong>知识准确：</strong>经济概念不求多，但求讲对，公式一律自己验算。</span></li>
          <li>${icons.check}<span><strong>适龄表达：</strong>用中国小学生的生活场景举例，不用金融术语吓人。</span></li>
          <li>${icons.check}<span><strong>价值观端正：</strong>认识金钱，但不崇拜金钱；理解商业，但尊重诚信。</span></li>
        </ul>
      </div>
    </section>

    <section class="characters">
      <div class="characters-head">
        <p class="eyebrow">Our Guides</p>
        <h2>两位向导</h2>
        <p>他们会在文章和工具里出现，用提问的方式陪孩子一起想。</p>
      </div>
      <div class="character-grid">
        <figure class="character-card character-card--explorer">
          <img src="${toAsset('assets/images/characters/explorer.svg', 1)}" alt="原创角色小小财富探索家：背着帆布包、拿着放大镜的小学生" width="360" height="420">
          <figcaption>
            <h3>小小财富探索家</h3>
            <p>负责带孩子认识金钱、消费和商业世界。她最喜欢问：“如果不买它，会发生什么？”</p>
          </figcaption>
        </figure>
        <figure class="character-card character-card--buddy">
          <img src="${toAsset('assets/images/characters/buddy.svg', 1)}" alt="原创角色金币机器人 Buddy：圆圆的黄色机器人，胸口有硬币图案" width="360" height="420">
          <figcaption>
            <h3>金币机器人 Buddy</h3>
            <p>负责解释知识、提出思考问题。它说话很直，但从不替你做决定。</p>
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="about-numbers">
      <div><strong class="num">${counts.articles}</strong><span>篇原创文章</span></div>
      <div><strong class="num">${counts.topics}</strong><span>个探索专题</span></div>
      <div><strong class="num">${counts.challenges}</strong><span>道财商题目</span></div>
      <div><strong class="num">5</strong><span>个互动模拟器</span></div>
    </section>

    <section class="about-safety">
      <h2>${icons.shield}我们不做的事</h2>
      <div class="safety-grid">
        <p>不推荐任何金融产品</p>
        <p>不提供股票、基金、加密货币买卖建议</p>
        <p>不鼓励儿童借贷或投机</p>
        <p>不宣传“快速致富”</p>
        <p>不把投资说成稳赚不赔</p>
        <p>不接入真实支付与银行账户</p>
        <p>不收集儿童个人金融信息</p>
        <p>不把财富简单等同于幸福</p>
      </div>
      <p class="about-safety-note">所有工具使用虚拟金额，所有数字都是教学示例。真实金钱的决定，请和家长一起做。</p>
    </section>

    <section class="about-tech">
      <h2>技术与维护</h2>
      <p>本站使用 Vite 构建，页面为静态 HTML，交互使用原生 JavaScript 与 SVG，不依赖后端与数据库。学习记录（收藏、答题、阅读进度）只保存在浏览器 localStorage 中。</p>
      <p>项目开源在 <a class="link-arrow" href="https://github.com/zideer/moneywonder" rel="noopener">GitHub · zideer/moneywonder ${icons.arrow}</a>，欢迎提交内容建议与错误更正。</p>
    </section>
  </div>`

  return pageShell({
    depth: 1,
    path: '/about/',
    title: '关于我们｜一座儿童金钱博物馆',
    description: 'MoneyWonder 少年财商启蒙馆的品牌理念、内容原则、原创角色与安全边界：认识金钱，但不崇拜金钱。',
    script: '/src/pages/static.js',
    bodyClass: 'page-about',
    content
  })
}

/* ------------------------------ 给家长的话 ------------------------------ */

export function renderParentsPage() {
  const faqs = [
    {
      q: '这个网站适合几岁的孩子？',
      a: '主要面向小学 1—6 年级（约 6—12 岁）。每篇文章都标注了难度：入门适合 1—2 年级，进阶适合 3—4 年级，探索适合 5—6 年级。低年级建议亲子共读。'
    },
    {
      q: '孩子应该有多少零花钱？',
      a: '没有统一标准，取决于家庭情况和孩子的实际需要。比金额更重要的是规则：什么时候给、包含哪些支出、能不能预支。固定、可预期，比“想起来就给”更有教育意义。'
    },
    {
      q: '孩子问“我们家有钱吗”，怎么回答？',
      a: '可以诚实但不必给具体数字：“家里的钱够我们生活，也有计划，但不是什么都能买。”然后一起讨论哪些是必须的、哪些可以等。避免用“我们家很穷”制造焦虑，也避免用“想要什么就买”代替思考。'
    },
    {
      q: '要不要教孩子投资？',
      a: '小学生不需要参与任何真实投资。可以先建立三个基础：储蓄习惯、记账能力、对价格与风险的理解。等孩子能独立管理一笔小额预算，再谈更复杂的概念也不迟。'
    },
    {
      q: '孩子沉迷“买买买”怎么办？',
      a: '先别急着批评。和孩子一起记账，看清钱去了哪里；再一起设一个“想要清单”，把冲动变成可等待的计划。多数冲动在等一周后会自然消失。'
    },
    {
      q: '网站会收集孩子的信息吗？',
      a: '不会。本站没有注册、没有登录、没有支付，也不收集任何个人信息。收藏与答题记录只写进浏览器 localStorage，清除浏览器数据就会消失。'
    }
  ]

  const content = `<div class="shell">
    ${breadcrumb([{ label: '首页', href: '/' }, { label: '给家长的话' }], 1)}
    <header class="hub-head hub-head--parents">
      <p class="eyebrow">For Parents</p>
      <h1>给家长的话</h1>
      <p class="lead">财商不是一门“多学一点”的课，而是一种日常的判断力。这个网站能提供内容和方法，但真正持续的练习，发生在家里。</p>
      ${disclaimer('本站为教育科普项目，不推荐任何金融产品，不提供投资建议。')}
    </header>

    <section class="parent-grid">
      <div class="parent-card">
        <h2>${icons.compass}三个陪读建议</h2>
        <ol class="parent-list">
          <li><strong>先问，再讲。</strong>读完一篇，先问孩子“你觉得呢”，再补充。答案不重要，思路才重要。</li>
          <li><strong>用真钱，不用大钱。</strong>给一笔小额、可自由支配的钱，让孩子承担选择的后果。失败比说教有用。</li>
          <li><strong>每周十分钟复盘。</strong>看看账本，只改一个点。持续三个月，比一次长谈有效。</li>
        </ol>
      </div>
      <div class="parent-card">
        <h2>${icons.grid}按年级怎么用</h2>
        <div class="grade-table">
          <div><span>1—2 年级</span><p>读“入门”文章，玩购物挑战。重点是认识钱、分清需要和想要。</p></div>
          <div><span>3—4 年级</span><p>开始记一周账，用预算管理器。重点是计划和比较。</p></div>
          <div><span>5—6 年级</span><p>读“探索”文章，玩供需与小店经营。重点是理解成本、风险和长期目标。</p></div>
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="parents-h2">${icons.bulb}五个可以马上做的亲子活动</h2>
      <div class="activity-grid">
        <div class="activity"><span class="num">01</span><h3>超市单价挑战</h3><p>选三款同款不同包装的商品，让孩子算每 100 克或每毫升多少钱。</p></div>
        <div class="activity"><span class="num">02</span><h3>一周账本</h3><p>给孩子 20 元自由支配，要求每天记一笔，周末一起看钱去了哪里。</p></div>
        <div class="activity"><span class="num">03</span><h3>梦想储蓄罐</h3><p>定一个 3 个月内能实现的目标，画出进度条，每周末涂一格。</p></div>
        <div class="activity"><span class="num">04</span><h3>家庭小店日</h3><p>让孩子用模拟器开一家果汁摊，再讨论：如果真开店，还要考虑什么？</p></div>
        <div class="activity"><span class="num">05</span><h3>广告侦探</h3><p>一起看三条广告，找出哪些在制造“限时”和“别人都有”的压力。</p></div>
      </div>
    </section>

    <section class="section parents-faq">
      <h2 class="parents-h2">${icons.info}常见问题</h2>
      <div class="faq-list">
        ${faqs
          .map(
            (item) => `<details><summary>${esc(item.q)}${icons.chevron}</summary><p>${esc(item.a)}</p></details>`
          )
          .join('')}
      </div>
    </section>

    <section class="parents-cta">
      <h2>先让孩子自己逛一圈</h2>
      <p>首页的“今日财商发现”每天会换一条知识，适合当作每天五分钟的固定节目。</p>
      <a class="btn" href="${toHref('/', 1)}">回到首页 ${icons.arrow}</a>
    </section>
  </div>`

  return pageShell({
    depth: 1,
    path: '/for-parents/',
    title: '给家长的话｜如何陪孩子学财商',
    description: '如何陪孩子使用 MoneyWonder：按年级选择内容、亲子共读建议、零花钱规则、五个家庭活动与常见问题。',
    script: '/src/pages/static.js',
    bodyClass: 'page-parents',
    content
  })
}

/* ------------------------------ 404 ------------------------------ */

export function renderNotFoundPage() {
  const content = `<div class="shell notfound">
    <img src="${toAsset('assets/images/characters/buddy.svg', 0)}" alt="金币机器人 Buddy 正在找路" width="200" height="200">
    <p class="eyebrow">404</p>
    <h1>这个页面好像走丢了</h1>
    <p class="lead">可能是链接拼错了，也可能是内容搬了家。别担心，从下面这些地方重新出发。</p>
    <div class="notfound-links">
      <a class="btn" href="${toHref('/', 0)}">回到首页</a>
      <a class="btn btn--ghost" href="${toHref('/explore/', 0)}">浏览全部文章</a>
      <a class="btn btn--ghost" href="${toHref('/tools/', 0)}">去财商实验室</a>
    </div>
  </div>`

  return pageShell({
    depth: 0,
    path: '/404.html',
    title: '页面走丢了｜MoneyWonder',
    description: '没有找到这个页面，可以回到首页或浏览全部文章。',
    script: '/src/pages/static.js',
    bodyClass: 'page-404',
    content,
    extraHead: `<base href="${new URL(site.url).pathname}">
  <meta name="robots" content="noindex,nofollow">`
  })
}
