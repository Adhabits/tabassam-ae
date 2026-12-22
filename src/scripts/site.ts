// ════════════════════════════════════════════════════════════
//  TABASSAM — interaction. Small on purpose: no animation library.
//  Heavy modules load only on the page that needs them.
// ════════════════════════════════════════════════════════════
import Lenis from "lenis";
import { initOpening, initReel } from "./frames";

const root = document.documentElement;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const wheel = matchMedia("(hover: hover) and (pointer: fine)").matches;
const $ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => el.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => Array.from(el.querySelectorAll<T>(s));

// ── smooth wheel on desktop; touch keeps its native scroll ───
let lenis: Lenis | null = null;
if (wheel && !reduce) {
  lenis = new Lenis({ lerp: 0.13, autoRaf: true });
  (window as any).__lenis = lenis;
}
$$<HTMLAnchorElement>('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
  const t = a.hash.length > 1 ? $(a.hash) : null;
  if (!t || a.hash === "#main") return;
  e.preventDefault();
  lenis ? lenis.scrollTo(t, { immediate: true }) : t.scrollIntoView();
}));

// ── header, floating button, parallax: one scroll handler ────
const header = $(".site-header")!, float = $(".wa-float"), opening = $("[data-open]");
const drift = new Set<HTMLElement>();
let lastY = scrollY, queued = false;
function onScroll() {
  queued = false;
  const y = scrollY, dark = opening ? opening.offsetHeight - 80 : 40;
  header.classList.toggle("is-solid", y > dark);
  if (Math.abs(y - lastY) > 4) {
    header.classList.toggle("is-hidden", y > lastY && y > 300 && !root.classList.contains("menu-open"));
    lastY = y;
  }
  float?.classList.toggle("show", y > (opening ? opening.offsetHeight - innerHeight * 0.4 : innerHeight * 0.6));
  drift.forEach((img) => {
    const r = img.parentElement!.getBoundingClientRect();
    img.style.transform = `translate3d(0, ${((r.top + r.height / 2) / innerHeight - 0.5) * -6}%, 0) scale(1.08)`;
  });
}
addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
if (!reduce) {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const img = e.target.querySelector("img");
    if (img) e.isIntersecting ? drift.add(img) : drift.delete(img);
  }), { rootMargin: "10% 0px" });
  $$("[data-parallax], [data-parallax-hero]").forEach((el) => io.observe(el));
}
onScroll();

// ── menu ─────────────────────────────────────────────────────
const menuBtn = $(".menu-btn"), menu = $("#mobile-menu");
const setMenu = (open: boolean) => {
  root.classList.toggle("menu-open", open);
  menuBtn?.setAttribute("aria-expanded", String(open));
  menuBtn?.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menu?.setAttribute("aria-hidden", String(!open));
  open ? lenis?.stop() : lenis?.start();
};
menuBtn?.addEventListener("click", () => setMenu(!root.classList.contains("menu-open")));
menu?.addEventListener("click", (e) => { if ((e.target as Element).closest("a")) setMenu(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

// ── reveal once ──────────────────────────────────────────────
const seen = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("is-in"); seen.unobserve(e.target); }
}), { rootMargin: "0px 0px -8% 0px" });
$$("[data-reveal], [data-split]").forEach((el) => seen.observe(el));

// ── services: the picture follows the row ────────────────────
const svc = $("[data-svc]");
if (svc) {
  const pics = $$("[data-pic]", svc), rows = $$("[data-row]", svc);
  const show = (i: number) => {
    pics.forEach((p, k) => p.classList.toggle("is-on", k === i));
    rows.forEach((r, k) => r.classList.toggle("is-on", k === i));
  };
  rows.forEach((r, i) => { r.addEventListener("pointerenter", () => show(i)); r.addEventListener("focus", () => show(i)); });
}

// ── swipe gallery buttons ────────────────────────────────────
$$("[data-gallery]").forEach((g) => {
  const rail = $("[data-rail]", g)!, [prev, next] = $$<HTMLButtonElement>("[data-go]", g);
  const step = () => (rail.children[0] as HTMLElement).offsetWidth + 24;
  const sync = () => { prev.disabled = rail.scrollLeft < 8; next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8; };
  prev.addEventListener("click", () => rail.scrollBy({ left: -step(), behavior: reduce ? "auto" : "smooth" }));
  next.addEventListener("click", () => rail.scrollBy({ left: step(), behavior: reduce ? "auto" : "smooth" }));
  rail.addEventListener("scroll", sync, { passive: true });
  sync();
});

// ── WhatsApp lead form ───────────────────────────────────────
$$<HTMLFormElement>("[data-wa-form]").forEach((form) => form.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(form), get = (k: string) => String(d.get(k) || "").trim();
  const err = $(".c-err", form)!;
  err.hidden = !!(get("name") && get("phone"));
  if (!err.hidden) return;
  const lines = ["Hello TABASSAM, I would like to book a site visit.", "", `Name: ${get("name")}`, `Phone: ${get("phone")}`,
    ...(["service", "area", "message"] as const).filter(get).map((k) => `${{ service: "Service", area: "Area", message: "Details" }[k]}: ${get(k)}`)];
  (window as any).gtag?.("event", "generate_lead", { method: "whatsapp_form" });
  (window as any).fbq?.("track", "Lead");
  open(`https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
}));
// WhatsApp / phone clicks (counted once GA4 / Meta Pixel are added)
document.addEventListener("click", (e) => {
  const a = (e.target as Element).closest?.("a");
  const kind = a?.href.includes("wa.me") ? "whatsapp_click" : a?.href.startsWith("tel:") ? "phone_click" : "";
  if (kind) { (window as any).gtag?.("event", kind); (window as any).fbq?.("track", "Contact"); }
});

// ── scroll films and 3D ──────────────────────────────────────
if (!reduce) {
  if (opening) initOpening(opening);
  $$("[data-reel]").forEach(initReel);
}
const anatomy = $("[data-anatomy]");
if (anatomy) {
  const state = ((anatomy as any).__an = { p: 0 });
  const read = () => { const r = anatomy.getBoundingClientRect(); state.p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); };
  addEventListener("scroll", read, { passive: true });
  read();
  new IntersectionObserver(([e], io) => {
    if (e.isIntersecting) { io.disconnect(); import("./anatomy3d").then((m) => m.initAnatomy(anatomy, { reduce })); }
  }, { rootMargin: "600px 0px" }).observe(anatomy);
}
