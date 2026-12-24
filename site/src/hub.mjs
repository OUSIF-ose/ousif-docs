// The picture on the home page: the connector in the middle, what is connected to it and how far each connection is.
// Solid lines are physical devices with read-only access, dashed lines are simulated only.
const TEXT = {
  zh: {
    title: '连接器和它连接的设备', hub: '连接器', hubNote: '登记　状态　审计',
    platform: '控制台和业务平台', drone: '无人机', cart: '无人车', dog: '机器狗', humanoid: '人形机器人',
    yours: '任何厂商的设备', dogNote: 'D1 Ultra，只读', humanoidNote: '灵犀 X2，只读', simulated: '仅模拟', guide: '同一套步骤适配',
  },
  en: {
    title: 'The connector and the devices connected to it', hub: 'Connector', hubNote: 'register, state, audit',
    platform: 'Console and platforms', drone: 'Drones', cart: 'Vehicles', dog: 'Robot dogs', humanoid: 'Humanoids',
    yours: 'Any vendor', dogNote: 'D1 Ultra, read-only', humanoidNote: 'Lingxi X2, read-only', simulated: 'simulated only', guide: 'same steps',
  },
};

const label = (x, y, name, note, anchor = 'middle', kind = '') =>
  `<text class="name" x="${x}" y="${y}" text-anchor="${anchor}">${name}</text><text class="note ${kind}" x="${x}" y="${y}" dy="1.55em" text-anchor="${anchor}">${note}</text>`;

