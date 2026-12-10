/**
 * MoneyWonder 插画生成器
 * 统一风格的本地 SVG 插画：奶油底 + 圆角几何 + 硬币/储蓄罐/商店等图形母题。
 * 运行：npm run gen:images
 */
import { mkdirSync, writeFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { articles } from '../src/data/articles.js'
import { topics } from '../src/data/topics.js'
import { tools } from '../src/data/tools.js'
import { stories } from '../src/data/stories.js'

const root = resolve('.')
const IMG = join(root, 'public', 'assets', 'images')

const palettes = {
  'money-history': { a: '#B3831C', b: '#F5C64F', c: '#FFE9A8', tint: '#FBF1D8', deep: '#7A5A10' },
  saving: { a: '#1F6B4F', b: '#7FC6A0', c: '#D6EEE1', tint: '#E7F2EC', deep: '#14503A' },
  consumption: { a: '#C2551F', b: '#F2A46E', c: '#FFD9BF', tint: '#FCEEE4', deep: '#8E3A12' },
  budget: { a: '#2C7A85', b: '#8FCAD2', c: '#D3ECEF', tint: '#E6F2F4', deep: '#1C5560' },
  business: { a: '#A8482C', b: '#F2B58E', c: '#FFDCC6', tint: '#FBEBE5', deep: '#77301C' },
  economics: { a: '#5B4B8A', b: '#A99BD1', c: '#DED7F0', tint: '#EEEAF6', deep: '#403466' },
  banking: { a: '#34556E', b: '#A9C4D6', c: '#D8E6EE', tint: '#E9EEF2', deep: '#223C50' },
  'life-values': { a: '#8B5E3C', b: '#C9A98C', c: '#EDDCCB', tint: '#F7EFE7', deep: '#5F3C25' },
  neutral: { a: '#5B6B5F', b: '#B9C9BE', c: '#E4EDE6', tint: '#F2F5F1', deep: '#3C4A40' }
}

function prng(seedText) {
  let seed = 0
  for (let i = 0; i < seedText.length; i += 1) seed = (seed * 31 + seedText.charCodeAt(i)) % 2147483647
  return function next() {
    seed = (seed * 48271) % 2147483647
    return seed / 2147483647
  }
}

const money = (color = '#8A6210') =>
  `<text x="0" y="4" text-anchor="middle" font-family="Georgia, serif" font-size="42" font-weight="700" fill="${color}">¥</text>`

/* ---------------- 图形母题 ---------------- */

const motifs = {
  coin(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="4" cy="10" rx="44" ry="42" fill="${p.deep}" opacity=".16"/>
      <circle r="44" fill="${p.b}" stroke="${p.a}" stroke-width="2.5"/>
      <circle r="34" fill="${p.c}"/>
      ${money(p.deep)}
      <path d="M-30-24a34 34 0 0 1 22-14" stroke="#fff" stroke-width="4" fill="none" opacity=".55" stroke-linecap="round"/>
    </g>`
  },
  coinStack(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="52" rx="62" ry="14" fill="${p.deep}" opacity=".14"/>
      <rect x="-50" y="18" width="100" height="30" rx="15" fill="${p.b}"/>
      <ellipse cx="0" cy="18" rx="50" ry="13" fill="${p.c}"/>
      <rect x="-50" y="-6" width="100" height="30" rx="15" fill="${p.b}"/>
      <ellipse cx="0" cy="-6" rx="50" ry="13" fill="${p.c}"/>
      <rect x="-50" y="-30" width="100" height="30" rx="15" fill="${p.b}"/>
      <ellipse cx="0" cy="-30" rx="50" ry="13" fill="${p.c}"/>
      <ellipse cx="0" cy="-30" rx="33" ry="8" fill="${p.a}" opacity=".25"/>
      <circle cx="0" cy="-58" r="26" fill="${p.b}" stroke="${p.a}" stroke-width="2"/>
      <circle cx="0" cy="-58" r="18" fill="${p.c}"/>
      <text x="0" y="-51" text-anchor="middle" font-family="Georgia, serif" font-size="25" font-weight="700" fill="${p.deep}">¥</text>
    </g>`
  },
  piggy(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="46" rx="60" ry="12" fill="${p.deep}" opacity=".14"/>
      <ellipse cx="0" cy="6" rx="56" ry="44" fill="${p.b}"/>
      <ellipse cx="-6" cy="-2" rx="34" ry="26" fill="${p.c}" opacity=".55"/>
      <path d="M-56-10c-16-2-22 10-12 20 4 4 10 6 16 6" fill="${p.b}"/>
      <circle cx="44" cy="2" r="11" fill="${p.deep}" opacity=".18"/>
      <circle cx="50" cy="-2" r="4" fill="${p.deep}"/>
      <rect x="-16" y="-46" width="34" height="8" rx="4" fill="${p.a}"/>
      <path d="M-30-34c-4-12 6-20 18-18" stroke="${p.a}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M-38 46v12M30 46v12" stroke="${p.b}" stroke-width="12" stroke-linecap="round"/>
      <circle cx="-22" cy="-8" r="3.4" fill="${p.deep}"/>
      <path d="M-40 16c8 6 18 6 26 0" stroke="${p.deep}" stroke-width="2.4" fill="none" opacity=".3" stroke-linecap="round"/>
    </g>`
  },
  shop(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="66" rx="72" ry="12" fill="${p.deep}" opacity=".14"/>
      <rect x="-58" y="-14" width="116" height="76" rx="6" fill="${p.c}"/>
      <rect x="-58" y="-14" width="116" height="76" rx="6" fill="none" stroke="${p.a}" stroke-width="2" opacity=".35"/>
      <path d="M-66-32h132l-8 22H-58Z" fill="${p.a}"/>
      <path d="M-44-32h20l-6 22h-20Zm40 0h20l6 22H-6Z" fill="#fff" opacity=".65"/>
      <rect x="-44" y="14" width="30" height="48" rx="3" fill="${p.a}" opacity=".7"/>
      <rect x="8" y="10" width="36" height="26" rx="3" fill="#fff" stroke="${p.a}" stroke-width="2" opacity=".9"/>
      <path d="M26 10v26M8 23h36" stroke="${p.a}" stroke-width="2"/>
      <circle cx="0" cy="-46" r="15" fill="${p.b}" stroke="${p.a}" stroke-width="2"/>
      <text x="0" y="-40" text-anchor="middle" font-family="Georgia, serif" font-size="17" font-weight="700" fill="${p.deep}">¥</text>
    </g>`
  },
  bank(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="64" rx="76" ry="12" fill="${p.deep}" opacity=".14"/>
      <path d="M-70-14 0-52l70 38Z" fill="${p.a}"/>
      <rect x="-62" y="-14" width="124" height="8" fill="${p.b}"/>
      <rect x="-52" y="-6" width="12" height="52" fill="${p.b}"/>
      <rect x="-22" y="-6" width="12" height="52" fill="${p.b}"/>
      <rect x="10" y="-6" width="12" height="52" fill="${p.b}"/>
      <rect x="42" y="-6" width="12" height="52" fill="${p.b}"/>
      <rect x="-66" y="46" width="132" height="14" rx="3" fill="${p.a}"/>
      <circle cx="0" cy="18" r="16" fill="${p.c}" stroke="${p.a}" stroke-width="2"/>
      <text x="0" y="24" text-anchor="middle" font-family="Georgia, serif" font-size="17" font-weight="700" fill="${p.deep}">¥</text>
    </g>`
  },
  cart(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="48" rx="58" ry="10" fill="${p.deep}" opacity=".13"/>
      <path d="M-66-30h16l12 44h56l12-32H-38" fill="none" stroke="${p.a}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-38-18h70" stroke="${p.b}" stroke-width="4" opacity=".7"/>
      <circle cx="-14" cy="30" r="9" fill="${p.a}"/><circle cx="30" cy="30" r="9" fill="${p.a}"/>
      <circle cx="-14" cy="30" r="3.4" fill="${p.c}"/><circle cx="30" cy="30" r="3.4" fill="${p.c}"/>
      <rect x="-30" y="-52" width="26" height="22" rx="4" fill="${p.b}"/>
      <rect x="4" y="-46" width="20" height="18" rx="4" fill="${p.c}"/>
    </g>`
  },
  chart(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-64" y="-48" width="128" height="96" rx="10" fill="#fff" stroke="${p.a}" stroke-width="2" opacity=".92"/>
      <path d="M-50 30h100M-50-32v62" stroke="${p.deep}" stroke-width="2" opacity=".35"/>
      <rect x="-40" y="4" width="16" height="26" rx="3" fill="${p.b}"/>
      <rect x="-16" y="-8" width="16" height="38" rx="3" fill="${p.b}"/>
      <rect x="8" y="-22" width="16" height="52" rx="3" fill="${p.a}"/>
      <path d="M-44-14 -20-26 2-36 24-40" stroke="${p.a}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M24-40h-9M24-40v9" stroke="${p.a}" stroke-width="3" stroke-linecap="round"/>
    </g>`
  },
  scale(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="58" rx="60" ry="10" fill="${p.deep}" opacity=".13"/>
      <path d="M0-50v100M-30 50h60" stroke="${p.a}" stroke-width="7" stroke-linecap="round"/>
      <path d="M-64-30h128" stroke="${p.a}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="0" cy="-50" r="8" fill="${p.b}"/>
      <path d="M-64-30-84 10a20 20 0 0 0 40 0Z" fill="${p.b}" opacity=".9"/>
      <path d="M64-30 44 10a20 20 0 0 0 40 0Z" fill="${p.c}"/>
      <circle cx="-64" cy="10" r="9" fill="${p.a}"/>
    </g>`
  },
  notebook(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-52" y="-60" width="104" height="120" rx="10" fill="${p.b}"/>
      <rect x="-52" y="-60" width="16" height="120" rx="8" fill="${p.a}"/>
      <rect x="-30" y="-46" width="66" height="26" rx="4" fill="#fff" opacity=".9"/>
      <path d="M-30-6h66M-30 14h66M-30 34h40" stroke="${p.deep}" stroke-width="4" opacity=".35" stroke-linecap="round"/>
      <circle cx="-38" cy="-36" r="3" fill="${p.c}"/><circle cx="-38" cy="0" r="3" fill="${p.c}"/><circle cx="-38" cy="36" r="3" fill="${p.c}"/>
      <path d="M22 40l10 10 20-24" stroke="${p.a}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`
  },
  book(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="52" rx="54" ry="9" fill="${p.deep}" opacity=".13"/>
      <path d="M0-42C-18-54-44-56-56-50v92c12-6 38-4 56 8Z" fill="${p.b}"/>
      <path d="M0-42C18-54 44-56 56-50v92c-12-6-38-4-56 8Z" fill="${p.c}"/>
      <path d="M0-42v92" stroke="${p.a}" stroke-width="3"/>
      <path d="M-42-38c8 2 16 5 24 10M-42-24c8 2 16 5 24 10M-42-10c8 2 16 5 24 10" stroke="${p.a}" stroke-width="2" opacity=".3" fill="none"/>
      <path d="M20-30h22M20-16h22M20-2h16" stroke="${p.a}" stroke-width="3" opacity=".35" stroke-linecap="round"/>
    </g>`
  },
  sprout(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="52" rx="42" ry="9" fill="${p.deep}" opacity=".13"/>
      <path d="M-30 54h60l-8 22H-22Z" fill="${p.b}"/>
      <path d="M-30 54h60" stroke="${p.a}" stroke-width="4"/>
      <path d="M0 54V-24" stroke="${p.a}" stroke-width="5" stroke-linecap="round"/>
      <path d="M0-10c-26 0-38-16-36-36 22-2 36 12 36 36Z" fill="${p.b}"/>
      <path d="M0-24c22-4 34-20 32-42-20 0-32 16-32 42Z" fill="${p.a}" opacity=".8"/>
      <circle cx="18" cy="-52" r="6" fill="${p.c}"/>
    </g>`
  },
  factory(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="58" rx="72" ry="11" fill="${p.deep}" opacity=".13"/>
      <path d="M-58 58V-6l30-14v20l28-16v20l28-18v72Z" fill="${p.b}"/>
      <rect x="-58" y="20" width="116" height="38" fill="${p.c}" opacity=".8"/>
      <rect x="-52" y="-58" width="14" height="52" fill="${p.a}"/>
      <rect x="-24" y="-46" width="14" height="40" fill="${p.a}"/>
      <circle cx="-45" cy="-68" r="10" fill="${p.b}" opacity=".7"/>
      <circle cx="-28" cy="-82" r="13" fill="${p.b}" opacity=".45"/>
      <rect x="-40" y="28" width="20" height="18" rx="2" fill="#fff" opacity=".8"/>
      <rect x="-4" y="28" width="20" height="18" rx="2" fill="#fff" opacity=".8"/>
      <circle cx="38" cy="6" r="12" fill="${p.c}" stroke="${p.a}" stroke-width="2"/>
    </g>`
  },
  receipt(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-44-64h88v120l-12-8-10 8-10-8-10 8-10-8-10 8-10-8-8 8Z" fill="#fff" stroke="${p.a}" stroke-width="2"/>
      <path d="M-28-44h56M-28-26h56M-28-8h34" stroke="${p.deep}" stroke-width="3.4" opacity=".28" stroke-linecap="round"/>
      <path d="M-28 12h56" stroke="${p.deep}" stroke-width="2" opacity=".2" stroke-dasharray="4 4"/>
      <text x="14" y="40" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-weight="700" fill="${p.a}">¥</text>
      <path d="M-28 50h56" stroke="${p.a}" stroke-width="3"/>
    </g>`
  },
  magnifier(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <circle r="40" fill="#fff" opacity=".75"/>
      <circle r="40" fill="none" stroke="${p.a}" stroke-width="9"/>
      <path d="M28 28 56 56" stroke="${p.a}" stroke-width="13" stroke-linecap="round"/>
      <path d="M-12-14c6-8 18-10 26-4" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".9"/>
      <text x="0" y="12" text-anchor="middle" font-family="Georgia, serif" font-size="34" font-weight="700" fill="${p.a}">?</text>
    </g>`
  },
  tag(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) rotate(-12) scale(${s})">
      <path d="M-42-34h54l30 30-32 32-52-52Z" fill="${p.b}" stroke="${p.a}" stroke-width="2.4"/>
      <circle cx="-26" cy="-18" r="6" fill="#fff" stroke="${p.a}" stroke-width="2"/>
      <text x="0" y="10" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-weight="700" fill="${p.deep}">-30%</text>
    </g>`
  },
  jar(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="54" rx="46" ry="9" fill="${p.deep}" opacity=".13"/>
      <path d="M-38-30h76v70a12 12 0 0 1-12 12h-52a12 12 0 0 1-12-12Z" fill="#fff" opacity=".8" stroke="${p.b}" stroke-width="3"/>
      <rect x="-42" y="-42" width="84" height="16" rx="6" fill="${p.a}"/>
      <ellipse cx="-12" cy="30" rx="11" ry="8" fill="${p.b}"/>
      <ellipse cx="14" cy="30" rx="11" ry="8" fill="${p.c}"/>
      <circle cx="-2" cy="20" r="10" fill="${p.b}"/>
    </g>`
  },
  target(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <circle r="46" fill="#fff" opacity=".9"/>
      <circle r="46" fill="none" stroke="${p.a}" stroke-width="3"/>
      <circle r="30" fill="none" stroke="${p.b}" stroke-width="9"/>
      <circle r="12" fill="${p.a}"/>
      <path d="M-46-46 6 6" stroke="${p.deep}" stroke-width="4" opacity=".5" stroke-linecap="round"/>
    </g>`
  },
  shield(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0-52 46-34v30C46 22 26 42 0 54-26 42-46 22-46-4v-30Z" fill="${p.b}" stroke="${p.a}" stroke-width="2.6"/>
      <path d="M-18 0 2 20 30-12" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`
  },
  envelope(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-54" y="-38" width="108" height="76" rx="8" fill="${p.c}" stroke="${p.a}" stroke-width="2.4"/>
      <path d="M-54-30 0 8l54-38" fill="none" stroke="${p.a}" stroke-width="3"/>
      <circle cx="26" cy="-24" r="14" fill="${p.b}" stroke="${p.a}" stroke-width="2"/>
      <text x="26" y="-18" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="700" fill="${p.deep}">¥</text>
    </g>`
  },
  checklist(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-44" y="-56" width="88" height="112" rx="8" fill="#fff" stroke="${p.a}" stroke-width="2.4"/>
      <rect x="-16" y="-64" width="32" height="16" rx="5" fill="${p.a}"/>
      <path d="M-26-32h12v12h-12zM-26-2h12v12h-12zM-26 28h12v12h-12z" fill="${p.b}" opacity=".7"/>
      <path d="M-6-26h28M-6 4h28M-6 34h20" stroke="${p.deep}" stroke-width="3.4" opacity=".3" stroke-linecap="round"/>
    </g>`
  },
  phone(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-32" y="-56" width="64" height="112" rx="12" fill="${p.deep}"/>
      <rect x="-26" y="-48" width="52" height="90" rx="7" fill="${p.c}"/>
      <path d="M-10-30h20v20h-20z" fill="none" stroke="${p.a}" stroke-width="3"/>
      <path d="M-14-8h28M-14 4h20" stroke="${p.a}" stroke-width="3" opacity=".5" stroke-linecap="round"/>
      <circle cx="0" cy="50" r="5" fill="${p.b}"/>
      <circle cx="30" cy="-40" r="14" fill="${p.b}" stroke="${p.a}" stroke-width="2"/>
      <text x="30" y="-34" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="700" fill="${p.deep}">¥</text>
    </g>`
  },
  paperMoney(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) rotate(-6) scale(${s})">
      <rect x="-62" y="-34" width="124" height="68" rx="6" fill="${p.c}" stroke="${p.a}" stroke-width="2.4"/>
      <rect x="-52" y="-24" width="104" height="48" rx="3" fill="none" stroke="${p.b}" stroke-width="2"/>
      <circle cx="-24" cy="0" r="14" fill="${p.b}" opacity=".7"/>
      <text x="-24" y="6" text-anchor="middle" font-family="Georgia, serif" font-size="16" font-weight="700" fill="${p.deep}">¥</text>
      <path d="M2-12h34M2 0h34M2 12h24" stroke="${p.a}" stroke-width="2.6" opacity=".4" stroke-linecap="round"/>
    </g>`
  },
  loaf(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="34" rx="52" ry="9" fill="${p.deep}" opacity=".13"/>
      <path d="M-48 10c-6-30 20-44 48-44s54 14 48 44z" fill="${p.b}"/>
      <path d="M-48 10h96v14a10 10 0 0 1-10 10H-38a10 10 0 0 1-10-10Z" fill="${p.c}"/>
      <path d="M-20-24 -8-6M2-28l12 20M24-26l10 16" stroke="${p.a}" stroke-width="4" opacity=".5" stroke-linecap="round"/>
    </g>`
  },
  tulip(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 40V-8" stroke="${p.a}" stroke-width="5" stroke-linecap="round"/>
      <path d="M0 14c-20 0-30-12-28-28 16-2 26 10 28 28Zm0 6c20 0 30-12 28-28-16-2-26 10-28 28Z" fill="${p.b}" opacity=".8"/>
      <path d="M-20-28c0-18 8-28 20-34 12 6 20 16 20 34 0 12-8 20-20 20s-20-8-20-20Z" fill="${p.a}"/>
      <path d="M-20-28c6 0 10 4 10 10 0-8 4-14 10-16 6 2 10 8 10 16 0-6 4-10 10-10" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>
    </g>`
  },
  boat(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-64 20h128l-18 26H-46Z" fill="${p.a}"/>
      <path d="M-6 20V-46" stroke="${p.deep}" stroke-width="4"/>
      <path d="M-6-44c26 6 38 24 34 48H-6Z" fill="${p.c}" stroke="${p.b}" stroke-width="2"/>
      <path d="M-64 52c14 8 26 8 40 0 14 8 26 8 40 0" stroke="${p.b}" stroke-width="4" fill="none" stroke-linecap="round"/>
    </g>`
  },
  questionCard(x, y, s, p) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-54" y="-58" width="108" height="116" rx="12" fill="#fff" stroke="${p.a}" stroke-width="2.4"/>
      <text x="0" y="-4" text-anchor="middle" font-family="Georgia, serif" font-size="52" font-weight="700" fill="${p.b}">?</text>
      <path d="M-30 34h60" stroke="${p.a}" stroke-width="4" opacity=".35" stroke-linecap="round"/>
      <circle cx="40" cy="-44" r="10" fill="${p.b}" opacity=".6"/>
    </g>`
  }
}

/* ---------------- 场景背景 ---------------- */

function backdrop(variant, p) {
  const common = `<rect width="640" height="400" fill="${p.tint}"/>
    <circle cx="560" cy="60" r="120" fill="${p.c}" opacity=".55"/>
    <circle cx="58" cy="360" r="96" fill="${p.b}" opacity=".16"/>
    <g fill="${p.deep}" opacity=".10">${Array.from({ length: 12 }, (_, i) => `<circle cx="${28 + (i % 6) * 24}" cy="${24 + Math.floor(i / 6) * 24}" r="2"/>`).join('')}</g>`

  const shapes = [
    `<path d="M0 330c90-46 190-16 280 6s190 26 280-10 80-26 80-26" fill="none" stroke="${p.b}" stroke-width="3" opacity=".5"/>`,
    `<path d="M470-30 660 60v-90Z" fill="${p.b}" opacity=".22"/><path d="M0 400V210l150 190Z" fill="${p.b}" opacity=".14"/>`,
    `<circle cx="320" cy="200" r="150" fill="none" stroke="${p.b}" stroke-width="2" opacity=".35"/><circle cx="320" cy="200" r="196" fill="none" stroke="${p.b}" stroke-width="1.5" opacity=".2"/>`,
    `<path d="M0 300q160-90 320-20t320-10v130H0Z" fill="${p.b}" opacity=".14"/>`
  ]
  return `<g>${common}${shapes[variant % shapes.length]}
    <ellipse cx="330" cy="332" rx="210" ry="26" fill="${p.deep}" opacity=".07"/></g>`
}

/* ---------------- 封面合成 ---------------- */

function cover({ seed, palette, picks, variant }) {
  const rnd = prng(seed)
  const p = palette
  const positions = [
    [
      { x: 392, y: 236, s: 1.62 },
      { x: 146, y: 300, s: 1.02 },
      { x: 518, y: 96, s: 0.62 }
    ],
    [
      { x: 232, y: 228, s: 1.5 },
      { x: 468, y: 300, s: 1.0 },
      { x: 526, y: 100, s: 0.64 }
    ],
    [
      { x: 320, y: 218, s: 1.6 },
      { x: 118, y: 316, s: 0.88 },
      { x: 516, y: 302, s: 0.78 }
    ],
    [
      { x: 408, y: 244, s: 1.52 },
      { x: 150, y: 194, s: 0.9 },
      { x: 300, y: 348, s: 0.58 }
    ]
  ][variant % 4]

  const order = [...picks]
  // 主图形放在最后，保证层级在上
  const items = positions
    .map((pos, index) => {
      const key = order[index % order.length]
      const fn = motifs[key]
      if (!fn) return ''
      const jitter = rnd() * 10 - 5
      return fn(pos.x + jitter, pos.y, pos.s, p)
    })
    .join('')

  const decorations = Array.from({ length: 5 }, () => {
    const x = 40 + rnd() * 560
    const y = 40 + rnd() * 300
    const r = 3 + rnd() * 6
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${p.b}" opacity=".38"/>`
  }).join('')

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" width="640" height="400" role="img">
  <defs><clipPath id="frame"><rect width="640" height="400" rx="0"/></clipPath></defs>
  <g clip-path="url(#frame)">${backdrop(variant, p)}${decorations}${items}</g>
