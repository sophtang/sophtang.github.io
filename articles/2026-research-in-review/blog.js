(() => {
  // Math: $...$ inline and $$...$$ display, rendered by KaTeX.
  if (window.renderMathInElement) {
    renderMathInElement(document.querySelector('.post'), {
      delimiters: [{left: '$$', right: '$$', display: true}, {left: '$', right: '$', display: false}],
      ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'cite'],
      throwOnError: false,
    });
  }

  // Figures with an id are numbered in order of appearance. An in-text reference is an empty link to the
  // figure, <a class="fig-ref" href="#fig-id"></a>, and receives the same number.
  const figures = [...document.querySelectorAll('.post figure[id]')];
  figures.forEach((figure, index) => {
    const caption = figure.querySelector('figcaption');
    if (!caption) return;
    const label = document.createElement('span');
    label.className = 'fig-num';
    label.textContent = `Figure ${index + 1}. `;
    caption.prepend(label);
  });
  for (const ref of document.querySelectorAll('a.fig-ref')) {
    const index = figures.findIndex(figure => '#' + figure.id === ref.hash);
    if (index >= 0) ref.textContent = `Figure ${index + 1}`;
  }

  // Interactive figures are separate pages in iframes. They follow this page's theme and set their own
  // height when they can reach it; these messages cover the cases where they cannot (other origins, file://).
  const embeds = [...document.querySelectorAll('iframe.fig-embed')];
  addEventListener('message', event => {
    if (!event.data || event.data.type !== 'fig-height') return;
    const frame = embeds.find(candidate => candidate.contentWindow === event.source);
    if (frame) frame.style.height = event.data.height + 'px';
  });
  const sendTheme = () => {
    const message = {type: 'fig-theme', theme: document.documentElement.dataset.theme};
    for (const frame of embeds) if (frame.contentWindow) frame.contentWindow.postMessage(message, '*');
  };
  for (const frame of embeds) frame.addEventListener('load', sendTheme);
  new MutationObserver(sendTheme).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});

  // site.js scrolls every in-page link to the heading of its target section, and fails when the target has
  // no heading (a reference, a footnote, a figure). Those links are left to the browser.
  document.addEventListener('click', event => {
    const link = event.target.closest ? event.target.closest('a[href^="#"]') : null;
    if (!link || link.hash.length < 2) return;
    const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (target && !target.querySelector('h1, h2, h3')) event.stopPropagation();
  }, true);

  // Citations and footnotes show their entry on hover or focus, without leaving the paragraph.
  const tip = document.querySelector('.cite-tip');
  const links = document.querySelectorAll('.post cite[data-keys] a, .post .fn a');
  let hideTimer;
  function show(link) {
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    clearTimeout(hideTimer);
    tip.innerHTML = target.innerHTML;
    tip.hidden = false;
    const box = link.getBoundingClientRect();
    const width = tip.offsetWidth;
    const left = Math.max(16, Math.min(box.left + box.width / 2 - width / 2, document.documentElement.clientWidth - width - 16));
    const above = box.top - tip.offsetHeight - 8;
    tip.style.left = `${left + scrollX}px`;
    tip.style.top = `${(above > 8 ? above : box.bottom + 8) + scrollY}px`;
  }
  function hideSoon() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => { tip.hidden = true; }, 160);
  }
  for (const link of links) {
    link.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') show(link); });
    link.addEventListener('pointerleave', hideSoon);
    link.addEventListener('focus', () => show(link));
    link.addEventListener('blur', hideSoon);
  }
  tip.addEventListener('pointerenter', () => clearTimeout(hideTimer));
  tip.addEventListener('pointerleave', hideSoon);
  addEventListener('scroll', () => { tip.hidden = true; }, {passive: true});
})();
