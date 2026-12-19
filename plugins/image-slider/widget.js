/* TeenySlider 1.0.0 (Apache-2.0) bundled for the Teeny image-slider plugin. Source: github.com/teenycms/teenyslider */
/*!
 * TeenySlider v1.0.0 | Zero-dependency sliders, carousels and galleries
 * 20 styles from one data-teeny-slider attribute. https://teenycms.github.io/teenyslider/
 * License: Apache-2.0
 */(()=>{"use strict";const f=matchMedia("(prefers-reduced-motion: reduce)").matches,v='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',b={slide:{},fade:{fx:1},carousel:{perView:"1 560:2 900:3"},filmstrip:{dots:0},thumbs:{nav:"thumb"},"thumbs-vertical":{nav:"thumb"},autoplay:{autoplay:5e3,loop:1,progress:1},zoom:{fx:1,autoplay:6e3,loop:1},product:{},feature:{fx:1,nav:"tab",autoplay:6e3,loop:1,arrows:0},coverflow:{fx:1},stack:{fx:1,loop:1},compare:{},ticker:{},gallery:{},flap:{fx:1,loop:1},stories:{fx:1,nav:"seg",autoplay:5e3,loop:1,arrows:0},cube:{fx:1,loop:1},accordion:{fx:1,arrows:0},polaroid:{fx:1,loop:1}},m=/^(stack|polaroid)$/,x=/^(coverflow|accordion)$/,d=(h,t,e)=>{const s=document.createElement(h);return t&&(s.className=t),e&&(s.innerHTML=e),s},u=(h,t,e)=>{const s=d("button",h,e);return s.type="button",t&&s.setAttribute("aria-label",t),s},p=(h,t)=>h==null?t:h===""||h==="true"?!0:h==="false"||h==="0"?0:isNaN(h)?h:+h;class g{constructor(t){const e=t.dataset,s=b[e.teenySlider]?e.teenySlider:"slide",i=b[s],a=this.o={type:s,fx:i.fx,nav:i.nav||(p(e.dots,i.dots??1)?"dot":""),loop:p(e.loop,i.loop),arrows:p(e.arrows,i.arrows??1),autoplay:f?0:p(e.autoplay,i.autoplay),progress:p(e.progress,i.progress),counter:p(e.counter,0),perView:e.perView||i.perView};a.autoplay===!0&&(a.autoplay=5e3),this.root=t,this.index=0,this.slides=[...t.children].map(o=>{if(o.tagName!=="IMG")return o;const n=d("div");return Object.assign(n.dataset,o.dataset),o.replaceWith(n),n.append(o),n}),t.teenySlider=this,t.classList.add("ts","ts--"+s),i.fx&&t.classList.add("ts--fx"),e.gap&&t.style.setProperty("--ts-gap",isNaN(e.gap)?e.gap:e.gap+"px"),e.ratio&&t.style.setProperty("--ts-ratio",e.ratio),t.setAttribute("role","region"),t.setAttribute("aria-roledescription",s==="gallery"?"gallery":"carousel"),t.hasAttribute("aria-label")||t.setAttribute("aria-label",e.label||"Slideshow"),this.slides.forEach(o=>o.classList.add("ts__slide")),/^(compare|ticker|gallery)$/.test(s)?this[s]():this.build()}build(){const{root:t,slides:e,o:s}=this,i=e.length,a=this.view=d("div","ts__view"),o=this.track=d("div","ts__track");a.append(o),e.forEach((n,r)=>{n.setAttribute("role","group"),n.setAttribute("aria-roledescription","slide"),n.setAttribute("aria-label",`${r+1} of ${i}`),o.append(n)}),t.append(a),i<2&&(s.arrows=s.nav=s.autoplay=0),s.arrows&&(this.prevBtn=u("ts__arrow ts__arrow--prev","Previous slide",v),this.nextBtn=u("ts__arrow ts__arrow--next","Next slide",v),this.prevBtn.onclick=()=>this.prev(),this.nextBtn.onclick=()=>this.next(),a.append(this.prevBtn,this.nextBtn)),s.counter&&a.append(this.countEl=d("div","ts__count")),s.type==="flap"&&(this.titles=e.map(n=>(n.dataset.title||n.querySelector("figcaption,h1,h2,h3,h4")?.textContent||n.querySelector("img")?.alt||"").trim().toUpperCase().slice(0,24)),this.board=d("div","ts__board"),this.board.setAttribute("aria-hidden","true"),this.board.append(...Array.from({length:Math.max(...this.titles.map(n=>n.length))},()=>d("span"))),a.append(this.board)),s.nav&&t.append(this.navEl=d("div","ts__nav ts__nav--"+s.nav)),s.autoplay&&this.autoplay(),t.addEventListener("keydown",n=>this.key(n)),t.addEventListener("dragstart",n=>n.preventDefault()),this.rtl=getComputedStyle(t).direction==="rtl",s.fx?this.stacked():this.scroller(),new ResizeObserver(()=>this.layout()).observe(t),this.layout()}key(t){const e=t.key;t.defaultPrevented||t.target.matches("input,textarea,select")||!/^Arrow(Left|Right)$/.test(e)||(t.preventDefault(),e==="ArrowRight"!==this.rtl?this.next():this.prev())}scroller(){const{track:t}=this;let e;t.addEventListener("scroll",()=>{clearTimeout(e),e=setTimeout(()=>this.drag||this.set(this.nearest()),90)},{passive:!0}),t.addEventListener("load",()=>this.layout(),!0),this.dragger(t,(s,i)=>{let a=this.nearest();a===i&&Math.abs(s)>40&&(a+=s<0!==this.rtl?1:-1),this.go(a)},(s,i)=>{t.scrollLeft=i-s})}positions(){const{track:t,slides:e}=this,s=e[0],i=t.scrollWidth-t.clientWidth;return e.map(a=>Math.min(i,Math.max(0,this.rtl?s.offsetLeft+s.offsetWidth-a.offsetLeft-a.offsetWidth:a.offsetLeft-s.offsetLeft)))}nearest(){const t=Math.abs(this.track.scrollLeft);let e=0;return this.pos.forEach((s,i)=>{Math.abs(s-t)<Math.abs(this.pos[e]-t)&&(e=i)}),e}stacked(){const{root:t,o:e,view:s}=this;this.dragger(this.view,a=>{t.style.removeProperty("--ts-drag"),Math.abs(a)>40&&(a<0!==this.rtl?this.next():this.prev())},a=>t.style.setProperty("--ts-drag",a));const i=a=>{const o=this.slides.indexOf(a.target.closest(".ts__slide"));o>-1&&o!==this.index&&(a.preventDefault(),this.go(o))};x.test(e.type)&&this.track.addEventListener("click",i),e.type==="accordion"&&this.track.addEventListener("pointerover",a=>a.pointerType==="mouse"&&i(a)),e.type==="stories"&&s.addEventListener("click",a=>{if(a.target.closest("button,a"))return;const o=s.getBoundingClientRect();a.clientX-o.left<o.width/3!==this.rtl?this.prev():this.next()})}dragger(t,e,s){t.addEventListener("pointerdown",i=>{if(i.button||i.target.closest("button")||!this.o.fx&&i.pointerType!=="mouse")return;const a=i.clientX,o=this.track.scrollLeft,n=this.index;this.drag=1,this.moved=0;const r=c=>{const w=c.clientX-a;!this.moved&&Math.abs(w)>5&&(this.moved=1,this.root.classList.add("is-dragging")),this.moved&&s(w,o)},l=c=>{removeEventListener("pointermove",r),removeEventListener("pointerup",l),removeEventListener("pointercancel",l),this.root.classList.remove("is-dragging"),this.drag=0,setTimeout(()=>this.moved=0),e(c.type==="pointerup"?c.clientX-a:0,n)};addEventListener("pointermove",r),addEventListener("pointerup",l),addEventListener("pointercancel",l)}),t.addEventListener("click",i=>{this.moved&&(i.preventDefault(),i.stopPropagation())},!0)}layout(){const{o:t,root:e}=this;if(t.perView){let s=1;t.perView.split(/\s+/).forEach(i=>{const[a,o]=i.split(":");o==null?s=+a:e.clientWidth>=+a&&(s=+o)}),e.style.setProperty("--ts-pv",s)}t.fx?this.last=this.slides.length-1:(this.pos=this.positions(),this.last=this.pos.indexOf(this.pos[this.pos.length-1])),this.set(Math.min(this.index,this.last))}go(t,e){const{o:s,last:i}=this;t=s.loop?(t+i+1)%(i+1):Math.max(0,Math.min(i,t)),s.fx||this.track.scrollTo({left:this.pos[t]*(this.rtl?-1:1),behavior:e||f?"auto":"smooth"}),this.set(t)}next(){this.go(this.index+1)}prev(){this.go(this.index-1)}set(t){const{o:e,slides:s,last:i,root:a}=this,o=t!==this.index,n=s.length;if(m.test(e.type)&&o&&t===(this.index+1)%n){const r=s[this.index];r.classList.add("is-thrown"),r.addEventListener("animationend",()=>r.classList.remove("is-thrown"),{once:!0})}if(this.index=t,s.forEach((r,l)=>{if(r.classList.toggle("is-active",l===t),!e.fx)return;let c=l-t;m.test(e.type)?c=(c+n)%n:e.loop&&Math.abs(c)>n/2&&(c-=Math.sign(c)*n),r.style.setProperty("--o",c),r.style.setProperty("--a",Math.abs(c)),r.style.zIndex=n-Math.abs(c),x.test(e.type)?r.setAttribute("aria-hidden",l!==t):r.inert=l!==t}),e.nav){const r=this.navEl;r.children.length!==i+1&&this.makeNav(),[...r.children].forEach((l,c)=>l.setAttribute("aria-current",c===t)),e.nav!=="dot"&&this.reveal(r.children[t])}this.prevBtn&&(this.prevBtn.disabled=!e.loop&&t===0,this.nextBtn.disabled=!e.loop&&t===i),this.countEl&&(this.countEl.textContent=`${t+1} / ${i+1}`),this.board&&this.shown!==t&&this.flap(this.titles[this.shown=t]),o&&(e.autoplay&&this.restart(),a.dispatchEvent(new CustomEvent("teenyslider:change",{detail:{index:t,slide:s[t]}})))}makeNav(){const{navEl:t,slides:e,o:s}=this;t.textContent="";for(let i=0;i<=this.last;i++){const a=e[i],o=a.querySelector("img"),n=a.dataset.title||a.querySelector("h1,h2,h3,h4")?.textContent||"",r=u("ts__"+s.nav,s.nav==="tab"&&n?"":`Go to slide ${i+1}`);if(s.nav==="thumb"&&o){const l=d("img");l.src=a.dataset.thumb||o.currentSrc||o.src,l.alt="",l.loading="lazy",r.append(l)}if(s.nav==="seg"&&r.append(d("i")),s.nav==="tab"){const l=d("strong"),c=d("span");l.textContent=n,c.textContent=a.dataset.text||"",r.append(l,c,d("i"))}r.onclick=()=>this.go(i),t.append(r)}}flap(t){const e=[...this.board.children],s=t.padEnd(e.length),i="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";let a=0;clearInterval(this.ft);const o=()=>{a++,e.forEach((n,r)=>{const l=s[r];(n.textContent||" ")===l&&(l===" "||a>4+r)||(n.textContent=a>4+r||f?l:i[Math.random()*36|0],n.className=n.className==="a"?"b":"a")}),(a>4+e.length||f)&&clearInterval(this.ft)};this.ft=setInterval(o,55),o()}reveal(t){const e=this.navEl;t&&(e.scrollWidth>e.clientWidth||e.scrollHeight>e.clientHeight)&&e.scrollTo({left:t.offsetLeft-(e.clientWidth-t.offsetWidth)/2,top:t.offsetTop-(e.clientHeight-t.offsetHeight)/2,behavior:f?"auto":"smooth"})}autoplay(){const{root:t,o:e,view:s}=this;t.style.setProperty("--ts-time",e.autoplay+"ms");const i=this.bar=d("div","ts__bar","<i></i>");e.progress||i.classList.add("ts__bar--hidden"),i.firstChild.addEventListener("animationend",()=>this.go(this.index<this.last?this.index+1:0));const a=u("ts__pause","Pause autoplay");a.onclick=()=>{const o=t.classList.toggle("is-stopped");a.setAttribute("aria-label",(o?"Play":"Pause")+" autoplay"),s.setAttribute("aria-live",o?"polite":"off")},s.setAttribute("aria-live","off"),s.append(i,a),new IntersectionObserver(([o])=>t.classList.toggle("is-away",!o.isIntersecting)).observe(t)}restart(){const t=this.bar.firstChild;t.style.animation="none",t.offsetWidth,t.style.animation=""}compare(){const{root:t,slides:e}=this,s=d("div","ts__view");e.slice(0,2).forEach((a,o)=>{const n=d("span","ts__label ts__label--"+o);n.textContent=a.dataset.label||(o?"After":"Before"),s.append(a,n)});const i=d("input","ts__range");Object.assign(i,{type:"range",min:0,max:100,value:50}),i.setAttribute("aria-label",t.getAttribute("aria-label")),i.oninput=()=>t.style.setProperty("--ts-pos",i.value+"%"),s.append(i,d("span","ts__handle",v+v)),t.append(s)}ticker(){const{root:t,slides:e}=this,s=d("div","ts__view"),i=d("div","ts__track");i.append(...e,...e.map(o=>{const n=o.cloneNode(!0);return n.setAttribute("aria-hidden","true"),n.inert=!0,n})),s.append(i),t.append(s);const a=+t.dataset.speed||60;new ResizeObserver(()=>t.style.setProperty("--ts-time",i.scrollWidth/2/a+"s")).observe(i)}gallery(){const{root:t,slides:e}=this;let s,i;const a=o=>{if(!s){s=d("dialog","ts-dialog"),s.setAttribute("aria-label",t.getAttribute("aria-label"));const n=u("ts-dialog__close","Close",'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>');n.onclick=()=>s.close(),s.onclick=r=>{r.target===s&&s.close()},i=d("div"),i.dataset.teenySlider="slide",i.dataset.counter="",i.dataset.label=t.getAttribute("aria-label"),i.append(...e.map(r=>{const l=r.cloneNode(!0);return["tabindex","role","aria-label","class"].forEach(c=>l.removeAttribute(c)),l})),s.append(n,i),s.addEventListener("keydown",r=>i.teenySlider.key(r)),document.body.append(s),new g(i)}s.showModal(),i.teenySlider.layout(),i.teenySlider.go(o,1)};e.forEach((o,n)=>{o.tabIndex=0,o.setAttribute("role","button"),o.setAttribute("aria-label","Open photo "+(n+1)),o.onclick=()=>a(n),o.onkeydown=r=>{(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),a(n))}})}}const y=(h=document)=>{const t=[...h.querySelectorAll("[data-teeny-slider]")];h.matches?.("[data-teeny-slider]")&&t.unshift(h),t.forEach(e=>e.teenySlider||new g(e))};window.teenyslider={init:y,get:h=>h.teenySlider},document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>y()):y()})();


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