</svg>
`
}

const themeMotifs = {
  'money-history': ['coinStack', 'paperMoney', 'coin', 'bank', 'tag', 'envelope'],
  saving: ['piggy', 'jar', 'target', 'coin', 'chart', 'coinStack'],
  consumption: ['cart', 'tag', 'magnifier', 'coin', 'cart', 'shop'],
  budget: ['notebook', 'checklist', 'chart', 'jar', 'coin', 'envelope'],
  business: ['shop', 'receipt', 'factory', 'cart', 'chart', 'loaf'],
  economics: ['scale', 'chart', 'tag', 'shop', 'coin', 'target'],
  banking: ['bank', 'coin', 'shield', 'chart', 'envelope', 'jar'],
  'life-values': ['sprout', 'book', 'coinStack', 'envelope', 'target', 'shield'],
  neutral: ['coin', 'notebook', 'sprout', 'book', 'chart', 'shield']
}

const specialMotifs = {
  'barter-start': ['coin', 'loaf', 'cart'],
  'shell-money': ['coinStack', 'envelope', 'tag'],
  'paper-money': ['paperMoney', 'coin', 'receipt'],
  'digital-pay': ['phone', 'coin', 'receipt'],
  'rmb-design': ['paperMoney', 'magnifier', 'tag'],
  'why-save': ['piggy', 'target', 'coin'],
  'saving-goal': ['target', 'piggy', 'checklist'],
  'save-plan': ['notebook', 'target', 'piggy'],
  'compound-interest': ['chart', 'coinStack', 'piggy'],
  'saving-vs-investing': ['scale', 'piggy', 'chart'],
  'need-or-want': ['cart', 'tag', 'checklist'],
  'compare-price': ['tag', 'cart', 'magnifier'],
  'discount-trap': ['tag', 'receipt', 'cart'],
  'impulse-buying': ['cart', 'questionCard', 'tag'],
  'shopping-list': ['checklist', 'notebook', 'cart'],
  'what-is-budget': ['notebook', 'checklist', 'coin'],
  'record-income': ['notebook', 'receipt', 'coin'],
  'fixed-variable': ['chart', 'notebook', 'scale'],
  'weekly-budget': ['checklist', 'notebook', 'target'],
  'emergency-buffer': ['shield', 'jar', 'coin'],
  'what-is-business': ['shop', 'coin', 'cart'],
  'revenue-profit': ['receipt', 'chart', 'coinStack'],
  cost: ['receipt', 'factory', 'scale'],
  pricing: ['tag', 'receipt', 'scale'],
  'supply-chain': ['factory', 'cart', 'boat'],
  'what-is-economics': ['scale', 'chart', 'questionCard'],
  scarcity: ['scale', 'tag', 'chart'],
  'opportunity-cost': ['scale', 'target', 'cart'],
  'supply-demand': ['chart', 'scale', 'tag'],
  inflation: ['chart', 'coin', 'tag'],
  'bank-daily': ['bank', 'envelope', 'coin'],
  'deposit-loan': ['bank', 'coinStack', 'envelope'],
  'loan-interest': ['coinStack', 'chart', 'bank'],
  'risk-insurance': ['shield', 'scale', 'bank'],
  'invest-loss': ['chart', 'scale', 'questionCard'],
  'money-from-work': ['loaf', 'coin', 'sprout'],
  'knowledge-skills': ['book', 'sprout', 'target'],
  honesty: ['shield', 'shop', 'book'],
  sharing: ['envelope', 'sprout', 'coin'],
  'time-resource': ['target', 'chart', 'notebook'],
  'responsible-money': ['checklist', 'scale', 'coin']
}

/* 1. 专题封面 */
for (const topic of topics) {
  const p = palettes[topic.slug]
  const picks = (themeMotifs[topic.slug] || themeMotifs.neutral).slice(0, 3)
  writeFile(
    join(IMG, 'topics', `${topic.slug}.svg`),
    cover({ seed: `topic-${topic.slug}`, palette: p, picks, variant: topics.indexOf(topic) % 4 })
  )
}

/* 2. 文章封面 */
for (const article of articles) {
  const p = palettes[article.topic] || palettes.neutral
  const pool = specialMotifs[article.slug] || themeMotifs[article.topic] || themeMotifs.neutral
  const picks = pool.slice(0, 3)
  writeFile(
    join(IMG, 'articles', `${article.slug}.svg`),
    cover({
      seed: article.slug,
      palette: p,
      picks,
      variant: article.slug.length % 4
    })
  )
}

/* 3. 工具封面 */
const toolPicks = {
  budget: ['notebook', 'chart', 'coin'],
  savings: ['piggy', 'target', 'coin'],
  'business-simulator': ['shop', 'receipt', 'chart'],
  'supply-demand': ['scale', 'chart', 'tag'],
  'shopping-challenge': ['cart', 'tag', 'magnifier']
}
for (const tool of tools) {
  writeFile(
    join(IMG, 'tools', `${tool.slug}.svg`),
    cover({
      seed: `tool-${tool.slug}`,
      palette: {
        budget: palettes.budget,
        savings: palettes.saving,
        'business-simulator': palettes.business,
        'supply-demand': palettes.economics,
        'shopping-challenge': palettes.consumption
      }[tool.slug],
      picks: toolPicks[tool.slug],
      variant: 1
    })
  )
}

/* 4. 故事插画 */
const storyPicks = {
  jiaozi: ['paperMoney', 'coin', 'receipt'],
  tulip: ['tulip', 'tag', 'coin'],
  'market-day': ['shop', 'scale', 'coin'],
  'baker-ledger': ['loaf', 'receipt', 'chart'],
  'piggy-bank': ['piggy', 'target', 'coin'],
  zigong: ['paperMoney', 'book', 'coinStack'],
  'salt-road': ['boat', 'factory', 'coin'],
  'from-cash-to-code': ['phone', 'coin', 'paperMoney']
}
for (const story of stories) {
  writeFile(
    join(IMG, 'illustrations', `story-${story.slug}.svg`),
    cover({
      seed: `story-${story.slug}`,
      palette: palettes[story.accent === '#B3831C' ? 'money-history' : 'neutral'],
      picks: storyPicks[story.slug],
      variant: stories.indexOf(story) % 4
    })
  )
}

/* 5. 游戏封面 */
const gamePicks = {
  quiz: ['questionCard', 'coin', 'book'],
  price: ['tag', 'cart', 'magnifier'],
  traps: ['magnifier', 'tag', 'questionCard'],
  profit: ['receipt', 'chart', 'coinStack']
}
for (const [slug, picks] of Object.entries(gamePicks)) {
  writeFile(
    join(IMG, 'games', `${slug}.svg`),
    cover({ seed: `game-${slug}`, palette: palettes.neutral, picks, variant: 2 })
  )
}

/* 6. 场景插画 */
writeFile(
  join(IMG, 'illustrations', 'family-budget.svg'),
  cover({ seed: 'family', palette: palettes.budget, picks: ['notebook', 'piggy', 'coin'], variant: 0 })
)
writeFile(
  join(IMG, 'illustrations', 'classroom-market.svg'),
  cover({ seed: 'class-market', palette: palettes.business, picks: ['shop', 'cart', 'coin'], variant: 3 })
)
writeFile(
  join(IMG, 'illustrations', 'money-museum.svg'),
  cover({ seed: 'museum', palette: palettes['money-history'], picks: ['coinStack', 'bank', 'paperMoney'], variant: 1 })
)
writeFile(
  join(IMG, 'illustrations', 'economics-lab.svg'),
  cover({ seed: 'lab', palette: palettes.economics, picks: ['scale', 'chart', 'target'], variant: 2 })
)

/* ---------------- 角色 ---------------- */

function explorer() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 420" width="360" height="420" role="img">
  <defs>
    <linearGradient id="exBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#E6F2F4"/><stop offset="1" stop-color="#FBF1D8"/>
    </linearGradient>
  </defs>
  <rect width="360" height="420" rx="26" fill="url(#exBg)"/>
  <circle cx="300" cy="70" r="46" fill="#F8E3A8" opacity=".7"/>
  <g fill="#2C7A85" opacity=".14"><circle cx="42" cy="330" r="4"/><circle cx="66" cy="330" r="4"/><circle cx="90" cy="330" r="4"/></g>
  <ellipse cx="180" cy="368" rx="96" ry="16" fill="#16282B" opacity=".10"/>
  <!-- 腿 -->
  <path d="M144 292v54" stroke="#34556E" stroke-width="26" stroke-linecap="round"/>
  <path d="M216 292v54" stroke="#34556E" stroke-width="26" stroke-linecap="round"/>
  <path d="M120 350h48a12 12 0 0 1 0 24h-48a12 12 0 0 1 0-24Z" fill="#DD6B24"/>
  <path d="M192 350h48a12 12 0 0 1 0 24h-48a12 12 0 0 1 0-24Z" fill="#DD6B24"/>
  <!-- 身体 -->
  <path d="M180 168c-46 0-72 26-72 66v58c0 14 10 22 24 22h96c14 0 24-8 24-22v-58c0-40-26-66-72-66Z" fill="#2C7A85"/>
  <path d="M180 176v130h22c14 0 24-8 24-22v-62c0-24-10-42-28-52Z" fill="#3B8B96" opacity=".7"/>
  <path d="M180 196v72" stroke="#E6F2F4" stroke-width="4" opacity=".5"/>
  <!-- 背包 -->
  <path d="M232 208c22 4 34 20 34 44v40c-14 4-28-2-34-14Z" fill="#DD6B24"/>
  <path d="M240 236h16v30h-16Z" fill="#F0904A" opacity=".8"/>
  <!-- 手臂 -->
  <path d="M108 210c-10 26-8 52 2 74" stroke="#2C7A85" stroke-width="24" stroke-linecap="round" fill="none"/>
  <path d="M252 206c12 24 14 48 8 70" stroke="#2C7A85" stroke-width="24" stroke-linecap="round" fill="none"/>
  <circle cx="112" cy="292" r="15" fill="#F2C6A0"/>
  <circle cx="262" cy="284" r="15" fill="#F2C6A0"/>
  <!-- 放大镜 -->
  <g transform="translate(268 300) rotate(18)">
    <circle r="26" fill="#FFFDF9" opacity=".85" stroke="#1F6B4F" stroke-width="7"/>
    <circle r="26" fill="none" stroke="#1F6B4F" stroke-width="7"/>
    <path d="M18 18 40 42" stroke="#1F6B4F" stroke-width="9" stroke-linecap="round"/>
    <path d="M-9-10c4-6 12-8 18-3" stroke="#2C7A85" stroke-width="4" fill="none" stroke-linecap="round"/>
  </g>
  <!-- 头 -->
  <circle cx="180" cy="112" r="62" fill="#F2C6A0"/>
  <path d="M118 108c-2-42 26-66 62-66s64 24 62 66c-14-16-34-24-56-24-30 0-52 12-68 24Z" fill="#2E2A28"/>
  <path d="M124 96c-12-4-16 8-8 14" stroke="#2E2A28" stroke-width="6" fill="none" stroke-linecap="round"/>
  <circle cx="156" cy="118" r="6" fill="#2E2A28"/>
  <circle cx="204" cy="118" r="6" fill="#2E2A28"/>
  <circle cx="158" cy="116" r="2" fill="#fff"/>
  <circle cx="206" cy="116" r="2" fill="#fff"/>
  <path d="M166 142c8 8 20 8 28 0" stroke="#A8553A" stroke-width="4" fill="none" stroke-linecap="round"/>
  <circle cx="140" cy="136" r="8" fill="#F09C9C" opacity=".5"/>
  <circle cx="220" cy="136" r="8" fill="#F09C9C" opacity=".5"/>
  <!-- 帽子 -->
  <path d="M118 78c8-22 30-34 62-34s54 12 62 34c-38-10-86-10-124 0Z" fill="#1F6B4F"/>
  <path d="M112 78h136c6 0 8 6 4 9-42 14-102 14-144 0-4-3-2-9 4-9Z" fill="#2F8A67"/>
  <!-- 胸口硬币 -->
  <circle cx="180" cy="238" r="18" fill="#F5C64F" stroke="#B3831C" stroke-width="2"/>
  <text x="180" y="245" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-weight="700" fill="#7A5A10">¥</text>
</svg>
`
}

