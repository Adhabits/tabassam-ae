// ════════════════════════════════════════════════════════════
//  ANATOMY OF A CEILING — exploded 3D section, driven by scroll.
//  Seen from below, the way a client actually sees a ceiling.
// ════════════════════════════════════════════════════════════
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const LX = 3.4, LZ = 2.2; // section footprint

export function initAnatomy(section: HTMLElement, { reduce }: { reduce: boolean }) {
  const host = section.querySelector<HTMLElement>("[data-anatomy-stage]")!;
  const items = Array.from(section.querySelectorAll<HTMLElement>("[data-layer]"));
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  host.appendChild(canvas);

  let renderer: THREE.WebGLRenderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true }); } catch { canvas.remove(); return; }
  const mobile = innerWidth < 760;
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.4 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);

  scene.add(new THREE.HemisphereLight(0xe8eefa, 0x3a2f22, 2.4));
  const key = new THREE.DirectionalLight(0xfff4e6, 2.6); key.position.set(4, -4, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0xc8a75a, 0.8); rim.position.set(-5, 2, -3); scene.add(rim);

  const metal = new THREE.MeshStandardMaterial({ color: 0xaeb4bb, roughness: 0.35, metalness: 0.85 });
  const concrete = new THREE.MeshStandardMaterial({ color: 0x5d5c59, roughness: 1 });
  const boardMat = new THREE.MeshStandardMaterial({ color: 0xc9cbc4, roughness: 0.95, side: THREE.DoubleSide });
  const tapeMat = new THREE.MeshStandardMaterial({ color: 0xe9e2cf, roughness: 1, side: THREE.DoubleSide });
  const ledMat = new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
  const glowU = { value: 0 };
  // upper board receives the cove glow (gradient from the LED edge)
  const upperMat = boardMat.clone();
  upperMat.onBeforeCompile = (sh) => {
    sh.uniforms.uGlow = glowU;
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vP;").replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvP = (modelMatrix*vec4(transformed,1.0)).xyz;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform float uGlow; varying vec3 vP;")
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\nfloat dd = max(0.0, 0.62 - vP.z); totalEmissiveRadiance += vec3(1.0,0.68,0.38) * uGlow * (4.0*exp(-dd/0.3) + 0.8*exp(-dd/1.1));");
  };

  // layers: [group, assembled y, exploded y]
  const layers: { g: THREE.Group; y0: number; y1: number }[] = [];
  const L = (y0: number, y1: number) => { const g = new THREE.Group(); g.position.y = y0; scene.add(g); layers.push({ g, y0, y1 }); return g; };

  // 01 slab
  { const g = L(0.62, 2.4); const m = new THREE.Mesh(new RoundedBoxGeometry(LX, 0.22, LZ, 2, 0.02), concrete); m.position.y = 0.11; g.add(m); }
  // 02 hangers
  { const g = L(0.34, 1.75); const geo = new THREE.CylinderGeometry(0.008, 0.008, 0.28, 8);
    for (const x of [-1.2, 0, 1.2]) for (const z of [-0.6, 0.45]) { const m = new THREE.Mesh(geo, metal); m.position.set(x, 0.14, z); g.add(m);
      const clip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 0.03), metal); clip.position.set(x, 0, z); g.add(clip); } }
  // 03 main channels (along x)
  { const g = L(0.3, 1.2); for (const z of [-0.6, 0.45]) { const m = new THREE.Mesh(new THREE.BoxGeometry(LX - 0.2, 0.04, 0.03), metal); m.position.set(0, 0, z); g.add(m); } }
  // 04 furring channels (along z)
  { const g = L(0.26, 0.7); for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.025, LZ - 0.15), metal); m.position.set(-LX / 2 + 0.15 + i * ((LX - 0.3) / 8), 0, 0); g.add(m); } }
  // 05 gypsum board: upper field + a lower stepped band at the front (the cove)
  let lowerBoard: THREE.Mesh, fascia: THREE.Mesh, upper: THREE.Mesh;
  { const g = L(0.24, 0.2);
    upper = new THREE.Mesh(new THREE.BoxGeometry(LX, 0.0125, LZ - 0.5), upperMat); upper.position.set(0, 0, -0.25); g.add(upper);
    lowerBoard = new THREE.Mesh(new THREE.BoxGeometry(LX, 0.0125, 0.62), boardMat); lowerBoard.position.set(0, -0.16, LZ / 2 - 0.31); g.add(lowerBoard);
    fascia = new THREE.Mesh(new THREE.BoxGeometry(LX, 0.16, 0.0125), boardMat); fascia.position.set(0, -0.08, LZ / 2 - 0.62); g.add(fascia);
    const lip = new THREE.Mesh(new THREE.BoxGeometry(LX, 0.07, 0.0125), boardMat); lip.position.set(0, -0.12, LZ / 2 - 0.5); g.add(lip); }
  // 06 joint tape lines
  { const g = L(0.2325, -0.3); for (const x of [-0.57, 0.57]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.06, LZ - 0.5), tapeMat); m.rotation.x = Math.PI / 2; m.position.set(x, 0, -0.25); g.add(m); } }
  // 07 LED strip sitting in the cove
  { const g = L(0.1, -0.75); const m = new THREE.Mesh(new THREE.BoxGeometry(LX - 0.1, 0.012, 0.02), ledMat); m.position.set(0, 0, LZ / 2 - 0.56); g.add(m);
    const prof = new THREE.Mesh(new THREE.BoxGeometry(LX - 0.1, 0.016, 0.03), metal); prof.position.set(0, -0.012, LZ / 2 - 0.56); g.add(prof); }

  const root = new THREE.Group();
  layers.forEach((l) => root.add(l.g));
  scene.add(root);

  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: mobile ? 0 : 4 }));
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.7, 0.5, 0.85);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  // keep the canvas transparent: clear alpha
  renderer.setClearColor(0x000000, 0);

  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false); composer.setSize(w, h);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  resize(); new ResizeObserver(resize).observe(host);

  // ── scroll state ────────────────────────────────────────────
  const st = { explode: 0, active: -1, paint: 0, led: 0, spin: 0 };
  const raw = new THREE.Color(0xc9cbc4), painted = new THREE.Color(0xf4efe6);
  const n = items.length;

  const setActive = (i: number) => {
    if (i === st.active) return;
    st.active = i;
    items.forEach((el, k) => el.classList.toggle("is-active", k === i));
  };

  // give each mesh its own material so layers can be dimmed independently
  layers.forEach((l) => l.g.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh || m.material === ledMat) return;
    const src = m.material as THREE.MeshStandardMaterial;
    const c = src.clone(); c.onBeforeCompile = src.onBeforeCompile; c.transparent = true;
    m.material = c;
  }));
  const boards = [upper, lowerBoard, fascia].map((m) => m.material as THREE.MeshStandardMaterial);
  const ITEM_TO_LAYER = [0, 1, 2, 3, 4, 5, 6, 4];

  let draw = () => {
    const e = st.explode;
    const focus = st.active < 0 ? -1 : ITEM_TO_LAYER[st.active] ?? -1;
    layers.forEach((l, i) => {
      l.g.position.y = THREE.MathUtils.lerp(l.y0, l.y1, e);
      const dim = focus < 0 || e < 0.6 ? 1 : i === focus ? 1 : 0.4;
      l.g.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined; if (m && m !== (ledMat as unknown)) m.opacity += (dim - m.opacity) * 0.25; });
    });
    boards.forEach((m) => m.color.copy(raw).lerp(painted, st.paint));
    ledMat.color.setRGB(1, 0.72, 0.42).multiplyScalar(st.led * 6);
    glowU.value = st.led;
    root.rotation.y = -0.5 + st.spin * 0.6;
    const r = 9.2 + e * 3.2;
    camera.position.set(Math.sin(0.55) * r, -2.9 - e * 0.5, Math.cos(0.55) * r);
    camera.lookAt(0, 0.35 + e * 0.85, 0);
    composer.render();
  };
  // opacity eases toward its target, so keep drawing while the section is on screen
  let live = false;
  const loop = () => { if (!live) return; draw(); requestAnimationFrame(loop); };
  new IntersectionObserver((en) => { live = en[0].isIntersecting; if (live) requestAnimationFrame(loop); }).observe(host);

  if (reduce) {
    st.explode = 0; st.active = -1; st.paint = 1; st.led = 1; draw();
    items.forEach((el) => el.classList.add("is-active"));
    return;
  }

  // progress comes from the pinned ScrollTrigger created in site.ts
  const prog = (section as any).__an as { p: number };
  const sm = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
  const fromProgress = () => {
    const p = prog.p;
    st.explode = p < 0.82 ? sm(p / 0.12) : 1 - sm((p - 0.82) / 0.1);
    st.spin = p;
    st.paint = sm((p - 0.66) / 0.08);
    st.led = sm((p - 0.9) / 0.08);
    setActive(p < 0.12 ? -1 : p > 0.9 ? n - 1 : Math.min(n - 1, Math.floor(((p - 0.12) / 0.78) * n)));
  };
  const baseDraw = draw;
  // @ts-ignore reassign to include progress mapping
  draw = () => { fromProgress(); baseDraw(); };
  draw();
}
