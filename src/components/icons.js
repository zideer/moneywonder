const wrap = (body, extra = '') =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${body}</svg>`

export const icons = {
  search: wrap('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.2 4.2"/>'),
  heart: wrap('<path d="M12 20s-7.2-4.3-7.2-9.2A4 4 0 0 1 12 8a4 4 0 0 1 7.2 2.8C19.2 15.7 12 20 12 20Z"/>'),
  heartFill: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20.2s-7.6-4.5-7.6-9.7A4.3 4.3 0 0 1 12 7.5a4.3 4.3 0 0 1 7.6 3c0 5.2-7.6 9.7-7.6 9.7Z"/></svg>`,
  menu: wrap('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  close: wrap('<path d="m6 6 12 12M18 6 6 18"/>'),
  arrow: wrap('<path d="M5 12h13M13 6l6 6-6 6"/>'),
  arrowUp: wrap('<path d="M12 19V6M6 12l6-6 6 6"/>'),
  check: wrap('<path d="m5 13 4.5 4.5L19 7"/>'),
  chevron: wrap('<path d="m9 6 6 6-6 6"/>'),
  spark: wrap('<path d="M12 3.5 13.9 9l5.6 1.7-5.6 1.7L12 18l-1.9-5.6L4.5 10.7 10.1 9Z"/>'),
  book: wrap('<path d="M4 5.5A2 2 0 0 1 6 4h5v16H6a2 2 0 0 0-2 1.5Z"/><path d="M20 5.5A2 2 0 0 0 18 4h-5v16h5a2 2 0 0 1 2 1.5Z"/>'),
  clock: wrap('<circle cx="12" cy="12" r="8"/><path d="M12 8v4.4l3 1.8"/>'),
  target: wrap('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.4"/><path d="M12 4v2.4M20 12h-2.4M12 20v-2.4M4 12h2.4"/>'),
  tool: wrap('<path d="M14.5 4.5a4.2 4.2 0 0 0 5 5L11 18l-1.4 1.4a2.2 2.2 0 1 1-3.1-3.1L15 8"/>'),
  grid: wrap('<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>'),
  compass: wrap('<circle cx="12" cy="12" r="8.2"/><path d="m14.8 9.2-1.6 4-4 1.6 1.6-4Z"/>'),
  trophy: wrap('<path d="M8 4h8v4a4 4 0 0 1-8 0Z"/><path d="M8 6H5v1.5A3.5 3.5 0 0 0 8.5 11M16 6h3v1.5A3.5 3.5 0 0 1 15.5 11"/><path d="M12 12v4M9 20h6M10 16h4"/>'),
  shield: wrap('<path d="M12 3.5 19 6v5.2c0 4-3 7-7 8.3-4-1.3-7-4.3-7-8.3V6Z"/><path d="m9 12 2.2 2.2L15.5 10"/>'),
  bulb: wrap('<path d="M9 17h6M10 20h4"/><path d="M8.2 13.4A6 6 0 1 1 15.8 13.4c-.8.7-1.3 1.6-1.3 2.6h-5c0-1-.5-1.9-1.3-2.6Z"/>'),
  cart: wrap('<path d="M4 5h2l2.2 9.2h9.4L20 8H7"/><circle cx="10" cy="18.5" r="1.3"/><circle cx="17" cy="18.5" r="1.3"/>'),
  coin: wrap('<circle cx="12" cy="12" r="8"/><path d="M12 7.6v8.8M14.6 9.4H10.8a1.8 1.8 0 0 0 0 3.6h2.4a1.8 1.8 0 0 1 0 3.6H9.4"/>'),
  chart: wrap('<path d="M4 19V5M4 19h16"/><path d="m7.5 15 3-3.6 3 2.2 4-5.4"/>'),
  scale: wrap('<path d="M12 4v15M8 20h8M5 8h14M5 8l-2.5 5h5L5 8Zm14 0-2.5 5h5L19 8Z"/><path d="M9 20h6"/>'),
  bank: wrap('<path d="M4 9h16M5 9v8M9.5 9v8M14.5 9v8M19 9v8M3 20h18M12 3l8 4H4Z"/>'),
  user: wrap('<circle cx="12" cy="8" r="3.4"/><path d="M5 20c.8-3.6 3.5-5.4 7-5.4s6.2 1.8 7 5.4"/>'),
  info: wrap('<circle cx="12" cy="12" r="8"/><path d="M12 11v5M12 8.2v.2"/>'),
  lock: wrap('<rect x="5" y="10.5" width="14" height="9" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>'),
  refresh: wrap('<path d="M19 12a7 7 0 1 1-2.2-5.1"/><path d="M19 4.5V9h-4.5"/>'),
  filter: wrap('<path d="M4 6h16l-6 7v6l-4 2v-8Z"/>')
}

