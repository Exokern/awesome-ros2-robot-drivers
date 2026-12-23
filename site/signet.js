// The EXOKERN sign in the footer. Its two halves pull together, open up, swap places in a half turn
// and come back to the original outline, which then fills in. The sign is point symmetric, so after
// half a turn it lies exactly on itself.
const DURATION = 4320;

const progress = (from, to, ms) => Math.max(0, Math.min(1, (ms - from) / (to - from)));

function shape(ms) {
  const ease = (from, to) => {
    const u = progress(from, to, ms);
    return u ** 3 * (10 + u * (6 * u - 15));
  };
  const pulse = (from, peak, to) => (ms < peak ? ease(from, peak) : 1 - ease(peak, to));

  const pull = pulse(0, 850, 1640);
  const shrink = ease(50, 965) * (1 - ease(3120, DURATION));
  const arc = ease(1150, 2160) * (1 - ease(3110, DURATION));
  const t = progress(1060, 4100, ms);
  const turn = Math.PI * (0.77 * t * t * (3 - 2 * t) + 0.23 * ease(1060, 4100));
  const follow = ((-13 * Math.PI) / 180) * pulse(1010, 2150, 3760);
  const cos = Math.cos(turn);
  const sin = Math.sin(turn);
  const c = Math.cos(follow);
  const s = Math.sin(follow);

  // Measured in the 28 by 28 grid of the sign.
  const side = 10.08 - 1.9 * shrink - 0.98 * arc;
  const inner = 3.92 - 3.46 * pull - 1.42 * arc;
  const outer = inner + side;
  const middle = inner + side / 2;
  const r = 0.05 * side;
  const shoulder = inner + 5.908 - 3.96 * pull - 1.9 * arc;
  const b = 0.1067 + 0.095 * pull + 0.06 * arc;

  // Both curves share one tangent in the narrow bridge, so the outline stays smooth.
  const k = (shoulder - b) * 0.375065;
  const h = 0.9055 * (b + inner) + 0.22 * (shoulder - b - 2.414 * (b + inner));
  const q = shoulder - inner - k;
  const w = Math.PI / 4 + Math.atan2(q * s, 2 * middle + q * c);
  const x = Math.SQRT2 * b * Math.cos(w);
  const y = Math.SQRT2 * b * Math.sin(w);
  const tx = -h * Math.sin(w);
  const ty = h * Math.cos(w);

  function half(sign) {
    const point = (u, v, end = 1) => {
      if (end) {
        const m = middle * end;
        const dx = u - m;
        const dy = v + m;
        u = m + dx * c - dy * s;
        v = -m + dx * s + dy * c;
      }
      return `${(14 + sign * (u * cos - v * sin)).toFixed(4)} ${(14 + sign * (v * cos + u * sin)).toFixed(4)}`;
    };
    const corner = `A${r} ${r} 0 0 1 `;
    return (sign > 0 ? "M" : "L") + point(inner, -outer + r)
      + corner + point(inner + r, -outer) + "L" + point(outer - r, -outer)
      + corner + point(outer, -outer + r) + "L" + point(outer, -inner - r)
      + corner + point(outer - r, -inner) + "L" + point(shoulder, -inner)
      + "C" + point(shoulder - k, -inner) + " " + point(x - tx, y - ty, 0) + " " + point(x, y, 0)
      + "C" + point(x + tx, y + ty, 0) + " " + point(-inner, shoulder - k, -1) + " " + point(-inner, shoulder, -1);
  }
  return `${half(1)}${half(-1)}Z`;
}

/** Plays once when the sign comes into view, then again on hover and on keyboard focus. */
export function startSignet(link) {
  const path = link.querySelector("path");
  const original = path?.getAttribute("d");
  if (!path || !original || !("IntersectionObserver" in window)) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false;
  let played = false;
  let frame = 0;

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    path.setAttribute("d", original);
    link.classList.remove("is-outline");
  };
  const play = () => {
    if (!visible || frame || reduced.matches || document.hidden) return;
    played = true;
    link.classList.add("is-outline");
    let last;
    let ms = 0;
    const step = (time) => {
      // A slow frame must not skip a part of the movement.
      ms += Math.min(50, time - (last ?? time));
      last = time;
      if (ms >= DURATION) return stop();
      path.setAttribute("d", shape(ms));
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  };
  const update = () => {
    if (!visible || reduced.matches || document.hidden) stop();
    else if (!played) play();
  };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && (visible || entry.intersectionRatio >= 0.65);
    update();
  }, { threshold: [0, 0.65] }).observe(link);
  document.addEventListener("visibilitychange", update);
  reduced.addEventListener("change", update);
  link.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") play();
  });
  link.addEventListener("focus", () => {
    if (link.matches(":focus-visible")) play();
  });
}
