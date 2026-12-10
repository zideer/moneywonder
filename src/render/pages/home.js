import { articles, articlesOfTopic } from '../../data/articles.js'
import { topics } from '../../data/topics.js'
import { tools } from '../../data/tools.js'
import { stories } from '../../data/stories.js'
import { challenges } from '../../data/challenges.js'
import { esc, hashString, toAsset, toHref, todayKey } from '../../lib/util.js'
import { icons } from '../../components/icons.js'
import { articleCard, sectionHead, topicCard, toolCard } from '../components.js'
import { pageShell } from '../layout.js'

function pickByDate(list, salt = '') {
  return list[hashString(`${todayKey()}-${salt}`) % list.length]
}

function dailyTicket(article) {
  return `<section class="daily" data-daily>
    <div class="shell daily-inner">
      <div class="daily-ticket">
        <span class="daily-label">今日财商发现</span>
        <span class="daily-date num" data-daily-date>${todayKey().replace(/-/g, ' / ')}</span>
        <span class="daily-dots" aria-hidden="true"></span>
      </div>
      <div class="daily-main" data-daily-main>
        <p class="daily-question">${esc(article.question)}</p>
        <h2><a href="${toHref(`/articles/${article.slug}/`, 0)}" data-daily-link>${esc(article.title)}</a></h2>
        <p class="daily-sub">${esc(article.subtitle)} · ${esc(article.grades)} · 约 ${article.minutes} 分钟</p>
      </div>
      <div class="daily-actions">
        <a class="btn btn--soft btn--sm" href="${toHref(`/articles/${article.slug}/`, 0)}" data-daily-btn>读这一篇 ${icons.arrow}</a>
        <button type="button" class="daily-shuffle" data-daily-shuffle>${icons.spark}换一条</button>
      </div>
    </div>
  </section>`
}

const dailyJson = JSON.stringify(
  articles.map((item) => ({
    title: item.title,
    subtitle: item.subtitle,
    question: item.question,
    grades: item.grades,
    minutes: item.minutes,
    slug: item.slug,
    level: item.level
  }))
).replace(/</g, '\\u003c')

function hero() {
  return `<section class="hero">
    <div class="shell hero-inner">
      <div class="hero-copy">
        <p class="hero-kicker"><span class="badge-dot"></span>儿童财商启蒙 · 小学 1—6 年级</p>
        <h1>钱的世界，<br><em>原来这么奇妙！</em></h1>
        <p class="hero-lead">钱从哪里来？为什么有些东西贵，有些东西便宜？怎样让零花钱发挥更大的价值？</p>
        <p class="hero-lead hero-lead--small">走进少年财商启蒙馆，探索金钱、商业和经济的秘密，成为懂得思考的小小财富管理家。</p>
        <div class="hero-actions">
          <a class="btn btn--lg" href="${toHref('/explore/', 0)}">开始财富探索 ${icons.arrow}</a>
          <a class="btn btn--ghost btn--lg" href="${toHref('/tools/business-simulator/', 0)}">经营我的第一家小店</a>
        </div>
        <ul class="hero-stats">
          <li><strong class="num">${articles.length}</strong><span>篇原创长文</span></li>
          <li><strong class="num">${topics.length}</strong><span>大探索世界</span></li>
          <li><strong class="num">${tools.length}</strong><span>个互动模拟器</span></li>
        </ul>
      </div>
      <div class="hero-art">
        <img class="hero-image" src="${toAsset('assets/images/hero/town.svg', 0)}" alt="3D 卡通风格的金钱小镇：银行、面包店、超市、储蓄罐和正在经营小店的小朋友" width="900" height="640" fetchpriority="high">
        <div class="hero-float hero-float--1"><span class="num">¥</span> 价值</div>
        <div class="hero-float hero-float--2">供给 · 需求</div>
        <div class="hero-float hero-float--3">储蓄 +1</div>
      </div>
    </div>
    <div class="hero-marquee" aria-hidden="true">
      <div class="hero-marquee-track">
        <span>钱币博物馆</span><span>储蓄与梦想银行</span><span>消费侦探社</span><span>零花钱预算局</span><span>商业小镇</span><span>奇妙经济学</span><span>银行与财富</span><span>人生智慧</span>
        <span>钱币博物馆</span><span>储蓄与梦想银行</span><span>消费侦探社</span><span>零花钱预算局</span><span>商业小镇</span><span>奇妙经济学</span><span>银行与财富</span><span>人生智慧</span>
      </div>
    </div>
  </section>`
}

