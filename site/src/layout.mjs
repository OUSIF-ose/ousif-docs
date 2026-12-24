import path from 'node:path';

export const esc = (text) => String(text ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// Every link is relative, so the site works under any path: /new/, a sub-domain or a local folder.
export const rel = (from, to) => {
  const [file, hash] = to.split('#');
  return (path.posix.relative(path.posix.dirname(from), file) || path.posix.basename(file)) + (hash ? `#${hash}` : '');
};

export const ORG = 'https://github.com/OUSIF-ose';
export const DOCS = `${ORG}/ousif-docs/blob/main`;

const UI = {
  zh: {
    html: 'zh-CN', brand: 'OUSIF 开放无人系统接口', skip: '跳到正文', menu: '菜单', search: '搜索', none: '没有找到。换个词试试，例如“网线”“电量”“409”。', toc: '本页内容',
    copy: '复制', copied: '已复制', copyFailed: '请手动选中复制', edit: '在 GitHub 上修改这一页', other: 'English', previous: '上一篇', next: '下一篇', here: '本节链接', pages: '全部页面',
    nav: [['接入设备', 'devices/index.html'], ['部署', 'deploy.html'], ['接口', 'api.html'], ['一致性测试', 'conformance.html'], ['设备智能体', 'agents.html'], ['保险', 'insurance.html'], ['社区', 'community.html'], ['下载', 'downloads.html']],
    owner: '深圳市中安无人系统研究院发起并统筹', legal: 'Copyright © 2026 USYS Research. 代码采用 Apache-2.0，文档采用 CC BY 4.0。',
    status: '本站不构成设备兼容、产品认证或保险承诺。真机目前只读接入，连接器不发送指令。',
    links: [['GitHub 主站', ORG], ['Gitee 镜像', 'https://gitee.com/ousif'], ['模拟演示控制台', 'http://43.136.64.97/ousif-lab/']],
  },
  en: {
    html: 'en', brand: 'OUSIF open interfaces for unmanned systems', skip: 'Skip to content', menu: 'Menu', search: 'Search', none: 'Nothing found. Try another word, such as "cable", "battery" or "409".', toc: 'On this page',
    copy: 'Copy', copied: 'Copied', copyFailed: 'Select and copy by hand', edit: 'Edit this page on GitHub', other: '中文', previous: 'Previous', next: 'Next', here: 'Link to this section', pages: 'All pages',
    nav: [['Devices', 'en/devices/index.html'], ['Specification', `${ORG}/ousif-protocol-spec/blob/main/README.en.md`], ['Deployment', `${ORG}/ousif-connector-core/blob/main/deploy/README.en.md`], ['Conformance', `${ORG}/ousif-conformance-suite/blob/main/README.en.md`], ['Community', `${DOCS}/COMMUNITY.en.md`]],
    owner: 'Initiated and coordinated by USYS Research, Shenzhen', legal: 'Copyright © 2026 USYS Research. Code under Apache-2.0, documentation under CC BY 4.0.',
    status: 'This site is no statement of device compatibility, certification or insurance. Physical devices are read-only today; the connector sends them no command.',
    links: [['GitHub', ORG], ['Gitee mirror', 'https://gitee.com/ousif'], ['Simulated demonstration', 'http://43.136.64.97/ousif-lab/']],
  },
};
export const ui = (lang) => UI[lang];

const external = (href) => /^https?:/.test(href);
const anchor = (out, label, href, current) => `<a href="${external(href) ? href : rel(out, href)}"${current ? ' aria-current="page"' : ''}>${esc(label)}</a>`;

export function shell({ out, lang = 'zh', title, description, body, section, twin, scripts = [] }) {
  const t = UI[lang];
  const home = lang === 'zh' ? 'index.html' : 'en/index.html';
  const root = rel(out, 'index.html').replace(/index\.html$/, '');
  return `<!DOCTYPE html>
<html lang="${t.html}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#192350">
<link rel="icon" href="${root}site/mark.png">
<link rel="stylesheet" href="${root}site/site.css">
</head>
<body data-root="${root}" data-lang="${lang}">
<a class="skip" href="#main">${t.skip}</a>
<header class="top"><div class="top-in">
  <a class="logo" href="${rel(out, home)}"><img src="${root}site/logo.png" width="142" height="32" alt="${esc(t.brand)}"></a>
  <nav class="nav" id="nav" aria-label="${t.menu}">${t.nav.map(([label, href]) => anchor(out, label, href, href === section)).join('')}</nav>
  <div class="search" role="search"><input id="q" type="search" placeholder="${t.search}" aria-label="${t.search}" autocomplete="off"><ul class="hits" id="hits" hidden data-none="${esc(t.none)}"></ul></div>
  ${twin ? `<a class="other" href="${rel(out, twin)}" lang="${lang === 'zh' ? 'en' : 'zh-CN'}">${t.other}</a>` : ''}
  <button class="menu" type="button" aria-controls="nav" aria-expanded="false">${t.menu}</button>
</div></header>
<main id="main">
${body}
</main>
<footer class="foot"><div class="wide">
  <img src="${root}site/usys.png" width="250" height="65" alt="USYS Research">
  <div><p>${t.owner}</p><p>${t.legal}</p><p>${t.status}</p></div>
  <ul>${t.links.map(([label, href]) => `<li>${anchor(out, label, href)}</li>`).join('')}</ul>
</div></footer>
<script src="${root}site/site.js"></script>
${scripts.map((name) => `<script src="${root}site/${name}"></script>`).join('\n')}
</body>
</html>
`;
}

/** A table from plain column names and rows of HTML cells. Every cell carries its column name for the phone layout. */
export const table = (head, rows) => `<div class="scroll c${Math.min(head.length, 5)}"><table><thead><tr>${head.map((name) => `<th>${esc(name)}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell, column) => `<td data-l="${esc(head[column])}">${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

/** A page with the list of all pages on the left and the sections of this page on the right. */
export function documentBody({ out, lang, groups, html, toc, source, pager = [] }) {
  const t = UI[lang];
  const side = groups.map(([name, items]) => `<p>${esc(name)}</p><ul>${items.map((item) => `<li>${anchor(out, item.label, item.out, item.out === out)}</li>`).join('')}</ul>`).join('');
  const [previous, next] = pager;
  return `<div class="doc">
<nav class="side" aria-label="${t.pages}"><details open><summary>${t.pages}</summary>${side}</details></nav>
<script>if (innerWidth < 961) document.querySelector('.side details').open = false;</script>
<article>
${html.replace('</h1>', `</h1>\n${source ? `<p class="meta"><a href="${source}">${t.edit}</a></p>` : ''}`)}
<div class="pager">${previous ? `<a href="${rel(out, previous.out)}">${t.previous}：${esc(previous.label)}</a>`.replace('：', lang === 'zh' ? '：' : ': ') : ''}${next ? `<a href="${rel(out, next.out)}">${t.next}${lang === 'zh' ? '：' : ': '}${esc(next.label)}</a>` : ''}</div>
</article>
<nav class="side toc" aria-label="${t.toc}">${toc.length ? `<p>${t.toc}</p><ul>${toc.map(({ id, text }) => `<li><a href="#${id}">${esc(text)}</a></li>`).join('')}</ul>` : ''}</nav>
</div>`;
}
