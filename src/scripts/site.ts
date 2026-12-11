// ════════════════════════════════════════════════════════════
//  TABASSAM — global motion & interaction
//  Lenis smooth scroll · GSAP ScrollTrigger · SplitText
// ════════════════════════════════════════════════════════════
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

const root = document.documentElement;
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const $ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => el.querySelector<T>(s) as T | null;
const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => Array.from(el.querySelectorAll<T>(s));

// ── smooth scroll ────────────────────────────────────────────
let lenis: Lenis | null = null;
if (!reduce) {
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
(window as any).__lenis = lenis;
if (import.meta.env.DEV) (window as any).ScrollTrigger = ScrollTrigger;

// anchor links through lenis
$$<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href")!;
    if (id.length < 2) return;
    const t = document.querySelector(id);
    if (!t) return;
    e.preventDefault();
    lenis ? lenis.scrollTo(t as HTMLElement, { offset: -60 }) : t.scrollIntoView({ behavior: "smooth" });
  }),
);

// ── header ───────────────────────────────────────────────────
const header = $(".site-header")!;
const tone = header.dataset.tone;
let lastY = 0;
const onScroll = (y: number) => {
  const solid = y > 40;
  header.classList.toggle("is-solid", solid);
  if (!solid && tone !== "light") header.classList.remove("is-light");
  const goingDown = y > lastY && y > 400;
  header.classList.toggle("is-hidden", goingDown && !root.classList.contains("menu-open"));
  lastY = y;
  $(".wa-float")?.classList.toggle("show", y > window.innerHeight * 0.6);
};
if (lenis) lenis.on("scroll", ({ scroll }: { scroll: number }) => onScroll(scroll));
else addEventListener("scroll", () => onScroll(scrollY), { passive: true });
onScroll(scrollY);

// mobile menu
const menuBtn = $(".menu-btn");
const menu = $("#mobile-menu");
menuBtn?.addEventListener("click", () => {
  const open = root.classList.toggle("menu-open");
  menuBtn.setAttribute("aria-expanded", String(open));
  menu?.setAttribute("aria-hidden", String(!open));
  open ? lenis?.stop() : lenis?.start();
  if (open) gsap.fromTo($$(".mobile-menu nav a"), { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.06, duration: 1, ease: "expo.out", delay: 0.25 });
});
$$(".mobile-menu a").forEach((a) => a.addEventListener("click", () => { root.classList.remove("menu-open"); lenis?.start(); }));

// ── text splitting ───────────────────────────────────────────
function splitHeadings() {
  $$("[data-split]").forEach((el) => {
    if (reduce) { el.style.visibility = "visible"; return; }
    const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "sl" });
    gsap.set(split.lines, { yPercent: 105 });
    (el as any).__lines = split.lines;
    el.style.visibility = "visible";
  });
}

function animateIn(el: HTMLElement, delay = 0) {
  const lines = (el as any).__lines as HTMLElement[] | undefined;
  if (lines) gsap.to(lines, { yPercent: 0, duration: 1.35, ease: "expo.out", stagger: 0.09, delay });
}

// ── reveal on scroll ─────────────────────────────────────────
function setupReveals() {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement;
      el.classList.add("is-in");
      if (el.hasAttribute("data-split")) animateIn(el);
      io.unobserve(el);
    }),
    { rootMargin: "0px 0px -12% 0px" },
  );
  $$("[data-reveal], .img-reveal").forEach((el) => io.observe(el));
  // headings inside heroes animate on ready; others when visible
  $$("[data-split]").forEach((el) => { if (!el.closest("[data-hero]")) io.observe(el); });
}