function worldsSection() {
  const large = [topics[0], topics[1]]
  const medium = topics.slice(2)
  return `<section class="section worlds">
    <div class="shell">
      ${sectionHead({
        eyebrow: 'Eight Worlds',
        title: '八大探索世界',
        desc: '从一枚硬币的历史，到一家小店的账本。每个世界都有完整的知识地图和可以动手玩的模拟器。',
        href: '/explore/',
        linkLabel: '浏览全部文章',
        depth: 0
      })}
      <div class="bento">
        ${topicCard(large[0], 0, { size: 'l' })}
        ${topicCard(large[1], 0, { size: 'l' })}
        ${medium.map((topic) => topicCard(topic, 0, { size: 'm' })).join('')}
      </div>
      <p class="worlds-foot">每篇文章都标注了适合的年级：<strong>入门</strong> 1—2 年级、<strong>进阶</strong> 3—4 年级、<strong>探索</strong> 5—6 年级。</p>
    </div>
  </section>`
}

function pocketSection() {
  return `<section class="section pocket">
    <div class="shell">
      <div class="pocket-panel">
        <div class="pocket-copy">
          <span class="eyebrow">我的零花钱</span>
          <h2>钱不多，也可以有计划</h2>
          <p>预算不是限制，而是让每一块钱都知道自己要去哪里。先分配，再花钱，你会发现“钱不够用”的次数变少了。</p>
          <div class="pocket-links">
            <a href="${toHref('/tools/budget/', 0)}">${icons.chart}<span><strong>零花钱预算管理器</strong><small>三罐分配与超支提醒</small></span></a>
            <a href="${toHref('/tools/savings/', 0)}">${icons.target}<span><strong>梦想储蓄计算器</strong><small>算出需要几周</small></span></a>
            <a href="${toHref('/topics/budget/', 0)}">${icons.book}<span><strong>零花钱预算专题</strong><small>5 篇入门到探索</small></span></a>
          </div>
        </div>
        <div class="pocket-visual">
          <div class="pocket-sheet">
            <div class="pocket-sheet-head">
              <span>本周预算 · 示例</span>
              <strong class="num">40 元</strong>
            </div>
            <div class="alloc">
              <div class="alloc-row">
                <span class="alloc-name">必要支出</span>
                <div class="alloc-bar"><i style="width:45%;background:#2C7A85"></i></div>
                <strong class="num">18 元</strong>
              </div>
              <div class="alloc-row">
                <span class="alloc-name">储蓄</span>
                <div class="alloc-bar"><i style="width:40%;background:#1F6B4F"></i></div>
                <strong class="num">16 元</strong>
              </div>
              <div class="alloc-row">
                <span class="alloc-name">分享 / 礼物</span>
                <div class="alloc-bar"><i style="width:10%;background:#DD6B24"></i></div>
                <strong class="num">4 元</strong>
              </div>
              <div class="alloc-row">
                <span class="alloc-name">弹性钱</span>
                <div class="alloc-bar"><i style="width:5%;background:#C9A227"></i></div>
                <strong class="num">2 元</strong>
              </div>
            </div>
            <div class="pocket-sheet-foot">
              <span>${icons.bulb}储蓄占 40%，遇到小意外也不慌。</span>
              <a href="${toHref('/tools/budget/', 0)}">自己试试 ${icons.arrow}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>`
}

function businessSection() {
  return `<section class="business-band">
    <div class="shell business-inner">
      <div class="business-copy">
        <span class="eyebrow">商业小镇</span>
        <h2>卖得多，就一定赚得多吗？</h2>
        <p>一杯果汁卖 6 元，原料 2.2 元，还有摊位费。只有把收入、成本、利润分开算，才知道这一天到底怎么样。</p>
        <div class="business-actions">
          <a class="btn btn--orange" href="${toHref('/tools/business-simulator/', 0)}">开一家小店 ${icons.arrow}</a>
          <a class="link-arrow" href="${toHref('/topics/business/', 0)}">读商业专题 ${icons.arrow}</a>
        </div>
      </div>
      <div class="receipt" aria-hidden="true">
        <div class="receipt-head">
          <strong>果汁小摊 · 一天</strong>
          <span>示例账本</span>
        </div>
        <ul>
          <li><span>售价 × 销量</span><strong>6 × 80 = 480</strong></li>
          <li><span>原料成本</span><strong>− 176</strong></li>
          <li><span>摊位费</span><strong>− 60</strong></li>
          <li><span>包装</span><strong>− 24</strong></li>
          <li><span>其他</span><strong>− 12</strong></li>
        </ul>
        <div class="receipt-total"><span>利润</span><strong>+ 208 元</strong></div>
        <p class="receipt-note">教学示例数据，不是真实经营结果。</p>
      </div>
    </div>
  </section>`
}