function buddy() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 420" width="360" height="420" role="img">
  <defs>
    <linearGradient id="bdBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FBF1D8"/><stop offset="1" stop-color="#E7F2EC"/>
    </linearGradient>
    <linearGradient id="bdBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFD977"/><stop offset="1" stop-color="#F5B93B"/>
    </linearGradient>
  </defs>
  <rect width="360" height="420" rx="26" fill="url(#bdBg)"/>
  <g fill="#1F6B4F" opacity=".14"><circle cx="48" cy="300" r="4"/><circle cx="72" cy="300" r="4"/><circle cx="96" cy="300" r="4"/></g>
  <ellipse cx="180" cy="376" rx="92" ry="15" fill="#16282B" opacity=".10"/>
  <!-- 腿 -->
  <path d="M136 300v50" stroke="#B3831C" stroke-width="24" stroke-linecap="round"/>
  <path d="M224 300v50" stroke="#B3831C" stroke-width="24" stroke-linecap="round"/>
  <rect x="104" y="342" width="62" height="26" rx="12" fill="#8B5E3C"/>
  <rect x="194" y="342" width="62" height="26" rx="12" fill="#8B5E3C"/>
  <!-- 天线 -->
  <path d="M180 76V48" stroke="#B3831C" stroke-width="8" stroke-linecap="round"/>
  <circle cx="180" cy="34" r="15" fill="#F5C64F" stroke="#B3831C" stroke-width="3"/>
  <text x="180" y="41" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="700" fill="#7A5A10">¥</text>
  <!-- 身体 -->
  <rect x="92" y="82" width="176" height="200" rx="52" fill="url(#bdBody)" stroke="#C9A227" stroke-width="3"/>
  <rect x="112" y="104" width="136" height="86" rx="30" fill="#173B3F"/>
  <circle cx="152" cy="146" r="12" fill="#8FE3C0"/>
  <circle cx="186" cy="146" r="12" fill="#8FE3C0"/>
  <path d="M160 168c10 10 30 10 40 0" stroke="#8FE3C0" stroke-width="4" fill="none" stroke-linecap="round"/>
  <circle cx="146" cy="142" r="3.4" fill="#fff"/>
  <circle cx="180" cy="142" r="3.4" fill="#fff"/>
  <!-- 胸前面板 -->
  <rect x="134" y="206" width="92" height="52" rx="14" fill="#FFF3D1" stroke="#C9A227" stroke-width="2"/>
  <path d="M180 216v32M192 224h-16a6 6 0 0 0 0 12h8a6 6 0 0 1 0 12h-16" stroke="#B3831C" stroke-width="4" fill="none" stroke-linecap="round"/>
  <!-- 手臂 -->
  <path d="M92 190c-22 8-30 30-22 52" stroke="#F5B93B" stroke-width="24" stroke-linecap="round" fill="none"/>
  <path d="M268 190c22 8 30 30 22 52" stroke="#F5B93B" stroke-width="24" stroke-linecap="round" fill="none"/>
  <circle cx="68" cy="252" r="17" fill="#B3831C"/>
  <circle cx="292" cy="252" r="17" fill="#B3831C"/>
  <!-- 侧边装饰灯 -->
  <circle cx="108" cy="286" r="6" fill="#2F8A67"/>
  <circle cx="252" cy="286" r="6" fill="#DD6B24"/>
