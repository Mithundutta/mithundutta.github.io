/* Site behaviour. Plain JavaScript, no libraries. You do not need to edit this file to change the content. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Menu, reading progress and current section ---------- */
  const menu = $('#menu'), nav = $('#nav');
  const setMenu = o => { nav.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  const bar = $('#progress'), links = $$('a', nav), secs = $$('main section');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    let cur = secs[0];
    for (const s of secs) if (s.getBoundingClientRect().top < innerHeight * .4) cur = s;
    if (max - scrollY < 4) cur = secs[secs.length - 1];
    links.forEach(a => a.hash === '#' + cur.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Ease blocks in as they are reached ---------- */
  const rises = $$('.rise');
  const seen = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in-view'); seen.unobserve(e.target); }
  }), { rootMargin: '0px 0px -6% 0px' });
  rises.forEach(el => {
    const i = [...el.parentElement.children].indexOf(el) % 5;
    el.style.setProperty('--d', i * .07 + 's'); seen.observe(el);
  });

  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const t = b.textContent;
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; }
    catch (e) { b.textContent = 'Copying is blocked in this browser'; }
    setTimeout(() => { b.textContent = t; }, 1800);
  }));

  /* ---------- Enlarged pictures ---------- */
  const dlg = $('#viewer'), big = $('#viewer img'), cap = $('#viewer p');
  let set = [], at = 0;
  const show = i => {
    at = (i + set.length) % set.length;
    const im = $('img', set[at]); big.src = im.getAttribute('src'); big.alt = im.alt;
    cap.textContent = ($('figcaption', set[at].closest('li')) || $('p', set[at].closest('li'))).textContent;
  };
  $('#prev').addEventListener('click', () => show(at - 1));
  $('#next').addEventListener('click', () => show(at + 1));
  $('#close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });

  /* ---------- Moving strips: projects, publications, maps and photos ----------
     The list is doubled so that it can run round without an end. It stops while the
     reader points at it, touches it, uses the keyboard in it or presses pause.
     A filter can leave too few items to fill the screen; then the strip stands still. */
  $$('.strip').forEach(strip => {
    const ul = $('ul', strip), all = [...ul.children], speed = +strip.dataset.speed, what = strip.dataset.label;
    let x = 0, last = 0, hold = false, paused = still.matches, onScreen = false, resume = 0, shown = all, loops = false;

    const ctl = document.createElement('div'); ctl.className = 'ctl';
    const mk = (icon, label) => { const b = document.createElement('button'); b.setAttribute('aria-label', label);
      b.innerHTML = `<svg class="ic"><use href="#i-${icon}"/></svg>`; ctl.append(b); return b; };
    const prev = mk('left', 'Previous ' + what), pp = mk('pause', 'Pause the moving ' + what), next = mk('right', 'More ' + what);
    strip.append(ctl);
    const paint = () => { $('use', pp).setAttribute('href', paused ? '#i-play' : '#i-pause'); pp.setAttribute('aria-label', (paused ? 'Start' : 'Pause') + ' the moving ' + what); };
    pp.addEventListener('click', () => { paused = !paused; resume = 0; paint(); }); paint();

    const build = list => {
      shown = list; ul.replaceChildren(...list); ul.scrollLeft = 0;
      const end = list[list.length - 1], width = end.offsetLeft + end.offsetWidth - list[0].offsetLeft;
      loops = width > ul.clientWidth;
      if (loops) list.forEach(li => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true');
        $$('button,a', c).forEach(b => { b.tabIndex = -1; }); ul.append(c); });
      ul.classList.toggle('few', !loops); ctl.hidden = !loops;
      x = 0; last = 0;
    };
    const loop = () => loops ? ul.children[shown.length].offsetLeft - ul.children[0].offsetLeft : 0;
    const wrap = v => { const w = loop(); return w ? ((v % w) + w) % w : 0; };
    build(all);
    addEventListener('load', () => build(shown));
    let vw = innerWidth; addEventListener('resize', () => { if (innerWidth !== vw) { vw = innerWidth; build(shown); } });

    const chips = $(`.chips[data-for="${ul.id}"]`);
    if (ul.id && chips) chips.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      $$('button', chips).forEach(o => o.setAttribute('aria-pressed', o === b));
      build(all.filter(li => b.dataset.f === 'all' || li.dataset.type === b.dataset.f));
    });

    const step = d => { resume = performance.now() + 2600;
      const w = loop(); if (d < 0 && ul.scrollLeft < 420) ul.scrollLeft += w; if (d > 0 && ul.scrollLeft > w) ul.scrollLeft -= w;
      ul.scrollBy({ left: d * Math.min(520, ul.clientWidth * .8), behavior: still.matches ? 'auto' : 'smooth' }); };
    prev.addEventListener('click', () => step(-1)); next.addEventListener('click', () => step(1));

    ul.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hold = true; });
    ul.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hold = false; });
    ul.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) hold = true; });
    ul.addEventListener('focusout', () => { hold = false; });
    for (const t of ['touchstart', 'touchmove', 'wheel']) ul.addEventListener(t, () => { resume = performance.now() + 2600; }, { passive: true });

    /* Drag with the mouse. A drag never counts as a click. */
    let down = null, moved = false;
    ul.addEventListener('dragstart', e => e.preventDefault());
    ul.addEventListener('pointerdown', e => { moved = false; if (loops && e.pointerType === 'mouse' && e.button === 0) down = { x: e.clientX, s: ul.scrollLeft }; });
    addEventListener('pointermove', e => { if (!down) return; const d = e.clientX - down.x;
      if (Math.abs(d) > 5) { moved = true; ul.classList.add('drag'); } if (moved) ul.scrollLeft = wrap(down.s - d); });
    addEventListener('pointerup', () => { down = null; ul.classList.remove('drag'); });
    ul.addEventListener('click', e => {
      if (moved) { moved = false; e.preventDefault(); return; }
      const b = e.target.closest('.shot'); if (!b) return;
      set = shown.map(li => $('.shot', li)); show([...ul.children].indexOf(b.closest('li')) % shown.length); dlg.showModal();
    });

    new IntersectionObserver(es => { onScreen = es[0].isIntersecting; last = 0; }).observe(strip);
    const tick = t => {
      if (!loops || hold || paused || !onScreen || down || dlg.open || t < resume) last = 0;
      else {
        if (!last) x = ul.scrollLeft;
        else { x = wrap(x + speed * Math.min(60, t - last) / 1000); ul.scrollLeft = x; }
        last = t;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
})();
