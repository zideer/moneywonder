const s = (body) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`

export const productIcons = {
  notebook: s('<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M9 3.5v17M12 8h4M12 11h4"/>'),
  pencil: s('<path d="M4 20l1.4-4.6L16 4.8a2 2 0 0 1 2.8 0l.4.4a2 2 0 0 1 0 2.8L8.6 18.6 4 20Z"/><path d="M14.5 6.3 17.7 9.5"/>'),
  bottle: s('<path d="M10 3h4v3.2c0 .6.2 1.2.6 1.7l1 1.3c.5.6.8 1.3.8 2.1V19a2 2 0 0 1-2 2H9.6a2 2 0 0 1-2-2v-7.7c0-.8.3-1.5.8-2.1l1-1.3c.4-.5.6-1.1.6-1.7Z"/><path d="M8 14h8"/>'),
  umbrella: s('<path d="M3.5 11a8.5 8.5 0 0 1 17 0Z"/><path d="M12 11v6.5a2.5 2.5 0 0 0 5 0M12 3v1"/>'),
  box: s('<path d="M4 8.5 12 4l8 4.5V16L12 20.5 4 16Z"/><path d="M4 8.5 12 13l8-4.5M12 13v7.5"/>'),
  cards: s('<rect x="3.5" y="6" width="10" height="14" rx="2" transform="rotate(-8 8.5 13)"/><rect x="10" y="4.5" width="10" height="14" rx="2" transform="rotate(7 15 11.5)"/>'),
  sticker: s('<path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5c0-1-.3-2-1-2.8l-5.2-5.2A4 4 0 0 0 12 3.5Z"/><path d="M14 3.8V9a1.5 1.5 0 0 0 1.5 1.5h5.1"/>'),
  car: s('<path d="M4.5 15.5h15M6.5 15.5 8 9.5h8l1.5 6"/><circle cx="8" cy="17" r="1.8"/><circle cx="16" cy="17" r="1.8"/><path d="M4.5 15.5V19h2M19.5 15.5V19h-2"/>'),
  book: s('<path d="M4 5.5A2 2 0 0 1 6 4h5v16H6a2 2 0 0 0-2 1.5Z"/><path d="M20 5.5A2 2 0 0 0 18 4h-5v16h5a2 2 0 0 1 2 1.5Z"/>'),
  icecream: s('<path d="M9 9.5a3.2 3.2 0 0 1 .6-6.2 4 4 0 0 1 7.5 0A3.2 3.2 0 0 1 17 9.5Z"/><path d="M9 9.5h8L12.6 20.4a.7.7 0 0 1-1.3 0Z"/><path d="M9.6 13h5"/>'),
  tag: s('<path d="M12.8 3.5H20V10.7l-8.4 8.4a1.6 1.6 0 0 1-2.3 0l-5.4-5.4a1.6 1.6 0 0 1 0-2.3Z"/><circle cx="16.4" cy="7.1" r="1.3"/>'),
  puzzle: s('<path d="M9 4.5h2.2a1.6 1.6 0 1 1 2.6 0H16v3.8a1.6 1.6 0 1 1 0 2.9v3.3h-3.8a1.6 1.6 0 1 0-2.9 0H6V11a1.6 1.6 0 1 0 0-2.9V4.5Z"/>'),
  lunch: s('<path d="M4 11h16M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 3v2.2M9 19h6M12 17.5V19"/><path d="M3.5 11h17"/>')
}

export function productIcon(name) {
  return productIcons[name] || productIcons.tag
}