</svg>
`
}

const avatar = (inner, bg1, bg2) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200" role="img">
  <defs><linearGradient id="av" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></linearGradient></defs>
  <rect width="200" height="200" rx="100" fill="url(#av)"/>
  <g transform="translate(100 108) scale(0.62) translate(-180 -100)">${inner}</g>
</svg>
`

writeFile(
  join(IMG, 'characters', 'explorer.svg'),
  explorer()
)
writeFile(
  join(IMG, 'characters', 'buddy.svg'),
  buddy()
)
writeFile(
  join(IMG, 'characters', 'explorer-avatar.svg'),
  avatar(
    `<g><circle cx="180" cy="120" r="62" fill="#F2C6A0"/><path d="M118 116c-2-42 26-66 62-66s64 24 62 66c-14-16-34-24-56-24-30 0-52 12-68 24Z" fill="#2E2A28"/><circle cx="156" cy="126" r="6" fill="#2E2A28"/><circle cx="204" cy="126" r="6" fill="#2E2A28"/><path d="M166 150c8 8 20 8 28 0" stroke="#A8553A" stroke-width="4" fill="none" stroke-linecap="round"/></g>`,
    '#E6F2F4',
    '#FBF1D8'
  )
)
writeFile(
  join(IMG, 'characters', 'buddy-avatar.svg'),
  avatar(
    `<g><rect x="92" y="90" width="176" height="180" rx="52" fill="#F5B93B" stroke="#C9A227" stroke-width="6"/><rect x="112" y="112" width="136" height="80" rx="28" fill="#173B3F"/><circle cx="152" cy="150" r="12" fill="#8FE3C0"/><circle cx="186" cy="150" r="12" fill="#8FE3C0"/><path d="M160 172c10 10 30 10 40 0" stroke="#8FE3C0" stroke-width="4" fill="none" stroke-linecap="round"/></g>`,
    '#FBF1D8',
    '#E7F2EC'
  )
)

console.log('✓ 插画生成完成')

function writeFile(path, content) {
  mkdirSync(join(path, '..'), { recursive: true })
  writeFileSync(path, content, 'utf8')
}

console.log(
  `  目录：${['hero', 'topics', 'articles', 'tools', 'characters', 'illustrations', 'games']
    .map((dir) => {
      try {
        return `${dir}(${readdirSync(join(IMG, dir)).length})`
      } catch {
        return `${dir}(0)`
      }
    })
    .join(' ')}`
)
