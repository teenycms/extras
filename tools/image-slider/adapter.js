

/* ============================================================================
   Teeny image-slider adapter.
   Bridges the plugin's fields to TeenySlider (bundled above), keeps the legacy
   "Vertical" style working, and keeps window.teeny.resize() in step so the
   sandboxed frame stays the right height. Nothing here loads from a network.
   ========================================================================== */
(() => {
  const root = document.querySelector('.tc-slider');
  if (!root) return;
  const slides = [...root.querySelectorAll('.tc-slide')];
  const resize = () => { if (window.teeny && typeof window.teeny.resize === 'function') window.teeny.resize(); };
  // Keep the frame height right as images decode.
  root.querySelectorAll('img').forEach(img => img.addEventListener('load', resize));

  const style = root.dataset.style || 'slide';
  // Autoplay is Off / Slow / Medium / Fast (legacy "on" counts as Medium). 0 = off.
  const SPEEDS = { slow: 7000, medium: 5000, fast: 3000, on: 5000 };
  const ms = SPEEDS[root.dataset.autoplay] || 0;
  const autoplayOn = ms > 0;
  // Shape overrides the slide aspect ratio; "auto" (or unset) keeps each style's own.
  const RATIOS = { wide: '16 / 9', square: '1 / 1', portrait: '4 / 5', tall: '9 / 16' };
  const ratio = RATIOS[root.dataset.shape] || '';
  if (ratio) root.style.setProperty('--ts-ratio', ratio);

  if (style === 'vertical') { buildVertical(); return; }

  // The plugin's data-autoplay is a speed word, not TeenySlider's format (it reads
  // any value as on), so clear it and let the block below set a real interval.
  root.removeAttribute('data-autoplay');

  // "swipe" is the only legacy name that maps elsewhere; every other value is a
  // TeenySlider style and passes straight through.
  const legacy = { swipe: 'slide' };
  root.setAttribute('data-teeny-slider', legacy[style] || style);
  // Turn autoplay on at the chosen speed. Left off, the "autoplay" style still
  // plays from its own preset (that is what the style is), the rest stay still.
  if (autoplayOn) root.setAttribute('data-autoplay', String(ms));

  if (window.teenyslider) {
    window.teenyslider.init(root);
    root.addEventListener('teenyslider:change', resize);
    requestAnimationFrame(resize);
  }

  /* --- Vertical style (kept from 1.3): photos move up and down in a fixed box. */
  function buildVertical() {
    root.classList.add('tc-vert');
    const count = slides.length;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const auto = autoplayOn && count > 1 && !reduce;
    let index = 0;

    const dots = document.createElement('div');
    dots.className = 'tc-vert__dots';
    root.appendChild(dots);
    const mk = (cls, label, text) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'tc-vert__nav ' + cls; b.setAttribute('aria-label', label); b.textContent = text; root.appendChild(b); return b; };
    const prev = mk('tc-vert__nav--prev', 'Previous photo', '⌃');
    const next = mk('tc-vert__nav--next', 'Next photo', '⌄');
    const buttons = slides.map((_, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Photo ' + (i + 1)); b.addEventListener('click', () => { show(i); kick(); }); dots.appendChild(b); return b; });

    const marks = () => {
      buttons.forEach((b, i) => b.setAttribute('aria-current', String(i === index)));
      prev.hidden = !auto && index === 0;
      next.hidden = !auto && index === count - 1;
    };
    const show = i => { index = (i + count) % count; slides[index].scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' }); marks(); resize(); };
    const step = d => { let i = index + d; if (!auto) i = Math.max(0, Math.min(count - 1, i)); show(i); };

    if (count < 2) { prev.hidden = next.hidden = true; dots.hidden = true; }

    root.addEventListener('scroll', () => requestAnimationFrame(() => {
      const mid = root.scrollTop + root.clientHeight / 2;
      let best = 0, bd = Infinity;
      slides.forEach((s, k) => { const c = s.offsetTop + s.offsetHeight / 2, dd = Math.abs(c - mid); if (dd < bd) { bd = dd; best = k; } });
      index = best; marks();
    }), { passive: true });

    prev.addEventListener('click', () => { step(-1); kick(); });
    next.addEventListener('click', () => { step(1); kick(); });
    document.addEventListener('keydown', e => { if (e.key === 'ArrowUp') { step(-1); kick(); } if (e.key === 'ArrowDown') { step(1); kick(); } });

    let timer = null;
    const play = () => { if (auto && !timer) timer = setInterval(() => step(1), ms || 4500); };
    const stop = () => { clearInterval(timer); timer = null; };
    const kick = () => { if (auto) { stop(); play(); } };
    if (auto) { root.addEventListener('mouseenter', stop); root.addEventListener('mouseleave', play); root.addEventListener('focusin', stop); root.addEventListener('focusout', play); }

    marks(); play(); resize();
  }
})();
