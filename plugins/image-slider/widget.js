/* Image slider: runs inside Teeny's sandboxed widget frame.
   Swipe, fade, carousel or vertical, with arrow buttons, dots and keyboard
   arrows, plus optional autoplay that pauses on hover/focus and is skipped when
   reduced motion is requested. window.teeny.resize() keeps the frame the right height. */
(() => {
  const root = document.querySelector('.sl');
  const track = document.querySelector('.sl__track');
  const slides = [...document.querySelectorAll('.sl__slide')];
  const dots = document.querySelector('.sl__dots');
  if (!root || !track || slides.length === 0) return;

  const style = root.dataset.style || 'swipe';
  const fade = style === 'fade';
  const vertical = style === 'vertical';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const autoplay = root.dataset.autoplay === 'on' && slides.length > 1 && !reduce;
  const count = slides.length;
  let index = 0;

  // Arrow buttons are added here (the template contains no buttons).
  const mk = (cls, label, text) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'sl__nav ' + cls; b.setAttribute('aria-label', label); b.textContent = text; root.appendChild(b); return b; };
  const prev = mk('sl__nav--prev', 'Previous photo', vertical ? '⌃' : '‹');
  const next = mk('sl__nav--next', 'Next photo', vertical ? '⌄' : '›');
  const buttons = slides.map((_, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Photo ' + (i + 1)); b.addEventListener('click', () => { show(i); kick(); }); dots.appendChild(b); return b; });

  const marks = () => {
    buttons.forEach((b, i) => b.setAttribute('aria-current', String(i === index)));
    // When autoplay wraps around, the arrows always stay available.
    prev.hidden = !autoplay && index === 0;
    next.hidden = !autoplay && index === count - 1;
  };

  const show = i => {
    index = (i + count) % count;
    slides.forEach((s, k) => s.classList.toggle('is-active', k === index));
    if (fade) window.teeny.resize();
    else slides[index].scrollIntoView({ behavior: 'smooth', inline: vertical ? 'nearest' : 'center', block: vertical ? 'center' : 'nearest' });
    marks();
  };
  const step = dir => { let i = index + dir; if (!autoplay) i = Math.max(0, Math.min(count - 1, i)); show(i); };

  if (count < 2) { prev.hidden = next.hidden = true; dots.hidden = true; }

  // Keep the index in step when the user swipes the track directly: the slide
  // whose centre is nearest the viewport centre is the current one.
  const nearest = () => {
    const mid = vertical ? track.scrollTop + track.clientHeight / 2 : track.scrollLeft + track.clientWidth / 2;
    let best = 0, dist = Infinity;
    slides.forEach((s, k) => {
      const c = vertical ? s.offsetTop + s.offsetHeight / 2 : s.offsetLeft + s.offsetWidth / 2;
      const d = Math.abs(c - mid);
      if (d < dist) { dist = d; best = k; }
    });
    return best;
  };
  if (!fade) track.addEventListener('scroll', () => requestAnimationFrame(() => {
    index = nearest();
    slides.forEach((s, k) => s.classList.toggle('is-active', k === index));
    marks();
  }), { passive: true });

  prev.addEventListener('click', () => { step(-1); kick(); });
  next.addEventListener('click', () => { step(1); kick(); });
  document.addEventListener('keydown', e => {
    const back = vertical ? 'ArrowUp' : 'ArrowLeft';
    const fwd = vertical ? 'ArrowDown' : 'ArrowRight';
    if (e.key === back) { step(-1); kick(); }
    if (e.key === fwd) { step(1); kick(); }
  });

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
  slides[0].classList.add('is-active');
  marks();
  play();
  window.teeny.resize();
})();