// ── parallax ─────────────────────────────────────────────────
function setupParallax() {
  if (reduce) return;
  $$("[data-parallax] img, .media.parallax img").forEach((img) => {
    gsap.fromTo(img, { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: img.closest("[data-parallax], .media") || img, start: "top bottom", end: "bottom top", scrub: true } });
  });
  $$("[data-parallax-hero] img").forEach((img) => {
    gsap.to(img, { yPercent: 12, ease: "none", scrollTrigger: { trigger: img.closest("[data-hero]") || img, start: "top top", end: "bottom top", scrub: true } });
  });
  $$("[data-speed]").forEach((el) => {
    const s = parseFloat(el.dataset.speed || "0");
    gsap.to(el, { y: () => s * 100, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
  });
}

// ── words that light up as you read ──────────────────────────
function setupScrubText() {
  $$("[data-scrub-words]").forEach((el) => {
    const split = SplitText.create(el, { type: "words" });
    gsap.set(split.words, { opacity: 0.16 });
    gsap.to(split.words, { opacity: 1, stagger: 0.12, ease: "none", scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 45%", scrub: true } });
  });
}

// ── counters ─────────────────────────────────────────────────
function setupCounters() {
  $$("[data-count]").forEach((el) => {
    const to = parseFloat(el.dataset.count!);
    const obj = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: () => gsap.to(obj, { v: to, duration: 2.2, ease: "power3.out", onUpdate: () => (el.textContent = Math.round(obj.v).toString()) }) });
  });
}

// ── line-draw (process timeline) ─────────────────────────────
function setupLines() {
  $$("[data-draw-line]").forEach((el) => {
    gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, ease: "none", transformOrigin: "top", scrollTrigger: { trigger: el.parentElement!, start: "top 70%", end: "bottom 70%", scrub: true } });
  });
}

// ── service list hover preview ───────────────────────────────
function setupServicePreview() {
  if (!fine) return;
  const prev = $(".svc-preview");
  if (!prev) return;
  const img = prev.querySelector("img")!;
  const xTo = gsap.quickTo(prev, "x", { duration: 0.6, ease: "power3" });
  const yTo = gsap.quickTo(prev, "y", { duration: 0.6, ease: "power3" });
  addEventListener("mousemove", (e) => { xTo(e.clientX); yTo(e.clientY); });
  $$<HTMLElement>(".svc-row[data-img]").forEach((row) => {
    row.addEventListener("mouseenter", () => { img.src = row.dataset.img!; prev.classList.add("on"); });
    row.addEventListener("mouseleave", () => prev.classList.remove("on"));
  });
}

// ── cursor ───────────────────────────────────────────────────
function setupCursor() {
  if (!fine || reduce) return;
  root.classList.add("has-cursor");
  const c = $(".cursor")!;
  const xTo = gsap.quickTo(c, "x", { duration: 0.35, ease: "power3" });
  const yTo = gsap.quickTo(c, "y", { duration: 0.35, ease: "power3" });
  addEventListener("mousemove", (e) => { xTo(e.clientX); yTo(e.clientY); });
  document.addEventListener("mouseover", (e) => {
    const t = e.target as HTMLElement;
    const view = t.closest("[data-cursor='view']");
    const link = t.closest("a, button, summary, select, input, textarea");
    c.classList.toggle("is-view", !!view);
    c.classList.toggle("is-link", !view && !!link);
    const txt = view?.getAttribute("data-cursor-text");
    c.querySelector(".txt")!.textContent = txt || "VIEW";
  });
}

// ── magnetic buttons ─────────────────────────────────────────
function setupMagnetic() {
  if (!fine || reduce) return;
  $$("[data-magnetic]").forEach((el) => {
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1,0.4)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1,0.4)" });
    el.addEventListener("mousemove", (e) => { const r = el.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.3); yTo((e.clientY - r.top - r.height / 2) * 0.3); });
    el.addEventListener("mouseleave", () => { xTo(0); yTo(0); });
  });
}

// ── WhatsApp lead form ───────────────────────────────────────
function setupForms() {
  $$<HTMLFormElement>("[data-wa-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const name = String(d.get("name") || "").trim();
      const phone = String(d.get("phone") || "").trim();
      const err = form.querySelector<HTMLElement>(".c-err")!;
      if (!name || !phone) { err.hidden = false; return; }
      err.hidden = true;
      const lines = [
        "Hello TABASSAM, I would like to book a site visit.",
        "",
        `Name: ${name}`,
        `Phone: ${phone}`,
        d.get("service") ? `Service: ${d.get("service")}` : "",
        d.get("area") ? `Area: ${d.get("area")}` : "",
        d.get("message") ? `Details: ${d.get("message")}` : "",
      ].filter((l, i) => l || i === 1);
      const url = `https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(lines.join("\n"))}`;
      (window as any).gtag?.("event", "generate_lead", { method: "whatsapp_form" });
      (window as any).fbq?.("track", "Lead");
      window.open(url, "_blank", "noopener");
    });
  });
  // track every WhatsApp / phone click (works once GA4 / Meta Pixel are added)
  document.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement).closest("a");
    if (!a) return;
    if (a.href.includes("wa.me")) { (window as any).gtag?.("event", "whatsapp_click"); (window as any).fbq?.("track", "Contact"); }
    if (a.href.startsWith("tel:")) { (window as any).gtag?.("event", "phone_click"); (window as any).fbq?.("track", "Contact"); }
  });
}

