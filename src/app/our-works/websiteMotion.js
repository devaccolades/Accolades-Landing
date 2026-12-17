// Scoped to the website section: desktop browser stack and mobile inline previews.
export function createWebsiteMotion(section, state) {
  const list = section.querySelector("[data-web-sites]");
  const stack = section.querySelector("[data-web-stack]");
  const rows = [...list.querySelectorAll("[data-web-row]")];
  const frames = [...stack.querySelectorAll("[data-web-frame]")];
  const phone = matchMedia("(max-width: 760px)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const listeners = [], reveals = [];
  const open = new Set(), animations = new Map();
  let front = Math.min(state.index, rows.length - 1);
  let progress, visible = false, hovered = false, focused = false, paused = false;
  let current = null, raf = 0, scrollRaf = 0, idleTimer = 0, jumpTimer = 0;
  let settling = false, jumping = false, destroyed = false;
  const preview = (row) => row.querySelector("[data-web-mobile]");
  const link = (row) => row.querySelector("[data-web-link]");
  const listen = (target, type, handler, options) => {
    target.addEventListener(type, handler, options);
    listeners.push(() => target.removeEventListener(type, handler, options));
  };

  function playback() {
    if (!progress) return;
    if (phone.matches || reduced.matches || !visible || hovered || focused || paused || document.hidden) progress.pause();
    else progress.play();
  }

  function layout() {
    state.index = front;
    frames.forEach((frame, index) => {
      const depth = (index - front + frames.length) % frames.length;
      frame.style.transform = `translate(${depth * 6}%, ${depth * 9}%) scale(${1 - depth * .05})`;
      frame.style.zIndex = 20 - depth;
      frame.style.opacity = depth > 2 ? 0 : 1 - depth * .18;
      frame.style.pointerEvents = depth ? "none" : "auto";
      frame.tabIndex = depth ? -1 : 0;
      frame.setAttribute("aria-hidden", depth ? "true" : "false");
    });
    rows.forEach((row, index) => { row.dataset.active = String(index === front); });
    progress?.cancel();
    progress = null;
    rows.forEach((row) => {
      const line = row.querySelector("[data-web-progress]");
      line.style.transform = "scaleX(0)";
      line.style.opacity = "1";
    });
    if (phone.matches || reduced.matches) return;
    const line = rows[front].querySelector("[data-web-progress]");
    if (hovered || focused) {
      line.style.transform = "scaleX(1)";
      line.style.opacity = ".35";
      return;
    }
    progress = line.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 4000, fill: "forwards" });
    progress.onfinish = () => {
      if (destroyed) return;
      front = (front + 1) % rows.length;
      layout();
    };
    playback();
  }

  function select(row) {
    if (!row || !list.contains(row)) return;
    if (phone.matches) { openAt(row); return; }
    front = rows.indexOf(row);
    layout();
  }
  listen(list, "pointerover", (event) => {
    if (event.pointerType === "touch" || phone.matches) return;
    const row = event.target.closest("[data-web-row]");
    if (hovered && row === rows[front]) return;
    hovered = true;
    select(row);
  });
  listen(list, "pointerleave", () => { hovered = false; if (!phone.matches) layout(); });
  listen(list, "focusin", (event) => { focused = true; select(event.target.closest("[data-web-row]")); });
  listen(list, "focusout", (event) => {
    if (list.contains(event.relatedTarget)) return;
    focused = false;
    if (!phone.matches) layout();
  });
  listen(stack, "pointerenter", () => { hovered = true; playback(); });
  listen(stack, "pointerleave", () => { hovered = false; playback(); });
  listen(stack, "focusin", () => { focused = true; playback(); });
  listen(stack, "focusout", (event) => { if (!stack.contains(event.relatedTarget)) { focused = false; playback(); } });
  listen(document, "visibilitychange", playback);
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; playback(); }, { threshold: .15 });
  observer.observe(list);

  // Opening below a name leaves that name stationary. Collapse previews above it
  // only when scrolling stops, compensating for the removed height each frame.
  function tick(now, instant = false, compensate = true) {
    raf = 0;
    const anchor = current && link(current);
    const before = anchor?.getBoundingClientRect().top;
    for (const [element, animation] of animations) {
      const p = instant || reduced.matches ? 1 : Math.min(1, (now - animation.start) / 320);
      element.style.height = `${animation.from + (animation.to - animation.from) * (1 - (1 - p) ** 3)}px`;
      if (p >= 1) {
        element.style.height = animation.to ? "auto" : "0px";
        animations.delete(element);
      }
    }
    if (anchor && compensate && !jumping) {
      const difference = anchor.getBoundingClientRect().top - before;
      if (Math.abs(difference) > .5) window.scrollBy({ top: difference, behavior: "instant" });
    }
    if (animations.size && !instant) raf = requestAnimationFrame(tick);
    else settling = false;
  }
  function animate(element, to) {
    animations.set(element, { from: element.offsetHeight, to, start: performance.now() });
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function finish(compensate = true) {
    cancelAnimationFrame(raf);
    if (animations.size) tick(performance.now(), true, compensate);
    settling = false;
  }
  function close(row) {
    open.delete(row);
    animate(preview(row), 0);
  }
  function openAt(row) {
    current = row;
    front = rows.indexOf(row);
    state.index = front;
    rows.forEach((item) => { item.dataset.active = String(item === row); });
    if (!open.has(row)) {
      open.add(row);
      const element = preview(row);
      animate(element, element.firstElementChild.offsetHeight);
    }
    for (const item of open) if (rows.indexOf(item) > front) close(item);
  }
  function pickCentre() {
    scrollRaf = 0;
    if (!phone.matches || jumping || settling || paused) return;
    const middle = innerHeight * .42;
    const bounds = list.getBoundingClientRect();
    if (bounds.bottom < middle - 40 || bounds.top > middle + 40) return;
    let best = null, bestDistance = Infinity, currentDistance = Infinity;
    for (const row of rows) {
      const rect = link(row).getBoundingClientRect();
      const distance = Math.abs(rect.top + rect.height / 2 - middle);
      if (distance < bestDistance) { best = row; bestDistance = distance; }
      if (row === current) currentDistance = distance;
    }
    if (best && best !== current && bestDistance < currentDistance - 14) openAt(best);
  }
  function settle() {
    if (!phone.matches || !current || jumping) return;
    const above = [...open].filter((row) => row !== current);
    if (!above.length) return;
    settling = true;
    above.forEach(close);
  }
  function endJump() {
    clearTimeout(jumpTimer);
    jumpTimer = setTimeout(() => { jumping = false; pickCentre(); idleTimer = setTimeout(settle, 220); }, 200);
  }
  listen(document, "click", (event) => {
    if (!event.target.closest('a[href^="#"]')) return;
    jumping = true;
    finish(false);
    endJump();
  }, true);
  listen(window, "scroll", () => {
    if (jumping) { endJump(); return; }
    if (!phone.matches || settling) return;
    clearTimeout(idleTimer);
    idleTimer = setTimeout(settle, 220);
    if (!scrollRaf) scrollRaf = requestAnimationFrame(pickCentre);
  }, { passive: true });
  const interrupt = () => { finish(); jumping = false; clearTimeout(jumpTimer); };
  listen(window, "touchstart", interrupt, { passive: true });
  listen(window, "wheel", interrupt, { passive: true });
  function reset() {
    finish(false);
    hovered = focused = false;
    current = null;
    open.clear();
    rows.forEach((row) => { preview(row).style.height = "0px"; });
    layout();
    if (phone.matches) pickCentre();
  }
  listen(phone, "change", reset);
  listen(reduced, "change", () => {
    reveals.forEach((animation) => animation.cancel());
    finish();
    layout();
  });
  listen(window, "resize", () => { finish(false); if (phone.matches) pickCentre(); });

  const revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      revealObserver.unobserve(entry.target);
      if (entry.target.dataset.revealed) continue;
      entry.target.dataset.revealed = "true";
      if (!reduced.matches) reveals.push(entry.target.animate([
        { opacity: 0, transform: "translateY(24px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 800, easing: "cubic-bezier(.2,.7,.2,1)" }));
    }
  }, { threshold: .1 });
  section.querySelectorAll("[data-web-reveal]").forEach((element) => revealObserver.observe(element));
  if (phone.matches) {
    rows.forEach((row) => { if (preview(row).offsetHeight > 0) open.add(row); });
    if (open.has(rows[front])) current = rows[front];
  }
  layout();
  if (phone.matches) scrollRaf = requestAnimationFrame(pickCentre);

  return {
    setPaused(value) { paused = value; playback(); },
    destroy() {
      destroyed = true;
      finish(false);
      state.index = front;
      progress?.cancel();
      reveals.forEach((animation) => animation.cancel());
      observer.disconnect();
      revealObserver.disconnect();
      listeners.forEach((remove) => remove());
      cancelAnimationFrame(raf);
      cancelAnimationFrame(scrollRaf);
      clearTimeout(idleTimer);
      clearTimeout(jumpTimer);
    },
  };
}