const emblemBase = (body, extra = '') =>
  `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"${extra}>${body}</svg>`

export const emblems = {
  coin: emblemBase(
    '<circle cx="32" cy="32" r="24" fill="#F5C64F"/><circle cx="32" cy="32" r="18" fill="#FFE59A"/>' +
      '<path d="M32 20v24M39 24.5H29a4.2 4.2 0 0 0 0 8.4h6a4.2 4.2 0 0 1 0 8.4h-9" stroke="#9A6A10" stroke-width="3.4" stroke-linecap="round"/>'
  ),
  piggy: emblemBase(
    '<ellipse cx="32" cy="35" rx="21" ry="16" fill="#F2A0A8"/>' +
      '<path d="M14 30c-4 0-6 3-4 6 1 1.4 2.6 2 4 2" stroke="#C56B74" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="43" cy="31" r="2.6" fill="#7B3B44"/>' +
      '<path d="M36 19c0 3 4 4 8 4" stroke="#C56B74" stroke-width="3" stroke-linecap="round"/>' +
      '<rect x="24" y="19" width="15" height="3.4" rx="1.7" fill="#C56B74"/>' +
      '<path d="M20 50v4M40 50v4" stroke="#C56B74" stroke-width="3.4" stroke-linecap="round"/>'
  ),
  cart: emblemBase(
    '<path d="M12 16h6l3 20h22l4-14H21" stroke="#DD6B24" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="27" cy="47" r="4" fill="#DD6B24"/><circle cx="43" cy="47" r="4" fill="#DD6B24"/>' +
      '<path d="M29 27h14" stroke="#F0904A" stroke-width="3.4" stroke-linecap="round"/>'
  ),
  notebook: emblemBase(
    '<rect x="14" y="10" width="36" height="44" rx="5" fill="#8FCAD2"/>' +
      '<rect x="14" y="10" width="8" height="44" rx="4" fill="#2C7A85"/>' +
      '<path d="M28 22h14M28 31h14M28 40h8" stroke="#0F5560" stroke-width="3" stroke-linecap="round"/>'
  ),
  shop: emblemBase(
    '<path d="M12 26h40v24H12Z" fill="#F2B58E"/>' +
      '<path d="M10 26 16 12h32l6 14Z" fill="#A8482C"/>' +
      '<path d="M10 26c0 3.4 2.4 6 6 6s6-2.6 6-6c0 3.4 2.4 6 6 6s6-2.6 6-6c0 3.4 2.4 6 6 6s6-2.6 6-6" stroke="#7E3320" stroke-width="2.6"/>' +
      '<rect x="27" y="36" width="10" height="14" fill="#7E3320" opacity=".45"/>' +
      '<path d="M44 36h5v5h-5Z" fill="#7E3320" opacity=".35"/>'
  ),
  scale: emblemBase(
    '<path d="M32 12v40M22 52h20M14 24h36" stroke="#5B4B8A" stroke-width="3.6" stroke-linecap="round"/>' +
      '<path d="M14 24 7 38h14ZM50 24l-7 14h14Z" fill="#A99BD1"/>' +
      '<circle cx="32" cy="12" r="3.4" fill="#5B4B8A"/>'
  ),
  bank: emblemBase(
    '<path d="M6 24 32 10l26 14Z" fill="#6E93AC"/>' +
      '<rect x="12" y="24" width="40" height="24" fill="#A9C4D6"/>' +
      '<path d="M18 28v16M26 28v16M34 28v16M42 28v16M8 48h48v6H8Z" fill="#34556E"/>' +
      '<circle cx="32" cy="34" r="5" fill="#F5C64F"/>'
  ),
  sprout: emblemBase(
    '<path d="M32 52V26" stroke="#8B5E3C" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M32 30c-10 0-16-6-16-14 10 0 16 5 16 14Z" fill="#5A9A72"/>' +
      '<path d="M32 34c8-1 14-7 14-15-9 0-14 6-14 15Z" fill="#2F7F56"/>' +
      '<path d="M20 52h24" stroke="#8B5E3C" stroke-width="4" stroke-linecap="round"/>'
  )
}
