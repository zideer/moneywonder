import '../client/base.js'
import { getFavorites, removeFavorite } from '../lib/storage.js'

const root = document.body.dataset.root || ''
const listNode = document.querySelector('[data-favorites-list]')
const emptyNode = document.querySelector('[data-favorites-empty]')

function updateBadge() {
  const count = getFavorites().length
  document.querySelectorAll('[data-fav-count]').forEach((node) => {
    node.textContent = String(count)
    node.hidden = count === 0
  })
}

function render(index) {
  const favorites = getFavorites()
  const entries = favorites
    .map((slug) => index.find((item) => item.href === `/articles/${slug}/`))
    .filter(Boolean)

  if (!entries.length) {
    emptyNode.hidden = false
    listNode.innerHTML = ''
    return
  }

  emptyNode.hidden = true
  listNode.innerHTML = entries
    .map(
      (item) => `<li>
        <a href="${root}${item.href.replace(/^\//, '')}">
          <strong>${item.title}</strong>
          <small>${item.type} · ${item.subtitle || ''}${item.level ? ` · ${item.level}` : ''}</small>
        </a>
        <button type="button" class="fav-remove" data-remove="${item.href.split('/')[2]}">取消收藏</button>
      </li>`
    )
    .join('')
}

fetch(`${root}data/search-index.json`)
  .then((response) => (response.ok ? response.json() : []))
  .then((index) => {
    render(index)

    listNode.addEventListener('click', (event) => {
      const button = event.target.closest('[data-remove]')
      if (!button) return
      removeFavorite(button.dataset.remove)
      render(index)
      updateBadge()
    })
  })
  .catch(() => {
    emptyNode.hidden = false
  })

updateBadge()
