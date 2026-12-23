/* Alberto Fachechi — personal website.
   The figures are drawn from the pages themselves: add an entry to cv.html, teaching.html,
   publications.html or news.json and they follow. */
window.MathJax = { tex: { inlineMath: [['$', '$'], ['\\(', '\\)']], tags: 'ams' } };
document.documentElement.classList.add('js');

{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Long lists: <ul data-limit="4"> shows 4 entries and a button ---------- */
  const limit = (list, n, what = '') => {
    const items = [...list.children];
    if (items.length <= n) return;
    let all = false;
    const btn = el('button', { type: 'button', className: 'btn more' });
    const draw = () => { items.forEach((x, i) => { x.hidden = !all && i >= n; }); btn.textContent = all ? 'Show fewer' : 'Show all ' + items.length + what; btn.setAttribute('aria-expanded', all); };
    btn.onclick = () => { all = !all; draw(); };
    list.after(btn); draw();
  };
  $$('ul[data-limit]').forEach((u) => limit(u, +u.dataset.limit));

  /* ---------- News, from news.json ---------- */
  const news = $('#news');
  if (news) fetch('news.json').then((r) => r.json()).then((data) => {
    data.slice(0, +news.dataset.max || data.length).forEach((n) => {
      const [d, m, y] = n.date.split('/').map(Number);
      news.append(el('div', { className: 'news-item' }, el('time', { textContent: d + ' ' + MONTHS[m - 1] + ' ' + y }), el('span', { textContent: n.content })));
    });
    if (news.dataset.limit) limit(news, +news.dataset.limit, ' news items');
  }).catch((e) => console.error('Error fetching news:', e));

  /* ---------- Home: Hopfield network ---------- */
  const canvas = $('#spins');
  if (canvas) {
    // Three 80x80 binary patterns, as hexadecimal bits.
    const HEX = ["0000000000000000000000000000038000000000000000001ffc00000000000000007fff8000000000000001ffffc008000000000007ffffe00000000000000ffffff00000000000001ffffff82100000000003ffffffc0000000000003ffffffc0000000000007ffffffe0400000000007ffd7ffe000000000000fdffffff000000000000f65bf7ff100000000000c955553f800000000000d2010a2b8000000000018800008b800200000001a000000a81000000000100000000c000000000032000000ac0000000000300000000c00000000003200000004000000000020000000440000000000240000000e0000000000600000002600000000002000000086000000000049000000060000000000600000002400000000002000000006000000000020000000440000000000258000000400000000006778001f960000000000282c00f9c400000000002022014064000000000021b8003a0c0000000000213800bb040000000000209002100c0000000000204080020c0000000000200004000c4000000000300080000c0000000000300005000c000000000030008200094800000000300041001c000000000010010100192000000000100100801c044000000018000000394000000000380000017c29000000001f000201ba80000000011d00e701f92a400000044f01ef02f480080000101f0bffc1f255200000028f9ffff3f522420000904fbffffdea941040000aa77fc7ffe5494900012017e1451fd4a49000001543f0001fd5124a800482a7f0015fcaa9224000541efdff7f654a94900a217efeffbf3ca45240014bfe7ffffe7e928aa0240ffe7eaafc3f555250013ffe3fcbf07f08a92048fffe1ebdf07ff2155007fffe0ff7c0fffd4aa11ffffe03ff80ffff21207ffffe01fc01fffffca1ffffff000003ffffff27ffffff800007ffffffdfffffffc0000fffffffeffffffff0003ffffffffffffffffef5fffffffffffffffff7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff", "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000007e00007e00007e000000ff8000ff0001ff000001ffc001ff8001ff800001ffc003ffc003ffc00003ffc003ffc003ffc00003ffe003ffc007ffc00003ffe003ffc007ffc00003ffe003ffc003ffc00003ffe003ffc007ffc00001fff801ffc01fff800000ffee03ffc077ff0000007f13867e31d8fe000000318cf8621f318c00000020863cc33c618400000020c1e7c1e783060000006040c1c38382020000004061e1ff86c6020000004026193c986402000000403c0fe7f03c03000000c0180781e0180100000080381f81f81c01000000806c76c32e13010000008185c46623b18180000183070c1830e0c0800001061e0c3c10786080001f8cf3f8421fcf31f8003ffbc3fd81bfc3cffc007ffe07ff00ffe07ffe00fff80fff00fff01fff00fff00fff00fff00fff00fff00fff00fff00fff00fff00fff00fff00fff00fff00fff00fff00fff00fff80fff00fff01fff007ffe07ff00ffe07ffe003ff383ff81ffe1cffe001f8ce3f8c31fc719f80001063e083c187c60c00001830f0c1830f0c08000008187c43c33b18180000080cc76c32e330100000080381f81f81e01000000c0180700e01c01000000403c0fc3f03c030000004036197ed86402000000406361fe8ec6020000006041c1e783820200000020c1e781e7830600000020863cc33cc186000000318c78431e31840000007f19cc7e3398fe000000ffe703ffe0edff000001fffc01ffc03fff800001ffe003ffc007ffc00003ffc003ffc003ffc00003ffe003ffc007ffc00003ffe003ffc007ffc00003ffe003ffc003ffc00003ffc003ffc003ffc00001ffc001ff8003ff800000ff8000ff8001ff0000007f00007e0000fe000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", "000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001ffffffffffffc0000001ffffffffffffc0000001ffffffffffffc0000001ffffffffffffc0000001ffffffffffffc0000001ffffffffffffc0000000ffffffffffffc00000007fffffffffffc00000007fffffffffffc00000001fffc00000ffc00000001fffe000007fc00000000fffe000007fc000000007fff000001fc000000007fff000001fc000000003fff800001fc000000000fffe00000000000000007fff00000000000000003fff80000000000000003fff80000000000000003fff80000000000000001fffc00000000000000007fff00000000000000003fff80000000000000003fff80000000000000001fffc0000000000000000fffe0000000000000000fffe00000000000000003fff80000000000000003fff80000000000000001fffc0000000000000000fffe0000000000000001fffc0000000000000003fff80000000000000003fff8000000000000000fffe0000000000000001fffc0000000000000001fffc0000000000000003fff80000000000000003fff80000000000000007fff0000000000000001fffc0000000000000003fff80000000000000007fff00000000000000007fff0000000000000000fffe0000000000000003fff800000fe000000007fff000000fe00000000ffff000001fe00000000ffff000001fe00000000fffe000001fc00000001fffc000001fc00000007fff0000007fc0000000ffffffffffffc0000000ffffffffffffc0000001ffffffffffffc0000003ffffffffffffc0000003ffffffffffff80000003ffffffffffff80000003ffffffffffff80000003ffffffffffff80000003ffffffffffff8000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"];
    const N = 80, NN = N * N, g = canvas.getContext('2d'), q = canvas.width / N;
    const XI = HEX.map((h) => Int8Array.from({ length: NN }, (_, i) => (parseInt(h[i >> 2], 16) >> (3 - (i & 3))) & 1 ? 1 : -1));
    const dot = (a, b) => { let s = 0; for (let i = 0; i < NN; i++) s += a[i] * b[i]; return s / NN; };
    // J = xi^T C^-1 xi / N (projection rule, the infinite dreaming-time limit), with C the pattern correlation matrix.
    const inv3 = ([[a, b, c], [d, e, f], [p, h, i]]) => {
      const A = e * i - f * h, B = f * p - d * i, C = d * h - e * p, D = a * A + b * B + c * C;
      return [[A, c * h - b * i, b * f - c * e], [B, a * i - c * p, c * d - a * f], [C, b * p - a * h, a * e - b * d]].map((r) => r.map((x) => x / D));
    };
    const CI = inv3(XI.map((x) => XI.map((y) => dot(x, y))));
    const s = Int8Array.from(XI[0]), order = Array.from({ length: NN }, (_, i) => i);
    const noise = $('#noise'), buttons = $$('[data-pattern]');
    let k = 0, timer, raf;
    const stop = () => { clearTimeout(timer); cancelAnimationFrame(raf); };
    const draw = () => {
      g.clearRect(0, 0, canvas.width, canvas.height);
      g.fillStyle = '#0c1413';
      g.beginPath();
      for (let i = 0; i < NN; i++) {
        const x = (i % N + 0.5) * q, y = (Math.floor(i / N) + 0.5) * q, r = s[i] > 0 ? q * 0.47 : q * 0.09;
        g.moveTo(x + r, y); g.arc(x, y, r, 0, 6.2832);
      }
      g.fill();
      $('#overlap').textContent = dot(s, XI[k]).toFixed(2);
    };
    // Zero-temperature dynamics, spins updated in random order.
    const relax = () => {
      stop();
      for (let i = NN - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
      let at = 0;
      const block = calm.matches ? NN : 70;
      const step = () => {
        const m = XI.map((x) => dot(x, s)), w = CI.map((r) => r[0] * m[0] + r[1] * m[1] + r[2] * m[2]);
        for (const end = Math.min(NN, at + block); at < end; at++) { const i = order[at]; s[i] = w[0] * XI[0][i] + w[1] * XI[1][i] + w[2] * XI[2][i] >= 0 ? 1 : -1; }
        draw();
        if (at < NN) raf = requestAnimationFrame(step);
      };
      step();
    };
    const corrupt = () => {
      stop();
      const p = (noise ? +noise.value : 35) / 100;
      for (let i = 0; i < NN; i++) s[i] = Math.random() < p ? -XI[k][i] : XI[k][i];
      draw();
      timer = setTimeout(relax, 700);
    };
    const rub = (e) => {
      stop();
      const b = canvas.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * N, y = (e.clientY - b.top) / b.height * N, R = 7;
      for (let v = Math.max(0, Math.ceil(y - R)); v < Math.min(N, y + R); v++)
        for (let u = Math.max(0, Math.ceil(x - R)); u < Math.min(N, x + R); u++)
          if ((u - x) ** 2 + (v - y) ** 2 < R * R) s[v * N + u] = Math.random() < 0.5 ? 1 : -1;
      draw();
      timer = setTimeout(relax, 500);
    };
    buttons.forEach((b) => { b.onclick = () => { k = +b.dataset.pattern; buttons.forEach((c) => c.setAttribute('aria-pressed', c === b)); corrupt(); }; });
    if (noise) noise.oninput = () => { $('#noise-value').textContent = noise.value + '%'; corrupt(); };
    canvas.onpointermove = canvas.onpointerdown = rub;
    draw();
    if (!calm.matches) timer = setTimeout(corrupt, 900);
  }

  /* ---------- Bio: timeline, from the entries with data-bar="label" ---------- */
  const timeline = $('#timeline');
  if (timeline) {
    const now = new Date(), today = now.getFullYear() + now.getMonth() / 12;
    const when = (t, end) => {
      if (/today/i.test(t)) return today;
      const [m, y] = t.trim().split(/\s+/);
      return +y + (MONTHS.indexOf(m.slice(0, 3)) + (end ? 1 : 0)) / 12;
    };
    const bars = $$('li[data-bar]').map((li) => {
      const [a, b] = $('.date', li).textContent.split(/\s+[-–]\s+/);
      return { t: li.dataset.bar, a: when(a), b: when(b, true), study: !!li.closest('#education') };
    }).sort((p, r) => p.a - r.a);
    const lo = Math.floor(bars[0].a), hi = Math.max(...bars.map((b) => b.b)), X = (v) => (v - lo) / (hi - lo) * 100;
    bars.forEach((b) => {
      const i = el('i'); i.style.cssText = `margin-left:${X(b.a)}%;width:${X(b.b) - X(b.a)}%`;
      const track = el('span', { className: 'track' }, i); track.setAttribute('aria-hidden', 'true');
      timeline.append(el('div', { className: 'bar' + (b.study ? ' study' : '') }, el('span', { textContent: b.t }), track));
    });
    const ticks = el('span', { className: 'ticks' });
    for (let y = lo; y <= hi - 0.5; y += 3) { const t = el('span', { textContent: y }); t.style.left = X(y) + '%'; ticks.append(t); }
    timeline.append(el('div', { className: 'axis' }, el('span', { textContent: 'White: studies. Black: positions.' }), ticks));
  }

  /* ---------- Publications: years, filter, search ---------- */
  const yearOf = (item) => {
    const t = $('.journal-details', item).textContent, arxiv = t.match(/arxiv\D*(\d\d)\d\d\.\d{4,5}/i), y = t.match(/\((\d{4})\)/);
    return +(item.dataset.year || (arxiv ? '20' + arxiv[1] : y ? y[1] : new Date().getFullYear()));
  };
  const years = $('#years');
  if (years) {
    const items = $$('.publication-item').map((e) => ({ e, y: yearOf(e), text: e.textContent.toLowerCase() }));
    const list = $('.publication-list'), input = $('#q'), reset = $('#reset'), groups = {};
    items.forEach(({ e, y }) => {
      const title = $('.title', e), link = $('.url a', e);
      if (link) { const a = el('a', { href: link.href }); a.append(...title.childNodes); title.append(a); }
      (groups[y] ||= el('div')).append(e);
    });
    Object.keys(groups).sort((a, b) => b - a).forEach((y) => list.append(el('section', { className: 'year' }, el('h3', { textContent: y }), groups[y])));
    const none = el('p', { textContent: 'No paper matches this search.', hidden: true });
    list.append(none);
    let pick = 0;
    const draw = () => {
      const s = input.value.trim().toLowerCase();
      let n = 0;
      items.forEach((i) => { const ok = (!pick || i.y === pick) && i.text.includes(s); i.e.hidden = !ok; n += ok; });
      $$('.year').forEach((g) => { g.hidden = !$('.publication-item:not([hidden])', g); });
      $('#count').textContent = n + (n === 1 ? ' paper' : ' papers');
      none.hidden = n > 0;
      reset.hidden = !pick && !s;
      years.classList.toggle('filtering', !!pick);
      $$('button', years).forEach((b) => b.setAttribute('aria-pressed', +b.dataset.y === pick));
    };
    const all = Object.keys(groups).map(Number), lo = Math.min(...all), hi = Math.max(...all);
    years.style.setProperty('--n', hi - lo + 1);
    // Dots shrink when a year has many papers, so the columns stay about 190px tall.
    const most = Math.max(...all.map((y) => items.filter((i) => i.y === y).length));
    years.style.setProperty('--dot', Math.min(30, Math.floor(180 / most) - 4) + 'px');
    for (let y = lo; y <= hi; y++) {
      const n = items.filter((i) => i.y === y).length, b = el('button', { type: 'button' });
      b.dataset.y = y; b.setAttribute('aria-label', y + ', ' + n + ' papers');
      for (let i = 0; i < n; i++) b.append(el('i'));
      b.append(el('span', { textContent: '’' + String(y).slice(2) }));
      b.onclick = () => { pick = pick === y ? 0 : y; draw(); };
      years.append(b);
    }
    input.oninput = draw;
    reset.onclick = () => { pick = 0; input.value = ''; draw(); };
    $('.search').hidden = false;
    draw();
  }

  /* ---------- Teaching: this year's courses, supervised theses ---------- */
  const degrees = $('#degrees');
  if (degrees) {
    // The courses with the same dates as the first one are shown as cards.
    const list = $('#courses ul'), date = (li) => $('.date', li).textContent.trim(), first = date(list.children[0]);
    const cards = el('ul', { className: 'cards' });
    cards.append(...[...list.children].filter((li) => date(li) === first));
    list.before(cards, el('h3', { className: 'subhead', textContent: 'Past courses' }));
    $('#courses h2').textContent = 'This year’s courses';

    const KINDS = ['PhD', 'M.Sc.', 'B.Sc.', 'Short essays'], START = { 'Short essays': 'Short essay' };
    const items = $$('#supervising li').map((e) => ({ e, k: KINDS.find((k) => $$('.location', e)[1].textContent.startsWith(START[k] || k)) }));
    let pick = '';
    const draw = () => {
      items.forEach((i) => { i.e.hidden = !!pick && i.k !== pick; });
      degrees.classList.toggle('filtering', !!pick);
      $$('button', degrees).forEach((b) => b.setAttribute('aria-pressed', b.dataset.k === pick));
    };
    // One dot per thesis, hollow while it is ongoing; dots shrink when there are many.
    const most = Math.max(...KINDS.map((k) => items.filter((i) => i.k === k).length));
    degrees.style.setProperty('--dot', most > 24 ? '16px' : most > 12 ? '24px' : '');
    KINDS.forEach((k) => {
      const mine = items.filter((i) => i.k === k), n = mine.length, dots = el('span', { className: 'dots' });
      const b = el('button', { type: 'button' }, el('b', {}, k, el('span', { className: 'n', textContent: n })), dots);
      mine.forEach((i) => dots.append(el('i', { className: /today/i.test($('.date', i.e).textContent) ? 'open' : '' })));
      b.dataset.k = k; b.setAttribute('aria-label', k + ', ' + n + ' supervised');
      b.onclick = () => { pick = pick === k ? '' : k; draw(); };
      degrees.append(b);
    });
    draw();
  }

  /* ---------- Lists with details (teaching): references, titles and topics on request ---------- */
  $$('ul[data-details]').forEach((list) => {
    const extra = /^(Ref|Refs|Course shared|Thesis title|Essay title|Topic|Supervisor):?/;
    let any = false;
    $$('.location', list).forEach((x) => {
      if (extra.test(x.textContent.trim()) || (list.closest('#supervising') && /^Sapienza/.test(x.textContent.trim()))) { x.classList.add('detail'); any = true; }
    });
    if (!any) return;
    const btn = el('button', { type: 'button', className: 'btn more' });
    const draw = () => { const open = list.classList.contains('open'); btn.textContent = open ? 'Hide details' : 'Show titles and details'; btn.setAttribute('aria-expanded', open); };
    btn.onclick = () => { list.classList.toggle('open'); draw(); };
    list.after(btn); draw();
  });

  /* ---------- Co-workers: co-authorship network, from publications.html ---------- */
  const network = $('#network');
  if (network) fetch('publications.html').then((r) => r.text()).then((html) => {
    // Positions (in %) of the co-authors known so far; new ones are placed next to their co-authors.
    const POS = {"Elena Agliari": [48.07, 65.9], "Adriano Barra": [60.9, 55.32], "Francesco Alemanno": [66.34, 68.37], "Matteo Beccaria": [30.24, 41.76], "Guido Macorini": [17.18, 45.21], "Andrea Alessandrelli": [48.92, 80.9], "Paulo Duarte Mourão": [38.41, 86.37], "Miriam Aquaro": [36.13, 74.17], "Chiara Marullo": [33.1, 60.75], "E. Alfinito": [22.77, 31.67], "Domenico Luongo": [37.97, 29.63], "O. A. Barra": [48.19, 43.83], "L. Franceschi Vento": [57.07, 43.31], "L. Moretti": [48.06, 52.22], "Martino Centonze": [72.63, 49.58], "Shahed Akter": [18.08, 68.18], "Pierpaolo Vivo": [27.25, 94.99], "Pierluigi Bianco": [83.55, 37.28], "Diego Pallara": [71.53, 34.93], "Anthony Coolen": [22.81, 81.74], "M. Mulder": [42.91, 96.43], "J. Steinberg": [64.51, 15.89], "U. Adomaityte": [48.26, 5.87], "P. Mergny": [61.12, 3.57], "D. Barbier": [72.97, 9.7], "R. Monasson": [53.08, 15.02], "M. Cavo": [83.52, 70.05], "D. Delle Cave": [83.02, 81.16], "R. Rizzo": [75.43, 75.89], "E. D’Amone": [91.42, 74.89], "G. Gigli": [93.39, 64.87], "E. Lonardo": [87.95, 57.58], "Loretta Del Mercato": [79.13, 62.76], "Linda Albanese": [63.53, 93.37], "L. Martina": [6.61, 40.33]};
    const key = (n) => { const w = n.normalize('NFD').replace(/[\u0300-\u036f’'.]/g, '').toLowerCase().split(/\s+/); return w[w.length - 1] + '|' + w[0][0]; };
    const full = {};
    Object.keys(POS).forEach((n) => { full[key(n)] = n; });
    const nodes = [], by = {}, edges = {};
    $$('.publication-item', new DOMParser().parseFromString(html, 'text/html')).forEach((item) => {
      const paper = { t: $('.title', item).textContent.trim(), u: $('.url a', item)?.getAttribute('href'), y: yearOf(item) };
      const ids = [...new Set($('.authors', item).textContent.split(/,|\sand\s/).map((a) => a.trim()).filter((a) => a && !/Fachechi/.test(a)).map((a) => {
        const k = key(a);
        if (!(k in by)) { by[k] = nodes.length; nodes.push({ n: full[k] || a.replace(/^([A-Z])\s/, '$1. '), papers: [], near: new Set() }); }
        nodes[by[k]].papers.push(paper);
        return by[k];
      }))].sort((a, b) => a - b);
      ids.forEach((a, i) => ids.slice(i + 1).forEach((b) => { edges[a + ',' + b] = (edges[a + ',' + b] || 0) + 1; nodes[a].near.add(b); nodes[b].near.add(a); }));
    });
    const E = Object.entries(edges).map(([p, w]) => [...p.split(',').map(Number), w]);
    nodes.forEach((n) => { n.r = (3 * Math.sqrt(n.papers.length) + 0.9) * 0.6586; if (POS[n.n]) [n.x, n.y] = POS[n.n]; });
    const fresh = nodes.filter((n) => n.x === undefined);
    fresh.forEach((n, i) => {
      const c = [...n.near].map((j) => nodes[j]).filter((m) => m.x !== undefined), a = i * 2.4;
      const mx = c.length ? c.reduce((s, m) => s + m.x, 0) / c.length : 88, my = c.length ? c.reduce((s, m) => s + m.y, 0) / c.length : 12;
      n.x = mx + 14 * Math.cos(a); n.y = my + 14 * Math.sin(a);
    });
    if (fresh.length) for (let t = 0; t < 400; t++) nodes.forEach((a, i) => nodes.slice(i + 1).forEach((b) => {
      const dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy) || 1e-3, o = a.r + b.r + 1 - d;
      if (o <= 0) return;
      const wa = fresh.includes(a) ? 1 : 0.15, wb = fresh.includes(b) ? 1 : 0.15, s = o / d / (wa + wb) * 0.5;
      a.x += dx * s * wa; a.y += dy * s * wa; b.x -= dx * s * wb; b.y -= dy * s * wb;
    }));
    nodes.forEach((n) => { n.x = Math.min(99 - n.r, Math.max(1 + n.r, n.x)); n.y = Math.min(99 - n.r, Math.max(1 + n.r, n.y)); });

    const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('aria-hidden', 'true');
    const lines = E.map(([a, b, w]) => {
      const l = document.createElementNS(NS, 'line');
      Object.entries({ x1: nodes[a].x, y1: nodes[a].y, x2: nodes[b].x, y2: nodes[b].y }).forEach(([k, v]) => l.setAttribute(k, v));
      return { l, a, b, w };
    });
    svg.append(...lines.map((x) => x.l));
    const joint = (n) => n.papers.length + (n.papers.length === 1 ? ' joint paper' : ' joint papers');
    const buttons = nodes.map((n, i) => {
      const b = el('button', { type: 'button', title: n.n, textContent: n.papers.length >= 9 ? n.n.split(' ').pop() : '' });
      b.style.cssText = `left:${n.x - n.r}%;top:${n.y - n.r}%;width:${2 * n.r}%;height:${2 * n.r}%`;
      b.setAttribute('aria-label', n.n + ', ' + joint(n));
      b.onclick = b.onmouseenter = () => pick(i);
      return b;
    });
    const pick = (i) => {
      const n = nodes[i];
      buttons.forEach((b, j) => { b.setAttribute('aria-pressed', i === j); b.classList.toggle('near', n.near.has(j)); });
      lines.forEach((x) => { const on = x.a === i || x.b === i; x.l.classList.toggle('on', on); x.l.style.strokeWidth = on ? 0.28 + x.w * 0.06 : ''; if (on) svg.append(x.l); });
      const box = $('#coauthor'), rest = n.papers.length - 3;
      box.replaceChildren(el('h2', { textContent: n.n }), el('p', {}, el('strong', { textContent: joint(n) })));
      n.papers.slice(0, 3).forEach((p) => box.append(el('p', {}, el('a', { href: p.u || 'publications.html', textContent: p.t.replace(/\\\(|\\\)|\\mathcal\s*/g, '').replace(/\\Omega/g, 'Ω') }), ' (' + p.y + ')')));
      if (rest > 0) box.append(el('p', {}, el('a', { href: 'publications.html', textContent: 'See the other ' + rest + ' in Publications' })));
    };
    network.append(svg, ...buttons);
    pick(nodes.reduce((m, n, i) => (n.papers.length > nodes[m].papers.length ? i : m), 0));
  }).catch((e) => console.error('Error drawing the network:', e));

  /* ---------- Contact form ---------- */
  const form = $('#contactForm');
  if (form) form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const btn = $('#submitButton'), status = $('#formStatus');
    btn.disabled = true; btn.textContent = 'Sending…'; status.textContent = '';
    try {
      const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(r.status);
      btn.textContent = 'Message sent'; status.textContent = 'Your message has been sent.'; form.reset();
    } catch (e) {
      btn.disabled = false; btn.textContent = 'Send message';
      status.textContent = 'Your message could not be sent. Please try again.';
    }
  });
}