export function hub(lang, links) {
  const t = TEXT[lang];
  const link = (href, name, body) => `<a href="${href}" aria-label="${name}">${body}</a>`;
  return `<svg class="hub" viewBox="0 -44 720 660" role="img" aria-label="${t.title}">
  <g class="cables" fill="none">
    <path class="cable sim" d="M206 84 C240 132 262 176 288 226"/>
    <path class="cable sim" d="M584 104 C520 128 470 170 434 226"/>
    <path class="cable" d="M182 418 C214 372 238 352 282 342"/>
    <path class="flow" d="M182 418 C214 372 238 352 282 342"/>
    <path class="cable" d="M562 392 C526 366 484 352 438 342"/>
    <path class="flow" d="M562 392 C526 366 484 352 438 342"/>
    <path class="cable up" d="M360 206 V146"/>
    <path class="flow up" d="M360 206 V146"/>
    <path class="cable sim" d="M360 386 V462"/>
  </g>

  ${link(links.platform, t.platform, `<g transform="translate(286 18)">
    <rect class="i" width="148" height="100" rx="8"/><rect class="w" x="9" y="9" width="130" height="78" rx="3"/>
    <rect class="i2" x="18" y="19" width="50" height="7" rx="3"/><circle class="t" cx="127" cy="22" r="5"/>
    <g class="rows"><rect x="18" y="38" width="112" height="6" rx="3"/><rect x="18" y="52" width="112" height="6" rx="3"/><rect x="18" y="66" width="76" height="6" rx="3"/></g>
    <path class="i" d="M60 100h28l5 20H55z"/><rect class="i" x="40" y="118" width="68" height="8" rx="4"/>
  </g><text class="name" x="360" y="-14" text-anchor="middle">${t.platform}</text>`)}

  ${link(links.simulated, t.drone, `<g transform="translate(58 14)">
    <path class="g1" d="M30 26 L74 46 M126 26 L82 46 M30 70 L74 52 M126 70 L82 52" stroke-width="7" stroke-linecap="round"/>
    <g class="g2"><ellipse cx="30" cy="22" rx="28" ry="6"/><ellipse cx="126" cy="22" rx="28" ry="6"/><ellipse cx="30" cy="66" rx="28" ry="6"/><ellipse cx="126" cy="66" rx="28" ry="6"/></g>
    <rect class="g3" x="54" y="32" width="48" height="32" rx="12"/><circle class="w" cx="78" cy="66" r="9"/><circle class="g3" cx="78" cy="66" r="4.5"/>
  </g>${label(136, 128, t.drone, t.simulated)}`)}

  ${link(links.simulated, t.cart, `<g transform="translate(582 14)">
    <ellipse class="shadow" cx="66" cy="92" rx="66" ry="6"/>
    <path class="g2" d="M8 30 q0 -12 12 -12 h74 q8 0 12 7 l16 27 v26 h-114z"/><path class="g3" d="M94 26 h8 q4 0 6 4 l11 20 h-25z"/>
    <rect class="g3" x="8" y="66" width="114" height="12" rx="4"/><circle class="g3" cx="34" cy="80" r="13"/><circle class="w" cx="34" cy="80" r="5"/><circle class="g3" cx="98" cy="80" r="13"/><circle class="w" cx="98" cy="80" r="5"/>
  </g>${label(648, 148, t.cart, t.simulated)}`)}

  ${link(links.dog, t.dog, `<g transform="translate(18 380)">
    <ellipse class="shadow" cx="98" cy="142" rx="98" ry="9"/>
    <g class="far"><path d="M62 74 L44 106 L58 136"/><path d="M150 74 L132 106 L146 136"/></g>
    <rect class="i" x="28" y="40" width="136" height="44" rx="17"/><rect class="i2" x="42" y="47" width="98" height="9" rx="4.5"/>
    <path class="n" d="M152 44 h20 q18 0 18 16 v6 q0 13 -14 13 h-24z"/><rect class="t" x="170" y="54" width="17" height="9" rx="4.5"/>
    <g class="near"><path d="M46 74 L26 108 L42 138"/><path d="M134 74 L114 108 L130 138"/></g>
    <circle class="n" cx="46" cy="72" r="14"/><circle class="n" cx="134" cy="72" r="14"/><circle class="i2" cx="46" cy="72" r="5"/><circle class="i2" cx="134" cy="72" r="5"/>
  </g>${label(118, 562, t.dog, t.dogNote, 'middle', 'live')}`)}

  ${link(links.humanoid, t.humanoid, `<g transform="translate(552 292)">
    <ellipse class="shadow" cx="62" cy="230" rx="58" ry="8"/>
    <rect class="n" x="40" y="4" width="44" height="42" rx="15"/><rect class="i2" x="46" y="17" width="32" height="15" rx="7.5"/><circle class="t" cx="55" cy="24.500" r="3.500"/><circle class="t" cx="69" cy="24.500" r="3.500"/>
    <rect class="n" x="54" y="44" width="16" height="12"/>
    <g class="near slim"><path d="M20 70 L9 106 L18 142"/><path d="M104 70 L115 106 L106 142"/></g>
    <path class="i" d="M26 54 h72 q12 0 10 12 l-10 50 q-2 10 -12 10 h-48 q-10 0 -12 -10 l-10 -50 q-2 -12 10 -12z"/><rect class="i2" x="42" y="68" width="40" height="22" rx="6"/>
    <g class="near"><path d="M46 132 L42 176 L46 220"/><path d="M78 132 L82 176 L78 220"/></g>
    <rect class="n" x="34" y="120" width="56" height="20" rx="8"/><rect class="n" x="28" y="216" width="28" height="13" rx="6"/><rect class="n" x="68" y="216" width="28" height="13" rx="6"/>
  </g>${label(614, 562, t.humanoid, t.humanoidNote, 'middle', 'live')}`)}

  ${link(links.yours, t.yours, `<g transform="translate(316 462)"><rect class="slot" x="1" y="1" width="86" height="58" rx="12"/><path class="plus" d="M44 18v24M32 30h24"/></g>${label(360, 562, t.yours, t.guide)}`)}

  <path class="n hexagon" d="M304 200 H416 L472 296 L416 392 H304 L248 296 Z"/>
  <path class="ring" d="M311 212 H409 L458 296 L409 380 H311 L262 296 Z" fill="none"/>
  <text class="hub-name ${lang}" x="360" y="300" text-anchor="middle">${t.hub}</text>
  <text class="hub-note" x="360" y="330" text-anchor="middle">${t.hubNote}</text>
</svg>`;
}
