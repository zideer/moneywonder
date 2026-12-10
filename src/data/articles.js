import { moneyHistory } from './articles/money-history.js'
import { savingArticles } from './articles/saving.js'
import { consumptionArticles } from './articles/consumption.js'
import { budgetArticles } from './articles/budget.js'
import { businessArticles } from './articles/business.js'
import { economicsArticles } from './articles/economics.js'
import { bankingArticles } from './articles/banking.js'
import { lifeValuesArticles } from './articles/life-values.js'
import { topicBySlug, topics } from './topics.js'

export const articles = [
  ...moneyHistory,
  ...savingArticles,
  ...consumptionArticles,
  ...budgetArticles,
  ...businessArticles,
  ...economicsArticles,
  ...bankingArticles,
  ...lifeValuesArticles
]

export const articleBySlug = Object.fromEntries(articles.map((item) => [item.slug, item]))

export const levels = ['入门', '进阶', '探索']

export function articlesOfTopic(topicSlug) {
  return articles.filter((item) => item.topic === topicSlug)
}

export function topicOf(article) {
  return topicBySlug[article.topic]
}

export function relatedArticles(article, count = 3) {
  const pool = articles.filter((item) => item.slug !== article.slug)
  const sameTopic = pool.filter((item) => item.topic === article.topic)
  const keywordMatch = pool.filter(
    (item) => item.topic !== article.topic && item.keywords.some((word) => article.keywords.includes(word))
  )
  const rest = pool.filter((item) => !sameTopic.includes(item) && !keywordMatch.includes(item))
  const ordered = [...sameTopic, ...keywordMatch, ...rest]
  return ordered.slice(0, count)
}

export function allKeywords() {
  const set = new Set()
  for (const item of articles) for (const word of item.keywords) set.add(word)
  return [...set]
}

export const articleCountByTopic = Object.fromEntries(
  topics.map((topic) => [topic.slug, articlesOfTopic(topic.slug).length])
)
