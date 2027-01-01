// Draws any figure as a folded rule: <svg class="fold" viewBox="0 0 300 220" data-points="20,200 150,20 280,200"></svg>
// Separate several rules with ";". data-width sets the thickness (default 26). data-plain hides the ticks.
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const add = (parent, tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.append(e); return e; };
  const draw = svg => {
    const w = +(svg.dataset.width || 26);
    svg.replaceChildren();
    for (const line of svg.dataset.points.split(';')) {
      const p = line.trim().split(/\s+/).map(c => c.split(',').map(Number)), closed = p.length > 2 && p[0].join() === p.at(-1).join();
      for (let i = 1; i < p.length; i++) {
        const [x, y] = p[i - 1], [X, Y] = p[i], len = Math.hypot(X - x, Y - y);
        const g = add(svg, 'g', { transform: `translate(${x} ${y}) rotate(${Math.atan2(Y - y, X - x) * 180 / Math.PI})` });
        add(g, 'rect', { class: 'wood', x: -w / 2, y: -w / 2, width: len + w, height: w, rx: w * .16 });
        if ('plain' in svg.dataset) continue;
        const gap = w * .26, n = Math.floor((len - w) / gap);
        let small = '', tall = '';
        for (let k = 0; k <= n; k++) { const t = `M${w / 2 + (len - w - n * gap) / 2 + k * gap} ${-w / 2}v`; if (k % 5) small += t + w * .2; else tall += t + w * .38; }
        add(g, 'path', { class: 'tick', d: small + tall });
      }
      p.forEach(([x, y], i) => {
        if ((i === 0 || i === p.length - 1) && !closed) return;
        add(svg, 'circle', { class: 'rivet', cx: x, cy: y, r: w * .2 }); add(svg, 'circle', { class: 'pin', cx: x, cy: y, r: w * .08 });
      });
    }
  };
  window.fold = root => (root || document).querySelectorAll('svg.fold').forEach(draw);
  window.fold();
})();
