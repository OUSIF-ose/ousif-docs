import path from 'node:path';
import MarkdownIt from 'markdown-it';
import { DOCS, esc, rel, ui } from './layout.mjs';

/**
 * Renders one Markdown file of ousif-docs.
 * file: its path in the repository; routes: repository path -> page of this site. Links to files without a page go to GitHub.
 */
export function render({ text, file, out, lang, routes }) {
  const t = ui(lang);
  const source = text.split('<!-- OUSIF-ENGLISH-SECTION -->')[0]
    // The page offers the other language itself.
    .replace(/^>\n> This is the full English translation of [\s\S]*?same change\.\n/m, '');
  const md = new MarkdownIt({ html: false, linkify: false });
  const tokens = md.parse(source, {});
  const toc = [];
  const sections = [];
  const used = new Set();
  const plain = (inline) => inline.children.map((child) => (child.type === 'text' || child.type === 'code_inline' ? child.content : child.type === 'softbreak' ? ' ' : '')).join('');

  let columns = 0;
  let heads = [];
  let cell = 0;
  tokens.forEach((token, index) => {
    if (token.type === 'heading_open') {
      const title = plain(tokens[index + 1]);
      const number = title.match(/^(\d+)(?:\.(\d+))?[.\s]/);
      let id = number ? `s${number[1]}${number[2] ? `-${number[2]}` : ''}` : token.tag === 'h1' ? 'top' : `h${index}`;
      while (used.has(id)) id += 'b';
      used.add(id);
      token.attrSet('id', id);
      token.meta = { id, title };
      if (token.tag === 'h2') toc.push({ id, text: title });
      sections.push({ id, title, level: Number(token.tag[1]), text: [] });
    } else if (token.type === 'inline' && tokens[index - 1]?.type !== 'heading_open') {
      sections.at(-1)?.text.push(plain(token));
    } else if (token.type === 'fence') {
      sections.at(-1)?.text.push(token.content);
    } else if (token.type === 'table_open') {
      columns = tokens.slice(index).findIndex((next) => next.type === 'tr_close');
      columns = tokens.slice(index, index + columns).filter((next) => next.type === 'th_open').length;
      // A table with an empty column to write in, such as the test record of a manual.
      heads = tokens.slice(index, index + columns * 3 + 4).filter((next) => next.type === 'inline').slice(0, columns).map(plain);
      token.meta = { columns, record: columns === 2 && /^(记录|Record)$/.test(heads[1]), answers: columns === 2 && /^(填写|Answer)$/.test(heads[1]) };
      if (token.meta.record) sections.at(-1).record = true;
    } else if (token.type === 'tr_open') {
      cell = 0;
    } else if (token.type === 'td_open') {
      token.attrSet('data-l', heads[cell] ?? '');
      cell += 1;
    }
    if (token.type !== 'inline') return;
    for (const child of token.children) {
      if (child.type !== 'link_open') continue;
      const href = child.attrGet('href');
      if (/^[a-z]+:/.test(href) || href.startsWith('#')) continue;
      const [target, hash] = decodeURI(href).split('#');
      const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(file), target));
      child.attrSet('href', routes[resolved] ? rel(out, routes[resolved]) + (hash ? `#${hash}` : '') : `${DOCS}/${encodeURI(resolved)}`);
    }
  });

  let ticks = 0;
  const rules = md.renderer.rules;
  rules.heading_close = (all, index) => {
    const open = all.slice(0, index).findLast((token) => token.type === 'heading_open');
    return open.tag === 'h1' ? '</h1>\n' : `<a class="at" href="#${open.meta.id}" aria-label="${t.here}">#</a></${open.tag}>\n`;
  };
  rules.table_open = (all, index) => `<div class="scroll c${Math.min(all[index].meta.columns, 5)}${all[index].meta.record || all[index].meta.answers ? ' record' : ''}"><table>\n`;
  rules.table_close = () => '</table></div>\n';
  rules.fence = (all, index) => {
    const { content, info } = all[index];
    const code = esc(content.replace(/\n$/, '')).split('\n')
      .map((line) => (info.trim() === 'bash' ? line.replace(/(^|\s)(#\s.*)$/, '$1<span class="c">$2</span>') : line)).join('\n');
    return `<div class="block"><pre><code>${code}</code></pre>${info.trim() === 'text' ? '' : `<button class="copy" type="button" data-done="${t.copied}" data-failed="${t.copyFailed}">${t.copy}</button>`}</div>\n`;
  };
  const html = md.renderer.render(tokens, md.options, {})
    .replace(/<li>\[ \] (.*?)<\/li>/g, (_, text_) => `<li class="tick"><input type="checkbox" id="tick${++ticks}"><label for="tick${ticks}">${text_}</label></li>`);
  return { html: html.replace(/<h2 id="([^"]+)"/g, (tag, id) => (sections.find((part) => part.id === id)?.record ? `<h2 class="new-page" id="${id}"` : tag)), toc, sections: sections.map(({ text: parts, record, ...rest }) => ({ ...rest, text: parts.join(' ').replace(/\s+/g, ' ').trim() })) };
}
