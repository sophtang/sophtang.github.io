(() => {
  const KINDS = {
    poster: {name: 'Poster', c: '#6b67ee', bg: '#6b67ee'},
    workshop: {name: 'Workshop', c: '#50b2d7', bg: '#2e8fb8'},
    social: {name: 'Meetup and social', c: '#7fe5c1', bg: '#25a47b'},
  };
  const DAYS = ['Tue Dec 8', 'Wed Dec 9', 'Thu Dec 10', 'Fri Dec 11', 'Sat Dec 12'];
  const IMG = new URL('../img/neurips26/', document.currentScript.src).href;

  // posters shown above the axis: [day, kind, image, link]
  const IMAGES = [
    [0, 'poster', 'entangled-poster-web.jpg', 'https://sophtang.github.io/entangledsbm/'],
    [1, 'poster', 'efm-poster-web.jpg', 'https://sophtang.github.io/expanding-flow-maps/'],
    [2, 'poster', 'actflow-poster-web.jpg', 'https://www.alphaxiv.org/abs/2606.08802'],
    [3, 'workshop', 'lfd-poster-web.jpg', 'https://llm-to-flow-distillation.github.io/'],
  ];

  // [day, kind, tag, time, title, details, link]
  const EVENTS = [
    [0, 'poster', 'Poster', '17:00 – 20:00', 'Entangled Schrödinger Bridge Matching',
      'Hall 1–4 · #S1812 · Poster Session 2', 'https://sophtang.github.io/entangledsbm/'],
    [1, 'poster', 'Poster', '10:00 – 13:00', 'Expanding Flow Maps',
      'Hall 1–4 · #S4214 · Poster Session 3', 'https://sophtang.github.io/expanding-flow-maps/'],
    [1, 'social', 'Meetup', '14:00 – 16:00', 'Discrete Diffusion Meetup @ NeurIPS Sydney',
      'Co-hosting with 3 others · <u>luma.com/rka14doo</u>', 'https://luma.com/rka14doo'],
    [1, 'poster', 'Poster', '17:00 – 20:00', 'Beckmann Transport Models: From Autonomous Flows to One-Step Maps',
      'Hall 1–4 · #S4214', 'https://www.alphaxiv.org/abs/2608.01692'],
    [2, 'poster', 'Poster', '10:00 – 13:00', 'Active Flow Expansion for Out-of-Distribution Discovery: from Theory to Molecules',
      'Hall 1–4 · #S1708 · Poster Session 5', 'https://www.alphaxiv.org/abs/2606.08802'],
    [3, 'workshop', 'Workshop paper', '', 'LLM-to-Flow Distillation: Teaching Natural Language Goals to Scientific Generators',
      'In the Agentic AI for Biological Discovery: Toward Closed-Loop Life-Science Intelligence workshop', 'https://llm-to-flow-distillation.github.io/'],
    [3, 'social', 'Social', '19:00 – 22:00', 'BeNTo Workshop Social @ NeurIPS 2026 (Sydney)',
      'Co-hosting with 4 others · <u>luma.com/8xy4o2fl</u>', 'https://luma.com/8xy4o2fl'],
    [4, 'workshop', 'Workshop', '08:00 – 17:00', 'Beyond Next Token Prediction: Diffusion and Flow Models for Next-Generation Decoding (BeNTo)',
      'Hall 4 · Co-organizing', 'https://bento-neurips.github.io/'],
  ];

  const root = document.getElementById('neurips-timeline');
  const grid = root.querySelector('.nt-grid');
  const link = href => `href="${href}" target="_blank" rel="noopener"`;

  let html = `<div class="nt-upanel"></div><div class="nt-panel"></div><div class="nt-axis"><div class="nt-line"></div><div class="nt-tip"></div>${
    DAYS.map((d, i) => `<div class="nt-day" style="left:${(i + .5) * 100 / DAYS.length}%">${d}</div>`).join('')}</div>`;
  DAYS.forEach((_, i) => {
    const imgs = IMAGES.filter(m => m[0] === i);
    html += `<div class="nt-ucol${imgs.length ? ' has' : ''}" style="grid-column:${i + 1}">${imgs.map(([, kind, src, href]) =>
      `<a class="nt-shot" data-kind="${kind}" ${link(href)}><img src="${IMG}${src}" alt="" loading="lazy" style="--line:${KINDS[kind].c}"></a>`).join('')}</div>`;
    const evs = EVENTS.filter(e => e[0] === i);
    html += `<div class="nt-col${evs.length ? ' has' : ''}" style="grid-column:${i + 1}">${evs.map(([, kind, tag, time, name, meta, href]) =>
      `<a class="nt-card" data-kind="${kind}" ${link(href)} style="--line:${KINDS[kind].c}">
        <div class="nt-when"><span class="nt-time">${time}</span><span class="nt-tag" style="--tag:${KINDS[kind].bg}">${tag}</span></div>
        <div class="nt-name">${name}</div><div class="nt-meta">${meta}</div></a>`).join('')}</div>`;
  });
  grid.innerHTML = html;

  root.querySelector('.nt-legend').innerHTML = Object.entries(KINDS).map(([k, v]) =>
    `<button type="button" data-filter="${k}" aria-pressed="false"><span class="nt-sw" style="--line:${v.c}"></span>${v.name}</button>`).join('') +
    '<span class="nt-sub">All times AEDT (GMT+11)</span>';

  for (const shot of grid.querySelectorAll('.nt-shot')) {
    const card = [...grid.querySelectorAll('.nt-card')].find(item => item.href === shot.href);
    if (card) shot.querySelector('img').alt = card.querySelector('.nt-name').textContent + ' poster';
  }

  // legend entries highlight one kind of event at a time
  let filter = null;
  const buttons = [...root.querySelectorAll('.nt-legend button')];
  function setFilter(next) {
    filter = filter === next ? null : next;
    grid.classList.toggle('is-filtering', !!filter);
    for (const el of grid.querySelectorAll('[data-kind]')) el.classList.toggle('is-match', el.dataset.kind === filter);
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.filter === filter));
  }
  for (const b of buttons) b.addEventListener('click', () => setFilter(b.dataset.filter));
})();
