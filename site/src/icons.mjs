// Line drawings for the home page and the footer. All of them are inline SVG: nothing is loaded from another server.

// 24 × 24, drawn with the current text colour.
const ICONS = {
  spec: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="m10.5 12-2 2 2 2M13.5 12l2 2-2 2"/>',
  server: '<rect x="4" y="4" width="16" height="6" rx="1.5"/><rect x="4" y="14" width="16" height="6" rx="1.5"/><path d="M8 7h.01M8 17h.01M12 10v4"/>',
  check: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8.5 13l2.5 2.5 4.5-5"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v4a6 6 0 0 1-12 0zM12 18v3"/>',
  download: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 20h14"/>',
  flag: '<path d="M6 21V4M6 5h11l-2 3.5 2 3.5H6"/>',
  people: '<circle cx="9" cy="9" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 6.5a3 3 0 0 1 0 5.5M17 14.5a5 5 0 0 1 3.5 4.5"/>',
  code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  shield: '<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z"/><path d="m9 12 2.2 2.2L15 10.5"/>',
  book: '<path d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z"/>',
  seal: '<circle cx="12" cy="9" r="5"/><path d="m9 13-1.5 8 4.5-2.5 4.5 2.5L15 13"/>',
  factory: '<path d="M4 20V10l5 3v-3l5 3V6h6v14z"/><path d="M8 20v-3M12 20v-3M16 20v-3"/>',
  wrench: '<path d="M20 7.5a4.5 4.5 0 0 1-6.2 4.2L7 18.5A1.8 1.8 0 0 1 4.5 16l6.8-6.8A4.5 4.5 0 0 1 16.5 4L14 6.5l.5 3 3 .5z"/>',
  terminal: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m7 10 3 2.5L7 15M12.5 15H17"/>',
  review: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5M8.5 11l2 2 3-3.5"/>',
  swap: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8M16 7l3 3M13.5 9.5l2 2"/>',
  stop: '<path d="M8.5 3h7L21 8.5v7L15.5 21h-7L3 15.5v-7z"/><path d="M8 12h8"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  chart: '<path d="M4 19V5M4 19h16M8 15v-4M12 15V8M16 15V10"/>',
  umbrella: '<path d="M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9zM12 12v6a2 2 0 0 0 4 0"/>',
  apps: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  news: '<path d="M5 4h11v16H7a2 2 0 0 1-2-2zM16 9h3v9a2 2 0 0 1-2 2M8 8h5M8 12h5M8 16h3"/>',
};

// 48 × 48: the kinds of unmanned systems and adapters.
const GLYPHS = {
  drone: '<rect x="19" y="19" width="10" height="10" rx="2.5"/><path d="m19 19-5.5-5.5M29 19l5.5-5.5M19 29l-5.5 5.5M29 29l5.5 5.5"/><circle cx="10" cy="10" r="5"/><circle cx="38" cy="10" r="5"/><circle cx="10" cy="38" r="5"/><circle cx="38" cy="38" r="5"/>',
  dog: '<rect x="8" y="16" width="27" height="10" rx="4"/><path d="M35 18h5l3 3.5V25h-8M39 18v-3.5M31 26l4 6-2.5 8.5M26.5 26l-2 6 3 8.5M14 26l-4 6 2.5 8.5M18.5 26l2 6-3 8.5"/>',
  humanoid: '<rect x="19" y="5" width="10" height="9" rx="3.5"/><path d="M24 14v3M16 17h16v12H16zM16 19l-5 4v9M32 19l5 4v9M20 29v13M28 29v13"/>',
  rover: '<rect x="8" y="20" width="32" height="11" rx="3"/><circle cx="15" cy="35" r="4"/><circle cx="33" cy="35" r="4"/><path d="M24 20v-6"/><rect x="19.5" y="9" width="9" height="5" rx="2"/>',
  parcel: '<path d="m9 16 15-7 15 7v16l-15 7-15-7z"/><path d="m9 16 15 7 15-7M24 23v16M16.5 12.5l15 7"/>',
  add: '<path d="M24 13v22M13 24h22"/>',
};

export const icon = (name, size = 24) => `<svg class="i" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

/** A drawing inside a hexagon, the shape of the OUSIF mark. Names of GLYPHS are tried first, then the names of ICONS. */
export const hex = (name) => {
  const inner = GLYPHS[name] ? `<g class="hex-in" transform="translate(9.9 9.9) scale(.92)">${GLYPHS[name]}</g>` : `<g class="hex-in" transform="translate(18 18) scale(1.1667)">${ICONS[name]}</g>`;
  return `<svg class="hex" viewBox="0 0 64 64" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="hex-edge" d="M32 3 57 17.5v29L32 61 7 46.5v-29z"/>${inner}</svg>`;
};
