/* TeenySlider 1.1.0 (Apache-2.0) bundled for the Teeny image-slider plugin. Source: github.com/teenycms/teenyslider */
"use strict";(()=>{/*!
 * TeenySlider v1.1.0 | Zero-dependency sliders, carousels and galleries
 * https://teenycms.github.io/teenyslider/ | License: Apache-2.0
 */const g=matchMedia("(prefers-reduced-motion: reduce)").matches,m='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',b={},h=(a,t)=>{b[a]=t},c=(a,t,e)=>{const s=document.createElement(a);return t&&(s.className=t),e&&(s.innerHTML=e),s},v=(a,t,e)=>{const s=c("button",a,e);return s.type="button",t&&s.setAttribute("aria-label",t),s},f=(a,t)=>a==null?t:a===""||a==="true"?!0:a==="false"||a==="0"?0:isNaN(a)?a:+a;class w{constructor(t){const e=t.dataset,s=b[e.teenySlider]?e.teenySlider:"slide",i=this.p=b[s]||{},o=this.o={type:s,fx:i.fx,nav:i.nav||(f(e.dots,i.dots??1)?"dot":""),loop:f(e.loop,i.loop),arrows:f(e.arrows,i.arrows??1),autoplay:g?0:f(e.autoplay,i.autoplay),progress:f(e.progress,i.progress),counter:f(e.counter,0),perView:e.perView||i.perView};o.autoplay===!0&&(o.autoplay=5e3),this.root=t,this.index=0,this.slides=[...t.children].map(r=>{if(r.tagName!=="IMG")return r;const n=c("div");return Object.assign(n.dataset,r.dataset),r.replaceWith(n),n.append(r),n}),t.teenySlider=this,t.classList.add("ts","ts--"+s),["fx","hide","pile"].forEach(r=>i[r]&&t.classList.add("ts--"+r)),e.gap&&t.style.setProperty("--ts-gap",isNaN(e.gap)?e.gap:e.gap+"px"),e.ratio&&t.style.setProperty("--ts-ratio",e.ratio),i.bare||(t.setAttribute("role","region"),t.setAttribute("aria-roledescription",i.role||"carousel"),t.hasAttribute("aria-label")||t.setAttribute("aria-label",e.label||"Slideshow")),this.slides.forEach(r=>r.classList.add("ts__slide")),i.make?i.make(this):this.build()}build(){const{root:t,slides:e,o:s}=this,i=e.length,o=this.view=c("div","ts__view"),r=this.track=c("div","ts__track");o.append(r),e.forEach((n,l)=>{n.setAttribute("role","group"),n.setAttribute("aria-roledescription","slide"),n.setAttribute("aria-label",`${l+1} of ${i}`),r.append(n)}),t.append(o),i<2&&(s.arrows=s.nav=s.autoplay=0),s.arrows&&(this.prevBtn=v("ts__arrow ts__arrow--prev","Previous slide",m),this.nextBtn=v("ts__arrow ts__arrow--next","Next slide",m),this.prevBtn.onclick=()=>this.prev(),this.nextBtn.onclick=()=>this.next(),o.append(this.prevBtn,this.nextBtn)),s.counter&&o.append(this.countEl=c("div","ts__count")),s.nav&&t.append(this.navEl=c("div","ts__nav ts__nav--"+s.nav)),s.autoplay&&this.autoplay(),t.addEventListener("keydown",n=>this.key(n)),t.addEventListener("dragstart",n=>n.preventDefault()),this.rtl=getComputedStyle(t).direction==="rtl",s.fx?this.stacked():this.scroller(),this.p.init?.(this),new ResizeObserver(()=>this.layout()).observe(t),this.layout()}key(t){const e=t.key;t.defaultPrevented||t.target.matches("input,textarea,select")||!/^Arrow(Left|Right)$/.test(e)||(t.preventDefault(),e==="ArrowRight"!==this.rtl?this.next():this.prev())}scroller(){const{track:t}=this;let e;t.addEventListener("scroll",()=>{clearTimeout(e),e=setTimeout(()=>this.drag||this.set(this.nearest()),90)},{passive:!0}),t.addEventListener("load",()=>this.layout(),!0),this.dragger(t,(s,i)=>{let o=this.nearest();o===i&&Math.abs(s)>40&&(o+=s<0!==this.rtl?1:-1),this.go(o)},(s,i)=>{t.scrollLeft=i-s})}positions(){const{track:t,slides:e}=this,s=e[0],i=t.scrollWidth-t.clientWidth;return e.map(o=>Math.min(i,Math.max(0,this.rtl?s.offsetLeft+s.offsetWidth-o.offsetLeft-o.offsetWidth:o.offsetLeft-s.offsetLeft)))}nearest(){const t=Math.abs(this.track.scrollLeft);let e=0;return this.pos.forEach((s,i)=>{Math.abs(s-t)<Math.abs(this.pos[e]-t)&&(e=i)}),e}stacked(){const{root:t}=this;this.dragger(this.view,e=>{t.style.removeProperty("--ts-drag"),Math.abs(e)>40&&(e<0!==this.rtl?this.next():this.prev())},e=>t.style.setProperty("--ts-drag",e)),this.p.side&&this.track.addEventListener("click",e=>this.pick(e))}pick(t){const e=this.slides.indexOf(t.target.closest(".ts__slide"));e>-1&&e!==this.index&&(t.preventDefault(),this.go(e))}dragger(t,e,s){t.addEventListener("pointerdown",i=>{if(i.button||i.target.closest("button")||!this.o.fx&&i.pointerType!=="mouse")return;const o=i.clientX,r=this.track.scrollLeft,n=this.index;this.drag=1,this.moved=0;const l=p=>{const u=p.clientX-o;!this.moved&&Math.abs(u)>5&&(this.moved=1,this.root.classList.add("is-dragging")),this.moved&&s(u,r)},d=p=>{removeEventListener("pointermove",l),removeEventListener("pointerup",d),removeEventListener("pointercancel",d),this.root.classList.remove("is-dragging"),this.drag=0,setTimeout(()=>this.moved=0),e(p.type==="pointerup"?p.clientX-o:0,n)};addEventListener("pointermove",l),addEventListener("pointerup",d),addEventListener("pointercancel",d)}),t.addEventListener("click",i=>{this.moved&&(i.preventDefault(),i.stopPropagation())},!0)}layout(){const{o:t,root:e}=this;if(t.perView){let s=1;t.perView.split(/\s+/).forEach(i=>{const[o,r]=i.split(":");r==null?s=+o:e.clientWidth>=+o&&(s=+r)}),e.style.setProperty("--ts-pv",s)}t.fx?this.last=this.slides.length-1:(this.pos=this.positions(),this.last=this.pos.indexOf(this.pos[this.pos.length-1])),this.set(Math.min(this.index,this.last))}go(t,e){const{o:s,last:i}=this;t=s.loop?(t+i+1)%(i+1):Math.max(0,Math.min(i,t)),s.fx||this.track.scrollTo({left:this.pos[t]*(this.rtl?-1:1),behavior:e||g?"auto":"smooth"}),this.set(t)}next(){this.go(this.index+1)}prev(){this.go(this.index-1)}set(t){const{o:e,p:s,slides:i,last:o,root:r}=this,n=this.index,l=i.length;if(s.pile&&t!==n&&t===(n+1)%l){const d=i[n];d.classList.add("is-thrown"),d.addEventListener("animationend",()=>d.classList.remove("is-thrown"),{once:!0})}if(this.index=t,i.forEach((d,p)=>{if(d.classList.toggle("is-active",p===t),!e.fx)return;let u=p-t;s.pile?u=(u+l)%l:e.loop&&Math.abs(u)>l/2&&(u-=Math.sign(u)*l),d.style.setProperty("--o",u),d.style.setProperty("--a",Math.abs(u)),d.style.zIndex=l-Math.abs(u),s.side?d.setAttribute("aria-hidden",p!==t):d.inert=p!==t}),e.nav){const d=this.navEl;d.children.length!==o+1&&this.makeNav(),[...d.children].forEach((p,u)=>p.setAttribute("aria-current",u===t)),e.nav!=="dot"&&this.reveal(d.children[t])}this.prevBtn&&(this.prevBtn.disabled=!e.loop&&t===0,this.nextBtn.disabled=!e.loop&&t===o),this.countEl&&(this.countEl.textContent=`${t+1} / ${o+1}`),s.set?.(this,t,n),t!==n&&(e.autoplay&&this.restart(),r.dispatchEvent(new CustomEvent("teenyslider:change",{detail:{index:t,slide:i[t]}})))}makeNav(){const{navEl:t,slides:e,o:s}=this;t.textContent="";for(let i=0;i<=this.last;i++){const o=e[i],r=o.querySelector("img"),n=v("ts__"+s.nav,`Go to slide ${i+1}`);if(s.nav==="thumb"&&r){const l=c("img");l.src=o.dataset.thumb||r.currentSrc||r.src,l.alt="",l.loading="lazy",n.append(l)}this.p.dress?.(n,o,i),n.onclick=()=>this.go(i),t.append(n)}}reveal(t){const e=this.navEl;t&&(e.scrollWidth>e.clientWidth||e.scrollHeight>e.clientHeight)&&e.scrollTo({left:t.offsetLeft-(e.clientWidth-t.offsetWidth)/2,top:t.offsetTop-(e.clientHeight-t.offsetHeight)/2,behavior:g?"auto":"smooth"})}autoplay(){const{root:t,o:e,view:s}=this;t.style.setProperty("--ts-time",e.autoplay+"ms");const i=this.bar=c("div","ts__bar","<i></i>");e.progress||i.classList.add("ts__bar--hidden"),i.firstChild.addEventListener("animationend",()=>this.go(this.index<this.last?this.index+1:0));const o=v("ts__pause","Pause autoplay");o.onclick=()=>{const r=t.classList.toggle("is-stopped");o.setAttribute("aria-label",(r?"Play":"Pause")+" autoplay"),s.setAttribute("aria-live",r?"polite":"off")},s.setAttribute("aria-live","off"),s.append(i,o),new IntersectionObserver(([r])=>t.classList.toggle("is-away",!r.isIntersecting)).observe(t)}restart(){const t=this.bar.firstChild;t.style.animation="none",t.offsetWidth,t.style.animation=""}}h("slide",{});h("fade",{fx:1,hide:1});h("carousel",{perView:"1 560:2 900:3"});h("filmstrip",{dots:0});h("thumbs",{nav:"thumb"});h("thumbs-vertical",{nav:"thumb"});h("autoplay",{autoplay:5e3,loop:1,progress:1});h("zoom",{fx:1,hide:1,autoplay:6e3,loop:1});h("coverflow",{fx:1,side:1});h("stack",{fx:1,pile:1,loop:1});h("ticker",{make(a){const{root:t,slides:e}=a,s=c("div","ts__view"),i=c("div","ts__track");i.append(...e,...e.map(r=>{const n=r.cloneNode(!0);return n.setAttribute("aria-hidden","true"),n.inert=!0,n})),s.append(i),t.append(s);const o=+t.dataset.speed||60;new ResizeObserver(()=>t.style.setProperty("--ts-time",i.scrollWidth/2/o+"s")).observe(i)}});h("gallery",{role:"gallery",make(a){const{root:t,slides:e}=a;let s,i;const o=r=>{if(!s){s=c("dialog","ts-dialog"),s.setAttribute("aria-label",t.getAttribute("aria-label"));const n=v("ts-dialog__close","Close",'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>');n.onclick=()=>s.close(),s.onclick=l=>{l.target===s&&s.close()},i=c("div"),i.dataset.teenySlider="slide",i.dataset.counter="",i.dataset.label=t.getAttribute("aria-label"),i.append(...e.map(l=>{const d=l.cloneNode(!0);return["tabindex","role","aria-label","class"].forEach(p=>d.removeAttribute(p)),d})),s.append(n,i),s.addEventListener("keydown",l=>i.teenySlider.key(l)),document.body.append(s),new w(i)}s.showModal(),i.teenySlider.layout(),i.teenySlider.go(r,1)};e.forEach((r,n)=>{r.tabIndex=0,r.setAttribute("role","button"),r.setAttribute("aria-label","Open photo "+(n+1)),r.onclick=()=>o(n),r.onkeydown=l=>{(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),o(n))}})}});h("flap",{fx:1,hide:1,loop:1,init(a){a.titles=a.slides.map(t=>(t.dataset.title||t.querySelector("figcaption,h1,h2,h3,h4")?.textContent||t.querySelector("img")?.alt||"").trim().toUpperCase().slice(0,24)),a.board=c("div","ts__board"),a.board.setAttribute("aria-hidden","true"),a.board.append(...Array.from({length:Math.max(...a.titles.map(t=>t.length))},()=>c("span"))),a.view.append(a.board)},set(a,t){if(a.shown===t)return;a.shown=t;const e=[...a.board.children],s=a.titles[t].padEnd(e.length),i="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";let o=0;clearInterval(a.ft);const r=()=>{o++,e.forEach((n,l)=>{const d=s[l];(n.textContent||" ")===d&&(d===" "||o>4+l)||(n.textContent=o>4+l||g?d:i[Math.random()*36|0],n.className=n.className==="a"?"b":"a")}),(o>4+e.length||g)&&clearInterval(a.ft)};a.ft=setInterval(r,55),r()}});h("stories",{fx:1,hide:1,nav:"seg",autoplay:5e3,loop:1,arrows:0,dress:a=>a.append(c("i")),init(a){a.view.addEventListener("click",t=>{if(t.target.closest("button,a"))return;const e=a.view.getBoundingClientRect();t.clientX-e.left<e.width/3!==a.rtl?a.prev():a.next()})}});h("cube",{fx:1,loop:1});h("accordion",{fx:1,side:1,arrows:0,init:a=>a.track.addEventListener("pointerover",t=>t.pointerType==="mouse"&&a.pick(t))});h("polaroid",{fx:1,pile:1,loop:1});h("feature",{fx:1,hide:1,nav:"tab",autoplay:6e3,loop:1,arrows:0,dress(a,t){const e=c("strong"),s=c("span");e.textContent=t.dataset.title||t.querySelector("h1,h2,h3,h4")?.textContent||"",s.textContent=t.dataset.text||"",e.textContent&&a.removeAttribute("aria-label"),a.append(e,s,c("i"))}});h("device",{init:a=>a.view.dataset.url=a.root.dataset.url||""});const y=(a=document)=>{const t=[...a.querySelectorAll("[data-teeny-slider]")];a.matches?.("[data-teeny-slider]")&&t.unshift(a),t.forEach(e=>e.teenySlider||new w(e))};window.teenyslider={init:y,get:a=>a.teenySlider};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>y()):y();})();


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
