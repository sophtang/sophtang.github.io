// Append ?figures to review the proposed illustrations in context.
if (new URLSearchParams(location.search).has('figures')) {
  for (const proposal of document.querySelectorAll('article template')) {
    proposal.replaceWith(proposal.content);
  }
}

const root = document.documentElement;
root.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
document.querySelector('.theme-toggle').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
};

const toggle = document.querySelector('.contents-toggle');
const contents = document.querySelector('.contents-nav');
const expanded = () => toggle.getAttribute('aria-expanded') === 'true';
const closeContents = () => toggle.setAttribute('aria-expanded', 'false');
toggle.onclick = () => toggle.setAttribute('aria-expanded', String(!expanded()));
document.addEventListener('click', event => {
  if (!contents.contains(event.target)) closeContents();
});
contents.addEventListener('focusout', event => {
  if (!contents.contains(event.relatedTarget)) closeContents();
});
contents.addEventListener('keydown', event => {
  if (event.key === 'Escape' && expanded()) {
    closeContents();
    toggle.focus();
  }
});

const links = [...contents.querySelectorAll('.contents-list a')];
const sections = links.map(link => document.querySelector(link.hash));
links.forEach((link, i) => {
  link.addEventListener('click', event => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.pushState(null, '', link.hash);
    closeContents();
    const section = sections[i];
    const heading = section.querySelector('h1, h2, h3') || section;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    section.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  });
});
function trackReading() {
  const visible = scrollY > 120;
  contents.classList.toggle('is-visible', visible);
  contents.inert = !visible;
  if (!visible) closeContents();
  const line = Math.min(innerHeight * .28, 220);
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
  let index = sections.findLastIndex(section => section.getBoundingClientRect().top <= line);
  // A part and its first subsection can both sit above the reading line after a jump.
  const target = links.findIndex(link => link.hash === location.hash);
  if (target >= 0 && Math.abs(sections[target].getBoundingClientRect().top - parseFloat(getComputedStyle(root).scrollPaddingTop)) < 1) {
    index = target;
  } else if (atEnd) {
    index = links.length - 1;
  }
  const current = links[index] || links[0];
  if (current.hasAttribute('aria-current')) return;
  contents.querySelector('[aria-current]')?.removeAttribute('aria-current');
  current.setAttribute('aria-current', 'location');
  contents.querySelector('.contents-current').textContent = current.textContent;
}
addEventListener('scroll', trackReading, { passive: true });
addEventListener('resize', trackReading);
addEventListener('load', trackReading);
addEventListener('pageshow', trackReading);
new ResizeObserver(trackReading).observe(document.querySelector('#main'));
matchMedia('(max-width: 1279px)').addEventListener('change', closeContents);
trackReading();

// A cached timeline can load before blog.js starts listening for figure heights.
window.addEventListener('load', () => {
  const timeline = document.querySelector('iframe[src="paper-timeline.html"]');
  timeline.contentWindow.postMessage({type: 'fig-theme', theme: root.dataset.theme}, '*');
});

document.querySelectorAll('.gallery').forEach(gallery => {
  const track = gallery.querySelector('.poster-track');
  const posters = [...track.children];
  const controls = gallery.querySelector('.poster-controls');
  const [prev, next] = controls.querySelectorAll('button');
  const caption = controls.querySelector('span');
  let active = -1;

  function update() {
    const stride = posters[1].offsetLeft - posters[0].offsetLeft;
    const index = Math.max(0, Math.min(posters.length - 1, Math.round(track.scrollLeft / stride)));
    if (index === active) return;
    const hadFocus = gallery.contains(document.activeElement) &&
      (track.contains(document.activeElement) ||
       (document.activeElement === prev && index === 0) ||
       (document.activeElement === next && index === posters.length - 1));
    active = index;
    posters.forEach((poster, i) => {
      poster.classList.toggle('before', i < index);
      poster.classList.toggle('after', i > index);
      poster.tabIndex = i === index ? 0 : -1;
    });
    if (hadFocus) posters[index].focus({preventScroll: true});
    caption.textContent = posters[index].dataset.caption;
    prev.disabled = index === 0;
    next.disabled = index === posters.length - 1;
  }
  function show(index) {
    if (!posters[index]) return;
    track.scrollTo({left: posters[index].offsetLeft - posters[0].offsetLeft});
  }
  posters.forEach((poster, i) => poster.addEventListener('click', event => {
    if (i === active) return;
    event.preventDefault();
    show(i);
  }));
  prev.onclick = () => show(active - 1);
  next.onclick = () => show(active + 1);
  gallery.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    show(active + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  track.addEventListener('scroll', update, {passive: true});
  new ResizeObserver(update).observe(track);
  controls.hidden = false;
  update();
});

// Leave playback to the reader when reduced motion is enabled.
if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
  document.querySelectorAll('.post video:not([controls])').forEach(video => { video.controls = true; });
} else {
  const playback = new IntersectionObserver(entries => {
    for (const {target: video, intersectionRatio} of entries) {
      if (intersectionRatio >= 0.4) {
        if (video.paused && !video.ended) {
          video.play().catch(error => {
            if (error.name === 'NotAllowedError') video.controls = true;
          });
        }
      } else if (intersectionRatio < 0.1) {
        video.pause();
      }
    }
  }, {threshold: [0.1, 0.4]});
  document.querySelectorAll('.post video[muted]').forEach(video => playback.observe(video));
}

// Keep the homepage URL as a fallback for new tabs or unavailable schedule assets.
const schedule = document.querySelector('#popup-neurips2026');
const scheduleLink = document.querySelector('a[href="https://sophtang.github.io/#neurips2026"]');
if (schedule?.showModal && scheduleLink && schedule.querySelector('.nt-card')) {
  const inner = schedule.querySelector('.nt-inner');
  function fitSchedule() {
    if (!schedule.open) return;
    const scale = Math.min(.9, (innerWidth - 64) / inner.offsetWidth, (innerHeight - 110) / inner.offsetHeight);
    inner.style.zoom = Math.max(innerWidth < 700 ? .72 : .5, scale);
    inner.style.setProperty("--schedule-scale", inner.style.zoom);
  }
  function openSchedule() {
    schedule.showModal();
    fitSchedule();
  }
  scheduleLink.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    openSchedule();
  });
  schedule.addEventListener('click', event => {
    if (event.target === schedule) schedule.close();
  });
  schedule.addEventListener('close', () => {
    schedule.querySelector('.nt-legend [aria-pressed="true"]')?.click();
    schedule.querySelector('.schedule-scroll').scrollTo(0, 0);
    if (location.hash === '#neurips2026') history.replaceState(null, '', location.pathname + location.search);
  });
  new ResizeObserver(fitSchedule).observe(inner);
  addEventListener('resize', fitSchedule);
  addEventListener('hashchange', () => {
    if (location.hash === '#neurips2026') openSchedule();
    else schedule.close();
  });
  if (location.hash === '#neurips2026') openSchedule();
}
