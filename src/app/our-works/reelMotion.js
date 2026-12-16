const clamp = (value) => Math.max(0, Math.min(1, value));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (a, b, value) => {
  const t = clamp((value - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10);

// A stable seed keeps the composition consistent across mounts and screen sizes.
function random(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export function createWorksMotion({ hero, stage, grid, works, controls, reorder, openPreview }) {
  const abort = new AbortController();
  const listen = (target, type, handler, options = {}) => target.addEventListener(type, handler, { ...options, signal: abort.signal });
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  let reduced = preference.matches;
  let width = 0, height = 0, phone = false, tablet = false, portrait = false;
  let progress = 0, speed = 0, intro = reduced ? 1 : 0, last = performance.now();
  let hovered = null, inHero = false, visible = true, frozen = false;
  let drag = null, velocity = 0, dragMoved = false, frameId = 0, scrollFrame = 0;
  let carry = null, armed = window.scrollY <= 2;
  let fitKey = "", fitValue = 0;
  const count = () => phone ? 16 : portrait ? 20 : tablet ? 24 : 40;
  const cards = Array.from({ length: 40 }, (_, i) => {
    const index = i % works.length;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "absolute top-0 left-0 overflow-hidden rounded-[4px] bg-black/10 p-0 shadow-[0_18px_40px_rgba(0,0,0,0.18)] outline-offset-2 hover:outline-2 focus-visible:outline-2 outline-[#0c7379] [backface-visibility:hidden]";
    button.setAttribute("aria-label", `Preview ${works[index].alt}`);
    // The static gallery provides keyboard access without chasing moving targets.
    button.tabIndex = -1;
    const img = new Image();
    img.src = works[index].src;
    img.alt = "";
    img.decoding = "async";
    img.draggable = false;
    img.className = "pointer-events-none block h-full w-full select-none object-cover";
    button.appendChild(img);
    stage.appendChild(button);
    const rand = (offset, min, max) => lerp(min, max, random(i * 11 + offset));
    const card = { el: button, index, i, off: i / 40,
      dx: rand(1, -.17, .17), dy: rand(2, -.24, .30), dz: rand(3, -380, 200),
      rz: rand(4, -16, 16), ry: rand(5, -34, 34), rx: rand(6, -12, 12),
      spin: rand(7, -.6, .6), ar: rand(8, 1.15, 1.4), hover: 0 };
    listen(button, "pointerenter", () => { hovered = card; requestFrame(); });
    listen(button, "pointerleave", () => { if (hovered === card) hovered = null; requestFrame(); });
    listen(button, "click", () => { if (!dragMoved) openPreview(index, button); });
    return card;
  });

  function size() {
    width = stage.clientWidth;
    height = stage.clientHeight;
    phone = innerWidth <= 760;
    tablet = !phone && innerWidth < 1100;
    portrait = tablet && innerHeight > innerWidth;
    fitKey = "";
  }

  function fitShift(cy, big, total) {
    const key = `${width}:${height}:${total}`;
    if (fitKey === key) return fitValue;
    const lowest = (delta) => Math.max(...cards.slice(0, total).map((card) => {
      const y = (cy + card.dy * .42) * height + delta;
      return height / 2 + (y + big * card.ar * .52 - height / 2) * 1300 / (1300 - card.dz);
    }));
    let lo = -height, hi = height;
    for (let i = 0; i < 40; i++) {
      const mid = (lo + hi) / 2;
      if (lowest(mid) > height - 2) hi = mid; else lo = mid;
    }
    fitKey = key;
    fitValue = lo;
    return lo;
  }

  function requestFrame() {
    if (!frameId && !document.hidden) frameId = requestAnimationFrame(frame);
  }

  function frame(now) {
    frameId = 0;
    const dt = Math.min(.05, (now - last) / 1000);
    last = now;
    if (frozen || controls.previewOpen || !width || !height) return;
    let target = hovered ? .04 : inHero ? .45 : 1;
    if (drag || Math.abs(velocity) > .02) target = 0;
    speed += (target - speed) * Math.min(1, dt * 3);
    if (!drag) {
      progress += velocity * dt;
      velocity *= Math.exp(-dt * 3.2);
      if (Math.abs(velocity) < .0005) velocity = 0;
    }
    if (!reduced && !controls.paused) progress += dt * .018 * speed;
    intro = reduced ? 1 : Math.min(1, intro + dt * .45);
    const introEase = 1 - Math.pow(1 - intro, 3);
    const stacked = phone || portrait;
    const cx = stacked ? .5 : tablet ? .62 : .6;
    const cy = phone ? .55 : portrait ? .5 : tablet ? .4 : .45;
    const big = phone ? Math.min(width * .36, 150) : portrait ? Math.min(width * .24, height * .36) : tablet ? Math.min(width * .13, height * .24) : Math.min(width * .085, height * .2);
    const total = count();
    const shift = phone ? fitShift(cy, big, total) : 0;

    cards.forEach((card) => {
      if (card.i >= total) { card.el.style.display = "none"; return; }
      card.el.style.display = "";
      const t = (((card.i / total + progress) % 1) + 1) % 1;
      const tt = t - (1 - introEase) * 1.05;
      const ribbonX = (phone ? lerp(-.22, 1.22, tt) : portrait ? lerp(-.16, 1.16, tt) : lerp(-.1, 1.1, tt)) * width;
      const ribbonY = height * (phone ? .36 : portrait ? .34 : tablet ? .19 : .26) + height * (stacked ? .1 : tablet ? .08 : .13) * Math.sin(tt * Math.PI * 1.15 - .25);
      const boost = 1 - Math.min(1, Math.abs(tt - .55) * 1.9);
      const small = phone ? width * .18 * (.85 + .3 * boost) : portrait ? width * .1 * (.85 + .3 * boost) : tablet ? width * .055 * (.8 + .5 * boost) : Math.max(22, width * .028) * (.75 + .55 * boost);
      const burst = stacked ? smoothstep(.22, .36, tt) * (1 - smoothstep(.74, .88, tt)) : smoothstep(.36, .47, tt) * (1 - smoothstep(.67, .78, tt));
      const burstX = (cx + (tt - .55) * (phone ? .45 : portrait ? .5 : tablet ? .6 : .7) + card.dx * (phone ? .9 : tablet ? .85 : 1)) * width;
      const burstY = (cy + card.dy * (phone ? .42 : portrait ? .48 : tablet ? .62 : 1)) * height + shift;
      const x = lerp(ribbonX, burstX, burst), y = lerp(ribbonY, burstY, burst);
      const w = lerp(small, big, burst), h = w * lerp(1.2, card.ar, burst);
      card.hover += ((hovered === card ? 1 : 0) - card.hover) * Math.min(1, dt * 10);
      const z = lerp(-120 * (1 - boost), card.dz, burst) + card.hover * 160;
      const wobble = reduced || controls.paused ? 0 : Math.sin(now / 1000 * card.spin + card.off * 20);
      const ry = lerp((tt - .5) * -70, card.ry + wobble * 10, burst) * (1 - card.hover);
      const rx = lerp(0, card.rx, burst) * (1 - card.hover);
      const rz = lerp(0, card.rz + wobble * 4, burst) * (1 - card.hover);
      const opacity = smoothstep(-.06, .06, tt) * (1 - smoothstep(.94, 1.06, tt));
      Object.assign(card.el.style, {
        width: `${w}px`, height: `${h}px`,
        transform: `translate3d(${x - w / 2}px,${y - h / 2}px,${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`,
        opacity, zIndex: Math.round(z + 1000), pointerEvents: burst > .5 ? "auto" : "none",
      });
      card.pose = [x - w / 2, y - h / 2, z, rx, ry, rz, w, h, opacity];
      card.burst = burst;
      card.middle = Math.abs(tt - .55);
    });
    if (visible && !document.hidden && ((!reduced && !controls.paused) || drag || Math.abs(velocity) > .0005 || intro < 1)) requestFrame();
  }

  function release() {
    if (carry) {
      carry.items.forEach(({ card, tile }) => { card.el.style.visibility = ""; tile.style.visibility = ""; });
      carry.layer.remove();
      carry = null;
    }
    frozen = false;
    armed = true;
    last = performance.now();
    requestFrame();
  }

  function capture() {
    const seen = new Set();
    const active = cards.filter((card) => card.i < count() && card.pose && card.pose[8] > .2)
      .sort((a, b) => (b.burst - a.burst) || (a.middle - b.middle))
      .filter((card) => { if (seen.has(card.index)) return false; seen.add(card.index); return true; }).slice(0, 12);
    if (active.length < 4) return;
    armed = false;
    active.sort((a, b) => (a.pose[0] + a.pose[6] / 2) - (b.pose[0] + b.pose[6] / 2));
    const selected = active.map((card) => card.index);
    reorder([...selected, ...works.map((_, i) => i).filter((i) => !selected.includes(i))]);
    frozen = true;
    const rect = stage.getBoundingClientRect();
    const computed = getComputedStyle(stage);
    const layer = document.createElement("div");
    layer.setAttribute("aria-hidden", "true");
    layer.dataset.worksCarry = "";
    Object.assign(layer.style, { position: "fixed", pointerEvents: "none", zIndex: "60", left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px`, perspective: computed.perspective, perspectiveOrigin: computed.perspectiveOrigin });
    document.body.appendChild(layer);
    const items = active.map((card) => {
      const tile = grid.querySelector(`[data-work-id="${card.index}"]`);
      const el = document.createElement("div");
      Object.assign(el.style, { position: "absolute", left: "0", top: "0", overflow: "hidden", borderRadius: "4px", boxShadow: "0 18px 40px rgba(0,0,0,.18)", backfaceVisibility: "hidden", zIndex: card.el.style.zIndex });
      el.appendChild(card.el.firstChild.cloneNode(true));
      layer.appendChild(el);
      card.el.style.visibility = "hidden";
      tile.style.visibility = "hidden";
      return { card, tile, el, start: card.pose.slice() };
    });
    carry = { layer, items, scrollStart: scrollY, left: rect.left, top: rect.top };
    updateCarry();
  }

  function updateCarry() {
    if (!carry) return;
    const end = Math.max(carry.scrollStart + 240, grid.getBoundingClientRect().top + scrollY - innerHeight * .3);
    const progress = clamp((scrollY - carry.scrollStart) / (end - carry.scrollStart));
    carry.items.forEach((item, index) => {
      const amount = ease(clamp((progress - .22 * index / Math.max(1, carry.items.length - 1)) / .78));
      if (amount >= 1) { item.el.style.visibility = "hidden"; item.tile.style.visibility = ""; return; }
      item.el.style.visibility = "";
      item.tile.style.visibility = "hidden";
      const rect = item.tile.getBoundingClientRect();
      const [x, y, z, rx, ry, rz, w, h] = item.start;
      const remaining = 1 - amount;
      Object.assign(item.el.style, {
        width: `${lerp(w, rect.width, amount)}px`, height: `${lerp(h, rect.height, amount)}px`, borderRadius: `${4 + 2 * amount}px`,
        transform: `translate3d(${lerp(x, rect.left - carry.left, amount)}px,${lerp(y, rect.top - carry.top, amount)}px,${z * remaining}px) rotateX(${rx * remaining}deg) rotateY(${ry * remaining}deg) rotateZ(${rz * remaining}deg)`,
      });
    });
  }

  function scroll() {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      if (scrollY <= 2) { if (carry) release(); else armed = true; return; }
      if (reduced) return;
      if (carry) return updateCarry();
      if (armed && !controls.previewOpen && hero.getBoundingClientRect().bottom > innerHeight * .5) capture();
      else armed = false;
    });
  }

  listen(hero, "pointerenter", () => { inHero = true; requestFrame(); });
  listen(hero, "pointerleave", () => { inHero = false; hovered = null; requestFrame(); });
  listen(stage, "pointerdown", (event) => {
    if (controls.previewOpen || frozen || event.button > 0) return;
    drag = { x: event.clientX, y: event.clientY, last: event.clientX, time: performance.now(), lock: event.pointerType === "mouse" ? "x" : null };
    dragMoved = false;
    velocity = 0;
    requestFrame();
  });
  listen(window, "pointermove", (event) => {
    if (!drag || !width) return;
    const tx = event.clientX - drag.x, ty = event.clientY - drag.y;
    if (!drag.lock && Math.hypot(tx, ty) > 8) drag.lock = Math.abs(tx) > Math.abs(ty) ? "x" : "y";
    if (drag.lock === "y") { drag = null; return; }
    if (drag.lock !== "x") return;
    if (Math.abs(tx) > 6) { dragMoved = true; stage.style.cursor = "grabbing"; }
    const now = performance.now(), dt = Math.max(.008, (now - drag.time) / 1000);
    const delta = (event.clientX - drag.last) / width / 1.16;
    progress += delta;
    velocity = reduced ? 0 : Math.max(-1.5, Math.min(1.5, velocity * .6 + delta / dt * .4));
    drag.last = event.clientX;
    drag.time = now;
    requestFrame();
  });
  const endDrag = () => {
    if (!drag) return;
    if (performance.now() - drag.time > 90) velocity = 0;
    drag = null;
    stage.style.cursor = "";
    requestFrame();
  };
  listen(window, "pointerup", endDrag);
  listen(window, "pointercancel", endDrag);
  listen(stage, "wheel", (event) => {
    if (controls.previewOpen || frozen || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    event.preventDefault();
    if (reduced) progress -= event.deltaX / width / 1.16;
    else velocity += -event.deltaX / width / 1.16 * 4;
    requestFrame();
  }, { passive: false });
  listen(stage, "keydown", (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key) || controls.previewOpen || frozen) return;
    event.preventDefault();
    progress += event.key === "ArrowRight" ? .035 : -.035;
    requestFrame();
  });
  listen(window, "scroll", scroll, { passive: true });
  listen(document, "visibilitychange", () => {
    if (document.hidden) { cancelAnimationFrame(frameId); frameId = 0; }
    else { last = performance.now(); requestFrame(); }
  });
  listen(preference, "change", (event) => {
    reduced = event.matches;
    velocity = 0;
    if (reduced) release();
    requestFrame();
  });
  const resize = new ResizeObserver(() => {
    const resized = stage.clientWidth !== width || stage.clientHeight !== height;
    if (carry && resized) { release(); armed = scrollY <= 2; }
    size();
    if (carry) updateCarry(); else requestFrame();
  });
  resize.observe(stage);
  resize.observe(grid);
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) { last = performance.now(); requestFrame(); }
  });
  visibility.observe(hero);
  size();
  requestFrame();

  return {
    refresh() { last = performance.now(); requestFrame(); },
    finishTransfer() {
      if (!carry) return;
      release();
      armed = false;
    },
    destroy() {
      abort.abort(); resize.disconnect(); visibility.disconnect();
      if (carry) {
        carry.items.forEach(({ tile }) => { tile.style.visibility = ""; });
        carry.layer.remove();
      }
      cancelAnimationFrame(frameId); cancelAnimationFrame(scrollFrame);
      cards.forEach(({ el }) => el.remove());
    },
  };
}
