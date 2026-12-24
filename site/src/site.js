// Menu, search, copy buttons, the list of sections and the filter of the API page. Plain script, no library.
{
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const { root, lang } = document.body.dataset;

  const menu = $('.menu');
  menu.addEventListener('click', () => {
    const open = $('#nav').classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });

  for (const button of $$('.copy')) {
    const label = button.textContent;
    button.addEventListener('click', async () => {
      const code = $('code', button.parentElement);
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = button.dataset.done;
      } catch {
        getSelection().selectAllChildren(code);
        button.textContent = button.dataset.failed;
      }
      setTimeout(() => { button.textContent = label; }, 2000);
    });
  }

  // Search: the index is one script file, loaded when the field is used for the first time.
  const field = $('#q');
  const hits = $('#hits');
  let loading;
  const load = () => (loading ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `${root}site/search.js`;
    script.onload = () => resolve(self.OUSIF_INDEX.filter((entry) => entry.l === lang));
    script.onerror = reject;
    document.head.append(script);
  }));
  const run = async () => {
    const words = field.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) { hits.hidden = true; return; }
    const index = await load();
    const found = [];
    for (const entry of index) {
      const head = `${entry.p} ${entry.h}`.toLowerCase();
      const text = entry.x.toLowerCase();
      let score = 0;
      for (const word of words) {
        const inHead = head.includes(word);
        if (!inHead && !text.includes(word)) { score = 0; break; }
        score += inHead ? 10 : 1;
      }
      if (score) found.push([score, entry]);
    }
    found.sort((a, b) => b[0] - a[0]);
    hits.replaceChildren(...found.slice(0, 12).map(([, entry]) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      const title = document.createElement('b');
      link.href = root + entry.u;
      title.textContent = entry.h === entry.p ? entry.p : `${entry.h}（${entry.p}）`;
      const at = Math.max(0, entry.x.toLowerCase().indexOf(words[0]) - 24);
      link.append(title, `${at ? '…' : ''}${entry.x.slice(at, at + 90)}${entry.x.length > at + 90 ? '…' : ''}`);
      item.append(link);
      return item;
    }));
    if (!found.length) {
      const none = document.createElement('li');
      none.className = 'none';
      none.textContent = hits.dataset.none;
      hits.append(none);
    }
    hits.hidden = false;
  };
  field.addEventListener('focus', () => { load().catch(() => {}); });
  field.addEventListener('input', () => { run().catch(() => {}); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { hits.hidden = true; }
    if (event.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { event.preventDefault(); field.focus(); }
    if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && !hits.hidden && $('.search').contains(document.activeElement)) {
      event.preventDefault();
      const all = [field, ...$$('a', hits)];
      const next = all.indexOf(document.activeElement) + (event.key === 'ArrowDown' ? 1 : -1);
      all[Math.min(Math.max(next, 0), all.length - 1)].focus();
    }
  });
  document.addEventListener('click', (event) => { if (!$('.search').contains(event.target) || event.target.closest('.hits a')) hits.hidden = true; });

  // Marks the current section in the list on the right.
  const entries = $$('.toc a').map((link) => [link, document.getElementById(link.hash.slice(1))]).filter(([, heading]) => heading);
  if (entries.length) {
    const mark = () => {
      const current = entries.findLast(([, heading]) => heading.getBoundingClientRect().top < 140);
      for (const [link] of entries) link.classList.toggle('on', link === current?.[0]);
    };
    addEventListener('scroll', mark, { passive: true });
    mark();
  }

  // API page: filter, and open the operation that the address names.
  const filter = $('#api-filter');
  if (filter) {
    const apply = () => {
      const words = filter.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      let shown = 0;
      for (const group of $$('.group')) {
        let own = 0;
        for (const operation of $$('.op', group)) {
          const match = words.every((word) => operation.firstElementChild.textContent.toLowerCase().includes(word));
          operation.hidden = !match;
          own += match;
        }
        group.hidden = !own;
        shown += own;
      }
      $('#api-count').textContent = `${shown} 个操作`;
    };
    filter.addEventListener('input', apply);
    apply();
    const open = () => { const target = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (target?.matches('details')) { target.open = true; target.scrollIntoView(); } };
    addEventListener('hashchange', open);
    open();
  }
}
