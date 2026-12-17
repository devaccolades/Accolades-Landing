// The reference's pointer trail: resting dots briefly bloom into flowers/stars.
export function createWebsiteBloom(section, canvas) {
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = matchMedia("(hover: hover) and (pointer: fine)");
  let dispose = () => {};
  function configure() {
    dispose();
    canvas.width = canvas.height = 0;
    if (preference.matches || !pointer.matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const gap = 22, radius = 120;
    const colors = ["#0c7379", "#0a4f53", "#5cc3c8", "#e29a3b", "#c8553d", "#7aa7d9"];
    const active = new Set();
    let width, height, columns, rows, dpr, energy, tint, kind, rotation;
    let raf = 0, last = 0, px = null, py = null;
    function flower(x, y, r, color, angle) {
      ctx.fillStyle = color;
      for (let k = 0; k < 6; k++) {
        const t = angle + k * Math.PI / 3;
        ctx.beginPath(); ctx.arc(x + Math.cos(t) * r * .55, y + Math.sin(t) * r * .55, r * .45, 0, 7); ctx.fill();
      }
      ctx.fillStyle = "#f7f7f5";
      ctx.beginPath(); ctx.arc(x, y, r * .26, 0, 7); ctx.fill();
    }
    function star(x, y, r, color, angle) {
      ctx.fillStyle = color; ctx.beginPath();
      for (let k = 0; k < 10; k++) {
        const length = k % 2 ? r * .45 : r, t = angle + k * Math.PI / 5;
        if (k) ctx.lineTo(x + Math.cos(t) * length, y + Math.sin(t) * length);
        else ctx.moveTo(x + Math.cos(t) * length, y + Math.sin(t) * length);
      }
      ctx.closePath(); ctx.fill();
    }
    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(12,115,121,.16)";
      for (let y = 0; y < rows; y++) for (let x = 0; x < columns; x++) ctx.fillRect(x * gap - .75, y * gap - .75, 1.5, 1.5);
      for (const index of active) {
        const e = energy[index], x = index % columns * gap, y = Math.floor(index / columns) * gap;
        const color = colors[tint[index]];
        ctx.globalAlpha = Math.min(1, e * 1.6);
        if (e > .5) (kind[index] ? star : flower)(x, y, 3 + e * 6, color, rotation[index]);
        else if (e > .22) star(x, y, 1.8 + e * 5, color, rotation[index]);
        else { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, 1 + e * 5, 0, 7); ctx.fill(); }
      }
      ctx.globalAlpha = 1;
    }
    function size() {
      dpr = Math.min(1.5, devicePixelRatio || 1);
      width = section.clientWidth; height = section.clientHeight;
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
      columns = Math.ceil(width / gap) + 1; rows = Math.ceil(height / gap) + 1;
      const count = columns * rows;
      energy = new Float32Array(count); tint = new Uint8Array(count);
      kind = new Uint8Array(count); rotation = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        tint[i] = Math.floor(Math.random() * colors.length);
        kind[i] = Math.random() < .62 ? 0 : 1;
        rotation[i] = Math.random() * Math.PI;
      }
      active.clear(); draw();
    }
    function tick(now) {
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      for (const index of active) {
        energy[index] -= dt * .85;
        if (energy[index] <= 0) { energy[index] = 0; active.delete(index); }
      }
      draw();
      raf = active.size ? requestAnimationFrame(tick) : 0;
    }
    function stamp(x, y) {
      for (let j = Math.max(0, Math.floor((y - radius) / gap)); j <= Math.min(rows - 1, Math.ceil((y + radius) / gap)); j++) {
        for (let i = Math.max(0, Math.floor((x - radius) / gap)); i <= Math.min(columns - 1, Math.ceil((x + radius) / gap)); i++) {
          const distance = Math.hypot(i * gap - x, j * gap - y);
          if (distance > radius) continue;
          const value = (1 - distance / radius) ** 1.4 * (.85 + Math.random() * .3), index = j * columns + i;
          if (value > energy[index]) { energy[index] = Math.min(1, value); active.add(index); }
        }
      }
    }
    function move(event) {
      if (event.pointerType !== "mouse") return;
      const bounds = section.getBoundingClientRect(), x = event.clientX - bounds.left, y = event.clientY - bounds.top;
      if (px === null) { px = x; py = y; }
      const steps = Math.max(1, Math.ceil(Math.hypot(x - px, y - py) / (gap * .8)));
      for (let i = 1; i <= steps; i++) stamp(px + (x - px) * i / steps, py + (y - py) * i / steps);
      px = x; py = y;
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    }
    const leave = () => { px = py = null; };
    const resize = new ResizeObserver(size);
    size();
    resize.observe(section);
    section.addEventListener("pointermove", move);
    section.addEventListener("pointerleave", leave);
    dispose = () => {
      resize.disconnect();
      cancelAnimationFrame(raf);
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", leave);
    };
  }
  configure();
  preference.addEventListener("change", configure);
  pointer.addEventListener("change", configure);
  return () => {
    dispose();
    preference.removeEventListener("change", configure);
    pointer.removeEventListener("change", configure);
  };
}