function detectiveSection() {
  return `<section class="section detective">
    <div class="shell">
      <div class="detective-grid">
        <div class="case-file">
          <span class="case-stamp">已结案</span>
          <p class="eyebrow">消费侦探社 · 案例 07</p>
          <h2>“买一送一”，真的省钱了吗？</h2>
          <p>侦探记录：当商品单价为 20 元时，买一送一相当于五折；但如果你原本只需要一件，第二件就是多出来的支出。折扣只对“本来就要买的东西”有意义。</p>
          <div class="case-meta">
            <span>${icons.search}线索：先问需不需要，再算划不划算</span>
          </div>
          <a class="btn btn--soft btn--sm" href="${toHref('/topics/consumption/', 0)}">进入侦探社 ${icons.arrow}</a>
        </div>
        <ul class="clue-list">
          <li><span class="clue-tag">A</span><div><strong>需要 vs 想要</strong><p>不买会带来麻烦，才是需要。</p></div></li>
          <li><span class="clue-tag">B</span><div><strong>单价思维</strong><p>总价便宜，不一定单价低。</p></div></li>
          <li><span class="clue-tag">C</span><div><strong>24 小时规则</strong><p>想要但不急，等一天再决定。</p></div></li>
          <li class="clue-cta"><a href="${toHref('/games/', 0)}">玩消费陷阱识别 ${icons.arrow}</a></li>
        </ul>
      </div>
    </div>
  </section>`
}

const curveSvg = `<svg class="econ-chart" viewBox="0 0 420 240" role="img" aria-label="供给与需求曲线示意图：需求曲线向下，供给曲线向上，交叉处是平衡价格">
  <defs>
    <pattern id="econDots" width="16" height="16" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="1" fill="#c8bfd9" opacity=".8"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="420" height="240" fill="url(#econDots)"/>
  <path d="M52 24v168h330" fill="none" stroke="#4a4460" stroke-width="2"/>
  <path d="M60 44c70 30 110 90 150 146" fill="none" stroke="#C2551F" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M210 40c-40 50-40 110-40 152" fill="none" stroke="#2C7A85" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="171" cy="139" r="6" fill="#F5C64F" stroke="#4a4460" stroke-width="2"/>
  <path d="M171 139h-108" stroke="#4a4460" stroke-width="1.6" stroke-dasharray="5 5"/>
  <path d="M171 139v-114" stroke="#4a4460" stroke-width="1.6" stroke-dasharray="5 5"/>
  <text x="214" y="70" fill="#C2551F" font-size="12">需求</text>
  <text x="86" y="170" fill="#2C7A85" font-size="12">供给</text>
  <text x="116" y="228" fill="#4a4460" font-size="11">数量</text>
  <text x="58" y="36" fill="#4a4460" font-size="11">价格</text>
</svg>`

function economicsSection() {
  return `<section class="section econ">
    <div class="shell econ-panel">
      <div class="econ-copy">
        <span class="eyebrow">奇妙经济学实验室</span>
        <h2>价格背后，有一只看不见的手</h2>
        <p>下雨天雨伞为什么变贵？限量款为什么总是很贵？当想买的人变多、能卖的东西没变，价格就会往上走。反过来，货多客少，价格就会松动。</p>
        <div class="econ-actions">
          <a class="btn" href="${toHref('/tools/supply-demand/', 0)}">拖动供需，看价格变化 ${icons.arrow}</a>
          <a class="link-arrow" href="${toHref('/topics/economics/', 0)}">经济学专题 ${icons.arrow}</a>
        </div>
        <ul class="econ-chips">
          <li>稀缺性</li><li>机会成本</li><li>供给与需求</li><li>通货膨胀</li>
        </ul>
      </div>
      <figure class="econ-figure">
        ${curveSvg}
        <figcaption>简化教学模型：曲线交叉处表示供需大致平衡时的价格。</figcaption>
      </figure>
    </div>
  </section>`
}

function storiesSection() {
  const picks = [stories[0], stories[1], stories[4]]
  return `<section class="section stories-home">
    <div class="shell">
      ${sectionHead({ eyebrow: 'Story House', title: '财富故事馆', desc: '历史里藏着最好的财商课。读一个故事，记住一个道理。', href: '/stories/', linkLabel: '全部故事', depth: 0 })}
      <div class="story-grid">
        ${picks
          .map(
            (story) => `<a class="story-card reveal" href="${toHref('/stories/#story-' + story.slug, 0)}" style="--accent:${story.accent}">
              <img src="${toAsset(story.cover, 0)}" alt="" width="520" height="320" loading="lazy" decoding="async">
              <div>
                <span class="story-era">${esc(story.era)}</span>
                <h3>${esc(story.title)}</h3>
                <p>${esc(story.summary)}</p>
                <span class="story-more">读故事 ${icons.arrow}</span>
              </div>
            </a>`
          )
          .join('')}
      </div>
    </div>
  </section>`
}

