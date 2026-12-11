// ════════════════════════════════════════════════════════════
//  HERO 3D — a villa living room with a three-tier gypsum ceiling.
//  Cove light is computed in the shader from a rounded-rectangle
//  distance field, so it is soft, exact and cheap on any device.
//  The brand moment: lights OFF → the coves switch on, tier by tier.
// ════════════════════════════════════════════════════════════
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { Reflector } from "three/addons/objects/Reflector.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Opts = { reduce: boolean };

// room dimensions (metres)
const W = 13, D = 17, H = 3.7;
const ROOM_Z = -3.5; // room centre on z
const WARM = new THREE.Color(1.0, 0.7, 0.4);

// ceiling tiers: each hole is a rounded rectangle (half-width, half-depth, radius) at height y
const TIERS = [
  { y: 3.0, hw: 4.6, hd: 5.0, r: 1.5 },
  { y: 3.2, hw: 3.6, hd: 4.0, r: 1.15 },
  { y: 3.38, hw: 2.6, hd: 3.0, r: 0.85 },
];
const TOP_Y = 3.54;
const OVERLAP = 0.42; // how far a tier extends past the cove of the tier below

function rr(hw: number, hd: number, r: number, cz = 0) {
  const s = new THREE.Shape();
  const x0 = -hw, x1 = hw, y0 = cz - hd, y1 = cz + hd;
  s.moveTo(x0 + r, y0);
  s.lineTo(x1 - r, y0); s.quadraticCurveTo(x1, y0, x1, y0 + r);
  s.lineTo(x1, y1 - r); s.quadraticCurveTo(x1, y1, x1 - r, y1);
  s.lineTo(x0 + r, y1); s.quadraticCurveTo(x0, y1, x0, y1 - r);
  s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0);
  return s;
}
function rrPath(hw: number, hd: number, r: number, cz = 0) {
  const p = new THREE.Path();
  const s = rr(hw, hd, r, cz);
  p.curves = s.curves; // same outline, used as a hole
  return p;
}

// ── shader patch: soft cove glow from a rounded-rect SDF ──────
const GLOW_CHUNK = /* glsl */ `
  float sdRR(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q,0.0)) + min(max(q.x,q.y),0.0) - r; }
`;
function coveMaterial(base: THREE.Color, coves: { hw: number; hd: number; r: number; u: { value: number } }[], wallWash = 0) {
  const m = new THREE.MeshStandardMaterial({ color: base, roughness: 0.92, metalness: 0, side: THREE.DoubleSide });
  const uniforms: Record<string, { value: unknown }> = { uWarm: { value: WARM }, uWash: { value: 0 }, uWashAmt: { value: wallWash } };
  coves.forEach((c, i) => {
    uniforms[`uB${i}`] = { value: new THREE.Vector3(c.hw, c.hd, c.r) };
    uniforms[`uI${i}`] = c.u;
  });
  (m as any).userData.uniforms = uniforms;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vWPos;")
      .replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvWPos = (modelMatrix * vec4(transformed,1.0)).xyz;");
    let decl = "uniform vec3 uWarm; uniform float uWash; uniform float uWashAmt; varying vec3 vWPos;\n" + GLOW_CHUNK;
    let body = "vec3 glow = vec3(0.0); vec2 pp = vec2(vWPos.x, vWPos.z - (" + ROOM_Z.toFixed(2) + "));\n";
    coves.forEach((_, i) => {
      decl += `uniform vec3 uB${i}; uniform float uI${i};\n`;
      body += `{ float d = max(0.0, -sdRR(pp, uB${i}.xy, uB${i}.z)); glow += uWarm * uI${i} * (2.6*exp(-d/0.34) + 0.6*exp(-d/1.6)); }\n`;
    });
    body += "glow += uWarm * uWash * uWashAmt * smoothstep(1.2, 3.0, vWPos.y);\n";
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\n" + decl)
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n" + body + "totalEmissiveRadiance += glow;");
  };
  return m;
}

