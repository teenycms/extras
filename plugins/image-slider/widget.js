/* Image slider: runs inside Teeny's sandboxed widget frame.
   Swipe or fade, arrow buttons, dots and keyboard arrows, with optional autoplay
   that pauses on hover/focus and is skipped when reduced motion is requested.
   window.teeny.resize() keeps the frame the right height. */
(() => {
  const root = document.querySelector('.sl');
  const track = document.querySelector('.sl__track');
  const slides = [...document.querySelectorAll('.sl__slide')];
  const dots = document.querySelector('.sl__dots');
  if (!root || !track || slides.length === 0) return;

  const fade = (root.dataset.style || 'swipe') === 'fade';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const autoplay = root.dataset.autoplay === 'on' && slides.length > 1 && !reduce;
  const count = slides.length;
  let index = 0;

  // Arrow buttons are added here (the template contains no buttons).
  const mk = (cls, label, text) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'sl__nav ' + cls; b.setAttribute('aria-label', label); b.textContent = text; root.appendChild(b); return b; };
  const prev = mk('sl__nav--prev', 'Previous photo', '‹');
  const next = mk('sl__nav--next', 'Next photo', '›');
  const buttons = slides.map((_, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Photo ' + (i + 1)); b.addEventListener('click', () => { show(i); kick(); }); dots.appendChild(b); return b; });

  const marks = () => {
    buttons.forEach((b, i) => b.setAttribute('aria-current', String(i === index)));
    // When autoplay wraps around, the arrows always stay available.
    prev.hidden = !autoplay && index === 0;
    next.hidden = !autoplay && index === count - 1;
  };

  const show = i => {
    index = (i + count) % count;
    if (fade) { slides.forEach((s, k) => s.classList.toggle('is-active', k === index)); window.teeny.resize(); }
    else { track.scrollTo({ left: slides[index].offsetLeft, behavior: 'smooth' }); }
    marks();
  };
  const step = dir => { let i = index + dir; if (!autoplay) i = Math.max(0, Math.min(count - 1, i)); show(i); };

  if (count < 2) { prev.hidden = next.hidden = true; dots.hidden = true; }

  // Keep the index in step when the user swipes the track directly.
  if (!fade) track.addEventListener('scroll', () => requestAnimationFrame(() => {
    index = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    marks();
  }), { passive: true });

  prev.addEventListener('click', () => { step(-1); kick(); });
  next.addEventListener('click', () => { step(1); kick(); });
  document.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { step(-1); kick(); } if (e.key === 'ArrowRight') { step(1); kick(); } });

  // Autoplay (paused on hover/focus; the clock restarts after a manual move).
  let timer = null;
  const play = () => { if (autoplay && !timer) timer = setInterval(() => step(1), 4500); };
  const stop = () => { clearInterval(timer); timer = null; };
  const kick = () => { if (autoplay) { stop(); play(); } };
  if (autoplay) {
    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', play);
    root.addEventListener('focusin', stop);
    root.addEventListener('focusout', play);
  }

  document.querySelectorAll('img').forEach(img => img.addEventListener('load', () => window.teeny.resize()));
  if (fade) slides[0].classList.add('is-active');
  marks();
  play();
  window.teeny.resize();
})();
