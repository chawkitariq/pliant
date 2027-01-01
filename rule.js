// Draws every <div class="rule"> from its data attributes. See README.md, "The rule".
// A branch is a filter: fires a "rule" event with {from, to}, or null when released.
(() => {
  const el = (tag, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; parent.append(e); return e; };
  document.querySelectorAll('.rule').forEach(r => {
    const max = +r.dataset.max, count = +(r.dataset.branches || 10), span = max / count, unit = r.dataset.unit || '';
    const values = JSON.parse(r.dataset.values || '[]'), top = Math.max(1, ...values.map(v => v.size || 1));
    const number = new Intl.NumberFormat(document.documentElement.lang || undefined);
    r.style.setProperty('--branches', count);
    for (let k = 0; k < count; k++) {
      const from = k * span, to = from + span;
      // a value past the end stays on the last branch
      const mine = values.filter(v => (v.at > from || (!k && v.at <= 0)) && (v.at <= to || k === count - 1));
      const b = el('button', 'branch' + (k === count / 2 ? ' fold' : k === count / 2 - 1 ? ' last' : ''), r);
      b.type = 'button'; b.setAttribute('aria-pressed', 'false');
      const marks = el('span', 'marks', b), strip = el('span', 'strip', b), total = el('span', 'total', b);
      mine.forEach(v => {
        const i = el('i', v.off ? 'off' : '', marks);
        i.style.left = Math.min(100, Math.max(1, (v.at - from) / span * 100)) + '%';
        i.style.height = 6 + (v.size || 1) / top * 75 + '%';
      });
      [from + span / 2, to].forEach(n => el('em', '', strip).textContent = number.format(n));
      const sum = mine.reduce((a, v) => a + (v.size || 1), 0);
      if (mine.length) { el('b', '', total).textContent = number.format(sum) + (unit && ' ' + unit); el('small', '', total).textContent = ' / ' + mine.length; }
      else total.textContent = r.dataset.none || 'none';
      b.setAttribute('aria-label', `${from}–${to}: ${total.textContent}`);
      b.onclick = () => {
        const on = b.getAttribute('aria-pressed') !== 'true';
        [...r.children].forEach(x => x.setAttribute('aria-pressed', on && x === b));
        r.classList.toggle('on', on);
        r.dispatchEvent(new CustomEvent('rule', { bubbles: true, detail: on ? { from, to: k === count - 1 ? Infinity : to } : null }));
      };
    }
  });
})();
