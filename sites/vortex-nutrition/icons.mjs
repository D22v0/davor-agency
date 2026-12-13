const icons = {
  whatsapp:'<path d="M20.9 11.7a9 9 0 0 1-13.3 8L2.7 21l1.4-4.7a9 9 0 1 1 16.8-4.6Z"/><path fill="currentColor" stroke="none" d="M8.1 6.8c.4-.2 1-.2 1.2.3l1 2.3c.2.4-.3.9-.7 1.4-.3.3-.1.6.2 1a7.2 7.2 0 0 0 3.1 2.5c.4.2.6.1.8-.2l.9-1.1c.2-.3.4-.3.8-.1l2 1c.4.2.4.5.3 1.1-.3 1.6-2.4 2.2-3.9 1.7-3.5-1-7.1-4.6-7.1-7.3 0-1.2.7-2.2 1.4-2.6Z"/>',
  search:'<circle cx="10.6" cy="10.6" r="7.3"/><path d="m16 16 5 5"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>', close:'<path d="m5 5 14 14M5 19 19 5"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
  instagram:'<rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.5" cy="6.5" r=".6"/>',
  filter:'<path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2.3"/><circle cx="15" cy="17" r="2.3"/>'
}
const art = {
  whey:'<rect x="10" y="3" width="20" height="6" rx="1.5" fill="var(--brand)"/><path d="M12 9v3l-5 4v17q0 4 4 4h18q4 0 4-4V16l-5-4V9M7 18h26M7 31h26"/><path fill="var(--brand)" d="M15 21h4l1 3 1-3h4l-4 7h-2z"/>',
  scoop:'<g transform="rotate(-24 20 21)"><path fill="var(--brand)" d="M3 19h20v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M23 19h13a2 2 0 0 1 0 4H23M4 19l5-6 5-2 4 2 4 6M8 25v4M12 25v4"/></g><path d="M5 11h4M7 9v4M21 4v3M19.5 5.5h3"/>',
  bolt:'<path d="M24 2 6 23h12l-3 15 19-23H22z" fill="var(--brand)"/><path d="m5 16 5-6m18 19 5-6"/>',
  mass:'<path d="m5 7 2-4h26l2 4-3 7 2 21-2 2H8l-2-2 2-21z"/><path d="M6 8h28M7 32h26"/><path fill="var(--brand)" d="M12 26v-5l8-5 8 5v5l-8-5z"/>',
  pills:'<g transform="rotate(38 16 17)"><rect x="9" y="2" width="14" height="29" rx="7"/><path d="M9 16h14v8a7 7 0 0 1-14 0z" fill="var(--brand)"/></g><circle cx="28" cy="29" r="8" fill="var(--brand)"/><path d="m22 24 12 10"/>',
  shaker:'<path d="M8 13h24l-3 21q0 3-3 3H14q-3 0-3-3z"/><path d="m7 13 1-6h24l1 6zM12 7V3h9v4" fill="var(--brand)"/><path d="M25 7V4h5l4 4M14 18h4M14 22h3M15 26h3"/><path d="m25 17-5 7h4l-1 6 5-8h-4z" fill="var(--brand)" stroke-width="1.3"/>'
}
export function icon(id) {
  const size=art[id]?40:24
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${art[id]||icons[id]}</svg>`
}