function challengeSection() {
  const today = pickByDate(challenges, 'challenge')
  const letters = ['A', 'B', 'C', 'D']
  return `<section class="section daily-challenge" data-challenge>
    <div class="shell challenge-panel">
      <div class="challenge-copy">
        <span class="eyebrow">每日财商挑战</span>
        <h2>今天这道题，你会怎么选？</h2>
        <p>每天一道小题，练的是判断力。选错也没关系，看解析比答对更重要。</p>
        <ul class="challenge-stats">
          <li><strong class="num">${challenges.length}</strong><span>道常驻题目</span></li>
          <li><strong class="num">8</strong><span>个知识专题</span></li>
        </ul>
        <a class="link-arrow" href="${toHref('/challenges/', 0)}">挑战更多题目 ${icons.arrow}</a>
      </div>
      <div class="quiz-card" data-quiz data-quiz-id="${today.id}">
        <div class="quiz-head">
          <span class="chip chip--accent">${esc(today.level)}</span>
          <span class="quiz-topic">${esc(today.topic)}</span>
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
    </div>
  </section>`
}

function toolsSection() {
  return `<section class="section tools-home">
    <div class="shell">
      ${sectionHead({ eyebrow: 'Playground', title: '五个可以动手玩的财商实验', desc: '所有金额都是虚拟金币。调一调数字，看看会发生什么。', href: '/tools/', linkLabel: '进入财商实验室', depth: 0 })}
      <div class="tool-strip">
        ${tools.map((tool, index) => toolCard(tool, 0, index)).join('')}
      </div>
    </div>
  </section>`
}

function latestSection() {
  const picks = [
    articles.find((item) => item.slug === 'barter-start'),
    articles.find((item) => item.slug === 'save-plan'),
    articles.find((item) => item.slug === 'supply-demand')
  ].filter(Boolean)
  return `<section class="section latest">
    <div class="shell">
      ${sectionHead({ eyebrow: 'Start Here', title: '第一次来？从这三篇开始', desc: '分别来自钱币博物馆、储蓄与梦想银行、奇妙经济学，读完就有完整的基础框架。', href: '/explore/', linkLabel: '全部文章', depth: 0 })}
      <div class="card-grid card-grid--3">
        ${picks.map((item) => articleCard(item, 0, { showGoal: true })).join('')}
      </div>
    </div>
  </section>`
}

function parentsNote() {
  return `<section class="parents-note">
    <div class="shell parents-note-inner">
      <div class="parents-note-icon">${icons.shield}</div>
      <div>
        <h2>给家长的一句话</h2>
        <p>本站不推荐任何金融产品，不涉及真实支付，也不收集儿童个人金融信息。所有模拟器都使用虚拟金额，适合亲子一起操作、一起讨论。</p>
      </div>
      <a class="btn btn--ghost btn--sm" href="${toHref('/for-parents/', 0)}">阅读家长说明</a>
    </div>
  </section>`
}

export function renderHomePage() {
  const featured = pickByDate(articles, 'daily')
  const content = `${hero()}
    ${dailyTicket(featured)}
    <script type="application/json" data-daily-data>${dailyJson}</script>
    ${worldsSection()}
    ${pocketSection()}
    ${businessSection()}
    ${detectiveSection()}
    ${economicsSection()}
    ${storiesSection()}
    ${challengeSection()}
    ${toolsSection()}
    ${latestSection()}
    ${parentsNote()}`

  return pageShell({
    depth: 0,
    path: '/',
    title: 'MoneyWonder 少年财商启蒙馆｜钱的世界，原来这么奇妙',
    description:
      '面向中国小学 1—6 年级的财商启蒙网站：钱币历史、储蓄与梦想、消费侦探、零花钱预算、商业经营、奇妙经济学、银行财富与人生智慧，配有 41 篇原创文章和 5 个互动模拟器。',
    script: '/src/pages/home.js',
    bodyClass: 'page-home',
    content,
    jsonLd: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'MoneyWonder 少年财商启蒙馆',
      alternateName: 'MoneyWonder',
      url: 'https://zideer.github.io/moneywonder/',
      description: '一座可以探索的儿童金融与经济知识博物馆。',
      inLanguage: 'zh-CN',
      publisher: {
        '@type': 'Organization',
        name: 'MoneyWonder 少年财商启蒙馆'
      }
    })
  })
}