// ── 3D modules: loaded only on pages that need them ──────────
function setup3D() {
  const hero = $("[data-hero3d]");
  if (hero) import("./hero3d").then((m) => m.initHero3D(hero, { reduce }));
  const anatomy = $("[data-anatomy]");
  if (anatomy && !reduce) {
    // the pin is created now (not when the 3D loads) so every trigger below it is measured correctly
    const state = ((anatomy as any).__an = { p: 0 });
    const bar = anatomy.querySelector<HTMLElement>("[data-an-progress]");
    ScrollTrigger.create({
      trigger: anatomy, start: "top top", end: () => `+=${innerHeight * (innerWidth < 760 ? 3 : 3.6)}`,
      pin: true, scrub: true, invalidateOnRefresh: true, anticipatePin: 1,
      onUpdate: (st) => { state.p = st.progress; if (bar) bar.style.transform = `scaleY(${st.progress})`; },
    });
  } else if (anatomy) (anatomy as any).__an = { p: 0 };
  if (anatomy) {
    const io = new IntersectionObserver((en) => {
      if (en[0].isIntersecting) { io.disconnect(); import("./anatomy3d").then((m) => m.initAnatomy(anatomy, { reduce })); }
    }, { rootMargin: "600px 0px" });
    io.observe(anatomy);
  }
  const pin = $("[data-hscroll]");
  if (pin && !reduce) setupHScroll(pin);
}

// ── horizontal scroll gallery ────────────────────────────────
function setupHScroll(section: HTMLElement) {
  const track = section.querySelector<HTMLElement>("[data-htrack]")!;
  const mm = gsap.matchMedia();
  mm.add("(min-width: 900px)", () => {
    const dist = () => track.scrollWidth - window.innerWidth;
    gsap.to(track, {
      x: () => -dist(),
      ease: "none",
      scrollTrigger: { trigger: section, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 },
    });
    const bar = section.querySelector<HTMLElement>("[data-hprogress]");
    if (bar) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: section, start: "top top", end: () => `+=${dist()}`, scrub: true } });
  });
}

// ── preloader → ready ────────────────────────────────────────
function ready() {
  root.classList.add("is-ready");
  $$("[data-hero] [data-split]").forEach((el, i) => animateIn(el as HTMLElement, 0.1 + i * 0.1));
  $$("[data-hero] [data-reveal]").forEach((el) => el.classList.add("is-in"));
  document.dispatchEvent(new CustomEvent("tb:ready"));
}

function runPreloader() {
  const pl = $(".preloader");
  if (!pl || root.classList.contains("no-preload") || reduce) { pl?.remove(); ready(); return; }
  try { sessionStorage.setItem("tb-seen", "1"); } catch {}
  lenis?.stop();
  const year = pl.querySelector(".pl-year")!;
  const obj = { y: 2006 };
  const now = new Date().getFullYear();
  const tl = gsap.timeline({ onComplete: () => { pl.remove(); lenis?.start(); } });
  tl.from(pl.querySelectorAll(".m-accent"), { opacity: 0, duration: 0.8, ease: "power2.out" })
    .from(pl.querySelectorAll(".m-letter"), { opacity: 0, yPercent: 8, duration: 0.9, stagger: 0.12, ease: "expo.out" }, "<0.1")
    .to(pl.querySelector(".pl-line i"), { scaleX: 1, duration: 1.3, ease: "power2.inOut" }, "<")
    .to(obj, { y: now, duration: 1.3, ease: "power2.inOut", onUpdate: () => (year.textContent = String(Math.round(obj.y))) }, "<")
    .to(pl.querySelector(".pl-inner"), { opacity: 0, y: -20, duration: 0.5, ease: "power2.in" }, "+=0.15")
    .to(pl, { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "expo.inOut", onStart: ready }, "-=0.1");
}

// ── boot ─────────────────────────────────────────────────────
document.fonts.ready.then(() => {
  splitHeadings();
  setupReveals();
  setupParallax();
  setupScrubText();
  setupCounters();
  setupLines();
  setupServicePreview();
  setupCursor();
  setupMagnetic();
  setupForms();
  setup3D();
  runPreloader();
  ScrollTrigger.refresh();
});
