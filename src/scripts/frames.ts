// ════════════════════════════════════════════════════════════
//  Scroll-driven frame sequences (canvas).
//  Files are fetched coarse → fine, so a fast scroll always has a
//  picture. Only frames near the current one stay decoded, which
//  keeps memory low on phones.
// ════════════════════════════════════════════════════════════
type Pic = ImageBitmap | HTMLImageElement;

const decode = async (b: Blob): Promise<Pic> => {
  try { return await createImageBitmap(b); } catch {
    const im = new Image();
    im.src = URL.createObjectURL(b);
    try { await im.decode(); } finally { URL.revokeObjectURL(im.src); }
    return im;
  }
};

export class Frames {
  private blobs: (Blob | undefined)[];
  private pics = new Map<number, Pic>();
  private busy = new Set<number>();
  private ctx: CanvasRenderingContext2D;
  private at = 0;
  private started = false;
  dirty = true;

  constructor(private cv: HTMLCanvasElement, private count: number, private base: string, private keep: number, private maxDpr: number) {
    this.blobs = new Array(count);
    this.ctx = cv.getContext("2d", { alpha: false })!;
    new ResizeObserver(() => this.size()).observe(cv);
    this.size();
  }

  private size() {
    const d = Math.min(devicePixelRatio || 1, this.maxDpr);
    this.cv.width = Math.round(this.cv.clientWidth * d);
    this.cv.height = Math.round(this.cv.clientHeight * d);
    this.ctx.imageSmoothingQuality = "high";
    this.dirty = true;
  }

  async load() {
    if (this.started) return;
    this.started = true;
    const all = Array.from({ length: this.count }, (_, i) => i);
    const order = [...new Set([0, this.count - 1, ...[this.keep, 4, 2, 1].flatMap((s) => all.filter((i) => i % s === 0))])];
    // frames travel in packs of 20: a table of 20 lengths, then the pictures (see pack-frames.py)
    const PER = 20, packs = Math.ceil(this.count / PER);
    let next = 0;
    const worker = async () => {
      while (next < packs) {
        const p = next++;
        try {
          const r = await fetch(`${this.base}${p}.bin`);
          if (!r.ok) continue;
          const buf = await r.arrayBuffer(), len = new Uint32Array(buf, 0, PER);
          let at = PER * 4;
          order.slice(p * PER, p * PER + PER).forEach((i, k) => {
            this.blobs[i] = new Blob([new Uint8Array(buf, at, len[k])], { type: "image/avif" });
            at += len[k];
            this.want(i);
          });
        } catch { /* a missing pack is skipped; neighbouring frames are shown */ }
      }
    };
    await Promise.all(Array.from({ length: 3 }, worker));
  }

  private isKey = (i: number) => i % this.keep === 0 || i === this.count - 1;
  private near = (i: number) => Math.abs(i - this.at) <= 7;

  private want(i: number) {
    const b = this.blobs[i];
    if (!b || this.pics.has(i) || this.busy.has(i) || !(this.isKey(i) || this.near(i))) return;
    this.busy.add(i);
    decode(b).then((p) => { this.pics.set(i, p); if (this.near(i)) this.dirty = true; }).catch(() => {}).finally(() => this.busy.delete(i));
  }

  private closest(i: number) {
    for (let d = 0; d < this.count; d++) { const p = this.pics.get(i - d) ?? this.pics.get(i + d); if (p) return p; }
  }

  private paint(p: Pic, a: number, fx: number, zoom: number) {
    const { width: W, height: H } = this.cv;
    const s = Math.max(W / p.width, H / p.height) * zoom, w = p.width * s, h = p.height * s;
    this.ctx.globalAlpha = a;
    this.ctx.drawImage(p as CanvasImageSource, (W - w) * (w < W ? 0.5 : fx), (H - h) * (h < H ? 0.5 : 0.45), w, h);
  }

  /** zoom at which the whole picture width is visible (1 when it already is) */
  fit() {
    const p = this.closest(this.at), { width: W, height: H } = this.cv;
    return p ? Math.min(1, W / p.width / Math.max(W / p.width, H / p.height)) : 1;
  }