export function initHero3D(host: HTMLElement, { reduce }: Opts) {
  const canvas = document.createElement("canvas");
  canvas.className = "hero3d-canvas";
  canvas.setAttribute("aria-hidden", "true");
  host.appendChild(canvas);

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  } catch {
    canvas.remove();
    return;
  }
  const mobile = window.innerWidth < 760;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.4 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x05101f);
  scene.fog = new THREE.Fog(0x05101f, 14, 30);

  const camera = new THREE.PerspectiveCamera(mobile ? 62 : 46, 1, 0.1, 60);
  const camBase = new THREE.Vector3(-2.4, 1.35, 4.3);
  const lookBase = new THREE.Vector3(1.4, 2.55, -5.5);
  if (mobile) { camBase.set(-0.6, 1.3, 4.6); lookBase.set(0.6, 2.7, -5); }

  // ── state that animates ─────────────────────────────────────
  const cove = TIERS.map(() => ({ value: 0 }));
  const S = { wash: 0, pendant: 0, fill: 0, down: 0 };

  // ── materials ───────────────────────────────────────────────
  const plaster = new THREE.Color(0xe9e3d8);
  const wallCol = new THREE.Color(0xd9d2c5);
  const darkWall = new THREE.Color(0x1d2738);

  // ── ceiling ─────────────────────────────────────────────────
  const ceiling = new THREE.Group();
  const addPanel = (shape: THREE.Shape, y: number, mat: THREE.Material, thick = 0.06) => {
    const g = new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: false, curveSegments: 24 });
    g.rotateX(Math.PI / 2);
    const mesh = new THREE.Mesh(g, mat);
    mesh.position.set(0, y + thick, ROOM_Z);
    ceiling.add(mesh);
    return mesh;
  };
  // tier 0: full room perimeter with the first hole
  {
    const s = new THREE.Shape();
    s.moveTo(-W / 2, -D / 2); s.lineTo(W / 2, -D / 2); s.lineTo(W / 2, D / 2); s.lineTo(-W / 2, D / 2); s.lineTo(-W / 2, -D / 2);
    const t = TIERS[0];
    s.holes.push(rrPath(t.hw, t.hd, t.r));
    addPanel(s, t.y, coveMaterial(plaster, []));
  }
  // tiers 1..n: each lit by the cove of the tier below
  for (let i = 1; i < TIERS.length; i++) {
    const below = TIERS[i - 1], t = TIERS[i];
    const s = rr(below.hw + OVERLAP, below.hd + OVERLAP, below.r + OVERLAP);
    s.holes.push(rrPath(t.hw, t.hd, t.r));
    addPanel(s, t.y, coveMaterial(plaster, [{ ...below, u: cove[i - 1] }]));
  }
  // top field, lit by the last cove
  {
    const last = TIERS[TIERS.length - 1];
    addPanel(rr(last.hw + OVERLAP, last.hd + OVERLAP, last.r + OVERLAP), TOP_Y, coveMaterial(plaster, [{ ...last, u: cove[TIERS.length - 1] }]));
  }
  // LED strips (only their glow is seen; bloom does the rest)
  TIERS.forEach((t, i) => {
    const s = rr(t.hw + 0.06, t.hd + 0.06, t.r + 0.06);
    s.holes.push(rrPath(t.hw + 0.02, t.hd + 0.02, t.r + 0.02));
    const mat = new THREE.MeshBasicMaterial({ color: WARM.clone().multiplyScalar(0), toneMapped: false });
    const g = new THREE.ShapeGeometry(s, 24); g.rotateX(Math.PI / 2);
    const m = new THREE.Mesh(g, mat);
    m.position.set(0, t.y + 0.075, ROOM_Z);
    m.onBeforeRender = () => mat.color.copy(WARM).multiplyScalar(cove[i].value * 3.2);
    ceiling.add(m);
  });
  // recessed downlights in the perimeter tier
  const downMat = new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
  const downGeo = new THREE.CircleGeometry(0.055, 20); downGeo.rotateX(Math.PI / 2);
  const t0 = TIERS[0];
  for (let k = 0; k < 5; k++) {
    for (const side of [-1, 1]) {
      const m = new THREE.Mesh(downGeo, downMat);
      m.position.set(side * (t0.hw + 0.85), t0.y - 0.001, ROOM_Z - t0.hd + 0.8 + k * ((t0.hd * 2 - 1.6) / 4));
      ceiling.add(m);
    }
  }
  scene.add(ceiling);

  // ── walls ───────────────────────────────────────────────────
  const wallMat = coveMaterial(wallCol, [], 0.55);
  const darkMat = coveMaterial(darkWall, [], 0.25);
  const wall = (w: number, h: number, mat: THREE.Material, pos: THREE.Vector3, ry: number) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.copy(pos); m.rotation.y = ry; scene.add(m); return m;
  };
  wall(W, H, wallMat, new THREE.Vector3(0, H / 2, ROOM_Z - D / 2), 0); // back
  wall(D, H, darkMat, new THREE.Vector3(-W / 2, H / 2, ROOM_Z), Math.PI / 2); // left (dark plaster)
  wall(W, H, wallMat, new THREE.Vector3(0, H / 2, ROOM_Z + D / 2), Math.PI); // front (behind camera)

  // glazing on the right: night garden
  {
    const glassMat = new THREE.ShaderMaterial({
      uniforms: { uT: { value: 0 } },
      vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
      fragmentShader: `varying vec2 vUv; uniform float uT;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
        void main(){
          vec3 top = vec3(0.05,0.10,0.24), hor = vec3(0.22,0.28,0.45), low = vec3(0.02,0.04,0.06);
          float y = vUv.y;
          vec3 c = mix(hor, top, smoothstep(0.35, 1.0, y));
          // hedge line + palm silhouettes
          float hedge = 0.2 + 0.012*sin(vUv.x*80.0) + 0.008*sin(vUv.x*31.0);
          float sil = step(y, hedge);
          for (int i = 0; i < 6; i++) {
            float fi = float(i);
            float px = 0.08 + fi*0.17 + 0.03*sin(fi*7.1);
            float top = 0.62 + 0.12*fract(sin(fi*12.3)*43.1);
            float lean = 0.04*sin(fi*3.7);
            float tx = px + lean*(y/top);
            sil = max(sil, step(abs(vUv.x - tx), 0.004 + 0.002*(1.0-y)) * step(y, top));
            vec2 q = vec2((vUv.x - (px+lean))*2.2, y - top);
            float a = atan(q.y, q.x); float r = length(q);
            float fr = 0.09*(0.55 + 0.45*abs(sin(a*4.0)));
            sil = max(sil, step(r, fr) * step(-0.05, q.y + 0.02*cos(q.x*30.0)));
          }
          c = mix(c, low, sil);
          // garden lights
          vec2 g = vec2(vUv.x*40.0, (y-0.12)*40.0);
          vec2 id = floor(g); vec2 f = fract(g)-0.5;
          float on = step(0.86, h(id)) * step(y, 0.26) * step(0.05, y);
          c += vec3(1.0,0.7,0.4) * on * smoothstep(0.25, 0.0, length(f)) * 1.6;
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`,
    });
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(D, H), glassMat);
    glass.position.set(W / 2, H / 2, ROOM_Z); glass.rotation.y = -Math.PI / 2;
    scene.add(glass);
    // mullions
    const mul = new THREE.MeshStandardMaterial({ color: 0x14161b, roughness: 0.5, metalness: 0.6 });
    for (let i = 0; i <= 5; i++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.06, H, 0.07), mul);
      b.position.set(W / 2 - 0.03, H / 2, ROOM_Z - D / 2 + (i * D) / 5);
      scene.add(b);
    }
    const tr = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, D), mul);
    tr.position.set(W / 2 - 0.03, 2.45, ROOM_Z); scene.add(tr);
  }

  // ── floor: polished stone = reflector under a translucent stone layer ──
  const reflector = new Reflector(new THREE.PlaneGeometry(W, D), {
    textureWidth: Math.round(window.innerWidth * (mobile ? 0.5 : 0.75)),
    textureHeight: Math.round(window.innerHeight * (mobile ? 0.5 : 0.75)),
    color: 0x8f8a82,
    clipBias: 0.003,
  });
  reflector.rotation.x = -Math.PI / 2;
  reflector.position.set(0, -0.002, ROOM_Z);
  scene.add(reflector);
  const stoneTex = makeStoneTexture();
  const floorMat = new THREE.MeshStandardMaterial({ map: stoneTex, color: 0xd8d2c6, roughness: 0.6, transparent: true, opacity: 0.8 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, D), floorMat);
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, ROOM_Z);
  scene.add(floor);

  // ── furniture (clay-model style) ────────────────────────────
  const fabric = new THREE.MeshStandardMaterial({ color: 0xe8e0d2, roughness: 0.95 });
  const walnut = new THREE.MeshStandardMaterial({ color: 0x4a2f1d, roughness: 0.55 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xc8a75a, roughness: 0.3, metalness: 1 });
  const rug = new THREE.MeshStandardMaterial({ color: 0xbdb3a2, roughness: 1 });
  const box = (w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number, r = 0.08) => {
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), m);
    mesh.position.set(x, y, z); scene.add(mesh); return mesh;
  };
  const cz = ROOM_Z - 0.6;
  // rug
  const rugM = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 3.8), rug); rugM.rotation.x = -Math.PI / 2; rugM.position.set(0.5, 0.008, cz); scene.add(rugM);
  // sofa (facing the window side)
  box(3.2, 0.42, 1.0, fabric, 0.4, 0.25, cz + 1.35);
  box(3.2, 0.5, 0.26, fabric, 0.4, 0.62, cz + 1.75, 0.1);
  box(0.28, 0.32, 1.0, fabric, -1.06, 0.58, cz + 1.35, 0.1);
  box(0.28, 0.32, 1.0, fabric, 1.86, 0.58, cz + 1.35, 0.1);
  // armchairs
  for (const [x, z, ry] of [[-1.1, cz - 1.3, 0.5], [1.9, cz - 1.4, -0.5]] as const) {
    const g = new THREE.Group();
    const seat = new THREE.Mesh(new RoundedBoxGeometry(0.95, 0.4, 0.9, 3, 0.14), fabric); seat.position.y = 0.26; g.add(seat);
    const back = new THREE.Mesh(new RoundedBoxGeometry(0.95, 0.5, 0.24, 3, 0.11), fabric); back.position.set(0, 0.6, -0.36); g.add(back);
    g.position.set(x, 0, z); g.rotation.y = ry + Math.PI; scene.add(g);
  }
  // coffee table
  box(1.5, 0.09, 0.85, walnut, 0.45, 0.36, cz, 0.03);
  box(1.1, 0.3, 0.5, walnut, 0.45, 0.16, cz, 0.03);
  // joinery wall at the back
  box(4.2, 2.3, 0.45, walnut, -1.4, 1.15, ROOM_Z - D / 2 + 0.25, 0.02);
  const niche = new THREE.MeshStandardMaterial({ color: 0x1e140d, roughness: 0.8 });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) box(0.9, 0.5, 0.1, niche, -2.6 + c * 2.4, 0.55 + r * 0.62, ROOM_Z - D / 2 + 0.44, 0.01);
  // pendant
  const pendant = new THREE.Group();
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 1.3, 6), brass); rod.position.y = 0.65; pendant.add(rod);
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.56, 0.05, 48), new THREE.MeshStandardMaterial({ color: 0xf2ede4, roughness: 0.7 }));
  pendant.add(shade);
  const diffMat = new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
  const diff = new THREE.Mesh(new THREE.CircleGeometry(0.5, 48), diffMat); diff.rotation.x = Math.PI / 2; diff.position.y = -0.027; pendant.add(diff);
  pendant.position.set(0.45, TOP_Y - 1.32, cz);
  scene.add(pendant);

  // ── lights ──────────────────────────────────────────────────
  const hemi = new THREE.HemisphereLight(0x45598a, 0x1a1712, 0.7);
  scene.add(hemi);
  const moon = new THREE.DirectionalLight(0x7d95c9, 0.35);
  moon.position.set(10, 4, ROOM_Z); scene.add(moon);
  // downlights from the perimeter tier: light the room, never the ceiling
  const fills = [
    [-5.4, ROOM_Z + 1.5], [-5.4, ROOM_Z - 3.5], [0.4, ROOM_Z - 6.2], [-3.4, ROOM_Z - 6.6], [3.8, ROOM_Z - 5.0], [3.6, ROOM_Z + 2.4],
  ].map(([x, z]) => {
    const l = new THREE.SpotLight(0xffc98d, 0, 0, 0.85, 1, 2);
    l.position.set(x, 2.95, z);
    l.target.position.set(x, 0, z);
    scene.add(l, l.target);
    return l;
  });
  const pendLight = new THREE.PointLight(0xffd6a3, 0, 0, 2); pendLight.position.set(0.45, TOP_Y - 1.45, cz); scene.add(pendLight);

  // ── post-processing ─────────────────────────────────────────
  const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: mobile ? 0 : 4 });
  const composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.5, 0.5, 0.9);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  // ── apply animated state each frame ─────────────────────────
  const apply = () => {
    [wallMat, darkMat].forEach((m) => { const u = (m as any).userData.uniforms; if (u) u.uWash.value = S.wash; });
    fills.forEach((l) => (l.intensity = S.fill * 80));
    pendLight.intensity = S.pendant * 9;
    diffMat.color.setRGB(1.0, 0.82, 0.6).multiplyScalar(S.pendant * 2.2);
    downMat.color.setRGB(1.0, 0.85, 0.65).multiplyScalar(S.down * 2.5);
    hemi.intensity = 0.7 + S.fill * 0.5;
  };

  // ── sizing ──────────────────────────────────────────────────
  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.fov = w / h < 0.8 ? 64 : 46;
    camera.updateProjectionMatrix();
  };
  resize();
  new ResizeObserver(resize).observe(host);

  // ── pointer parallax + scroll dolly ─────────────────────────
  const ptr = { x: 0, y: 0, sx: 0, sy: 0 };
  addEventListener("pointermove", (e) => { ptr.x = (e.clientX / innerWidth) * 2 - 1; ptr.y = (e.clientY / innerHeight) * 2 - 1; }, { passive: true });
  const scrollP = { v: 0 };
  ScrollTrigger.create({ trigger: host, start: "top top", end: "bottom top", scrub: true, onUpdate: (st) => (scrollP.v = st.progress) });
  const intro = { v: reduce ? 1 : 0 };

  const look = new THREE.Vector3();
  const tick = () => {
    ptr.sx += (ptr.x - ptr.sx) * 0.04;
    ptr.sy += (ptr.y - ptr.sy) * 0.04;
    const p = scrollP.v, k = 1 - Math.pow(1 - intro.v, 3);
    camera.position.set(
      camBase.x + ptr.sx * 0.5 + (1 - k) * -0.6,
      camBase.y - ptr.sy * 0.18 + p * 0.5 + (1 - k) * -0.25,
      camBase.z - p * 2.6 + (1 - k) * 1.6,
    );
    look.set(lookBase.x + ptr.sx * 0.35, lookBase.y - ptr.sy * 0.1 + p * 0.9, lookBase.z);
    camera.lookAt(look);
    apply();
    composer.render();
  };

  // render only while visible
  let running = false, visible = true;
  const loop = () => { if (!running) return; tick(); requestAnimationFrame(loop); };
  const start = () => { if (!running && visible && !document.hidden) { running = true; requestAnimationFrame(loop); } };
  const stop = () => { running = false; };
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; visible ? start() : stop(); }).observe(host);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

  // first frame, then fade the canvas in over the fallback photo
  tick();
  host.classList.add("is-live");
  start();

  // ── the switch ──────────────────────────────────────────────
  let on = false;
  const btn = host.closest("[data-hero]")?.querySelector<HTMLButtonElement>("[data-light-switch]");
  const setLights = (state: boolean, fast = false) => {
    on = state;
    btn?.setAttribute("aria-pressed", String(state));
    btn?.classList.toggle("is-on", state);
    const d = fast ? 0.01 : 1;
    gsap.killTweensOf([S, ...cove]);
    if (state) {
      const tl = gsap.timeline();
      tl.to(S, { down: 1, duration: 0.5 * d, ease: "power2.out" }, 0);
      cove.forEach((c, i) => tl.to(c, { value: 1, duration: 1.4 * d, ease: "power2.inOut" }, (0.25 + i * 0.45) * d));
      tl.to(S, { wash: 1, fill: 1, duration: 1.6 * d, ease: "power2.inOut" }, 0.4 * d);
      tl.to(S, { pendant: 1, duration: 1.0 * d, ease: "power2.out" }, 1.5 * d);
    } else {
      const tl = gsap.timeline();
      tl.to([...cove].reverse(), { value: 0, duration: 0.6 * d, stagger: 0.12 * d, ease: "power2.in" }, 0);
      tl.to(S, { wash: 0, fill: 0, pendant: 0, down: 0, duration: 0.7 * d, ease: "power2.in" }, 0);
    }
  };
  btn?.addEventListener("click", () => setLights(!on));

  const begin = () => {
    gsap.to(intro, { v: 1, duration: reduce ? 0.01 : 3.2, ease: "power3.out" });
    setTimeout(() => setLights(true, reduce), reduce ? 0 : 700);
  };
  if (document.documentElement.classList.contains("is-ready")) begin();
  else document.addEventListener("tb:ready", begin, { once: true });
}

// procedural marble: soft warm base + faint veins (no external image)
function makeStoneTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  const g = c.getContext("2d")!;
  g.fillStyle = "#e9e4da"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 26; i++) {
    g.strokeStyle = `rgba(150,140,125,${0.05 + Math.random() * 0.12})`;
    g.lineWidth = 0.6 + Math.random() * 1.8;
    g.beginPath();
    let x = Math.random() * 1024, y = Math.random() * 1024;
    g.moveTo(x, y);
    for (let k = 0; k < 14; k++) { x += (Math.random() - 0.3) * 120; y += (Math.random() - 0.5) * 90; g.lineTo(x, y); }
    g.stroke();
  }
  // tile joints
  g.strokeStyle = "rgba(120,110,95,0.25)"; g.lineWidth = 1.2;
  for (let k = 0; k <= 4; k++) { g.beginPath(); g.moveTo(k * 256, 0); g.lineTo(k * 256, 1024); g.stroke(); g.beginPath(); g.moveTo(0, k * 256); g.lineTo(1024, k * 256); g.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 3.5);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