  /** f = fractional frame, fx = horizontal focus 0…1. Returns true once something is on screen. */
  draw(f: number, fx = 0.5, zoom = 1) {
    this.dirty = false;
    const a = Math.floor(f);
    if (a !== this.at) {
      this.at = a;
      for (const [k, p] of this.pics) if (!this.isKey(k) && !this.near(k)) { if ("close" in p) p.close(); this.pics.delete(k); }
    }
    for (let d = 0; d <= 7; d++) { this.want(a + d); this.want(a - d); }
    const A = this.closest(a);
    if (!A || !this.cv.width) return false;
    if (zoom < 1) { this.ctx.globalAlpha = 1; this.ctx.fillStyle = "#040f22"; this.ctx.fillRect(0, 0, this.cv.width, this.cv.height); }
    this.paint(A, 1, fx, zoom);
    const B = this.pics.get(a + 1);
    if (B && f > a && this.pics.has(a)) this.paint(B, f - a, fx, zoom);
    return true;
  }
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** run fn(progress) only while the section is on screen, with a light, frame-rate independent ease */
function track(section: HTMLElement, range: (r: DOMRect) => number, frame: (p: number, moved: boolean) => void) {
  let on = false, cur = -1, last = 0;
  const loop = (t: number) => {
    if (!on) return;
    const to = clamp(range(section.getBoundingClientRect()));
    if (cur < 0) cur = to;
    const d = to - cur, dt = Math.min(100, t - last); last = t;
    cur = Math.abs(d) < 0.0002 ? to : cur + d * (1 - Math.exp(-dt / 80));
    frame(cur, d !== 0);
    requestAnimationFrame(loop);
  };
  new IntersectionObserver(([e]) => {
    const was = on; on = e.isIntersecting;
    if (on && !was) { cur = -1; last = performance.now(); requestAnimationFrame(loop); }
  }).observe(section);
}

// ── opening: bare concrete → lights on ───────────────────────
export function initOpening(sec: HTMLElement) {
  const stages = 8, per = 20, small = matchMedia("(max-width: 760px)").matches;
  const cv = sec.querySelector("canvas")!, base = sec.dataset.src!;
  const seq = new Frames(cv, stages * per, `${base}${small ? "m" : "d"}/`, 10, small ? 2 : 1.5);
  const steps = [...sec.querySelectorAll<HTMLElement>("[data-step]")];
  const marks = [...sec.querySelectorAll<HTMLElement>("[data-mark]")];
  const fill = sec.querySelector<HTMLElement>("[data-fill]")!;
  // on tall screens the view travels to whatever is being built
  const focus = [0.42, 0.45, 0.45, 0.55, 0.92, 0.9, 0.5, 0.12, 0.5];
  let shown = -1;
  seq.load();
  // tall screens get a short outro: the camera pulls back until the whole room is in view
  const stretch = small ? 1.14 : 1.03;
  const posOf = (p: number) => Math.min(stages, p * stages * stretch);
  track(sec, (r) => -r.top / (r.height - innerHeight), (p, moved) => {
    const pos = posOf(p), st = Math.min(stages - 1, Math.floor(pos));
    if (moved || seq.dirty) {
      const k = clamp((pos - st - 0.1) / 0.9), e = k * k * (3 - 2 * k);
      const o = small ? clamp((p * stretch - 1) / 0.09) : 0, back = o * o * (3 - 2 * o);
      const zoom = (1.03 - 0.03 * p) * (1 - back) + seq.fit() * back;
      if (seq.draw(st * per + k * (per - 1), focus[st] + (focus[st + 1] - focus[st]) * e, zoom)) sec.classList.add("is-live");
    }
    const idx = Math.min(stages, Math.floor(pos + 0.5));
    fill.style.transform = `scaleX(${pos / stages})`;
    if (idx !== shown) {
      shown = idx;
      steps.forEach((s, i) => s.classList.toggle("is-on", i === idx));
      marks.forEach((m, i) => (i === idx ? m.setAttribute("aria-current", "step") : m.removeAttribute("aria-current")));
    }
  });
  marks.forEach((m, i) => m.addEventListener("click", () => {
    const y = sec.offsetTop + (sec.offsetHeight - innerHeight) * Math.min(1, i === stages ? 1 : i / stages / stretch);
    const l = (window as any).__lenis;
    l ? l.scrollTo(y, { duration: 1.6 }) : scrollTo({ top: y, behavior: "smooth" });
  }));
}

// ── shorter sequence inside a page (bathroom) ────────────────
export function initReel(sec: HTMLElement) {
  const n = Number(sec.dataset.count), base = sec.dataset.src!;
  const seq = new Frames(sec.querySelector("canvas")!, n, base, 8, 1.5);
  new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); seq.load(); } }, { rootMargin: "900px 0px" }).observe(sec);
  track(sec, (r) => (innerHeight * 0.35 - r.top) / (r.height - innerHeight * 0.75), (p, moved) => {
    if ((moved || seq.dirty) && seq.draw(p * (n - 1))) sec.classList.add("is-live");
  });
}
