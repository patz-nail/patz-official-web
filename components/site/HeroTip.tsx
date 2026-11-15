"use client";

import { useEffect, useRef, useState } from "react";

// One 3D almond nail tip, gel-glossy, turning slowly and leaning toward the pointer.
// Its finish morphs through 누드 → 프렌치 → 크롬 → 오로라 → 시럽 젤 (MeshPhysicalMaterial:
// clearcoat for gel, metalness for chrome, iridescence for aurora, a smile-line map for
// french). The surface is a parametric grid, not an extrusion, so the curve shades smoothly. The pills pick a finish directly. three.js loads only in the browser; without
// WebGL a flat CSS tip stands in.

type Finish = {
  key: string;
  label: string;
  color: string;
  metalness: number;
  roughness: number;
  iridescence: number;
  french?: boolean;
};

const FINISHES: Finish[] = [
  { key: "nude", label: "누드", color: "#e9b4aa", metalness: 0, roughness: 0.28, iridescence: 0 },
  { key: "french", label: "프렌치", color: "#ffffff", metalness: 0, roughness: 0.26, iridescence: 0, french: true },
  { key: "chrome", label: "크롬", color: "#e9ebf3", metalness: 1, roughness: 0.07, iridescence: 0 },
  { key: "aurora", label: "오로라", color: "#f3dcf2", metalness: 0.2, roughness: 0.12, iridescence: 1 },
  { key: "syrup", label: "시럽 젤", color: "#e8175d", metalness: 0, roughness: 0.12, iridescence: 0 },
];
const CYCLE_MS = 2800;

export default function HeroTip({ tone = "dark", big = false }: { tone?: "dark" | "light"; big?: boolean }) {
  const mount = useRef<HTMLDivElement>(null);
  const target = useRef(0);
  const [active, setActive] = useState(0);
  const [noGL, setNoGL] = useState(false);
  const userPicked = useRef(0); // timestamp of the last pill click (pauses the auto cycle)

  // auto cycle
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      if (performance.now() - userPicked.current < 6000) return;
      setActive((k) => (k + 1) % FINISHES.length);
    }, CYCLE_MS);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    target.current = active;
  }, [active]);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (disposed) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        setNoGL(true);
        return;
      }
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
      camera.position.set(0, 0, 5.2);
      const key = new THREE.DirectionalLight(0xffffff, 1.4);
      key.position.set(2, 3, 4);
      const rim = new THREE.DirectionalLight(0xff8fb8, 1.2);
      rim.position.set(-3, -1, -2);
      scene.add(key, rim);

      // The nail is built as a dense parametric surface (u across, v along) so the
      // C-curve stays smooth: straight-ish sides, an elliptical almond tip, a rounded
      // base, curved across the width and gently arched along the length.
      const SU = 56;
      const SV = 96;
      const verts: number[] = [];
      const uvs: number[] = [];
      const idx: number[] = [];
      const halfW = (v: number) => (v < 0.42 ? 0.47 + 0.03 * (v / 0.42) : 0.5 * Math.sqrt(Math.max(0, 1 - ((v - 0.42) / 0.58) ** 2)));
      for (let j = 0; j <= SV; j++) {
        const v = j / SV;
        for (let i = 0; i <= SU; i++) {
          const u = (i / SU) * 2 - 1;
          const x = u * halfW(v);
          const y = -0.8 + 1.62 * v - 0.12 * (1 - u * u) * (1 - v) ** 3;
          const z = -0.62 * x * x - 0.1 * y * y;
          verts.push(x, y, z);
          uvs.push((u + 1) / 2, v);
        }
      }
      for (let j = 0; j < SV; j++) {
        for (let i = 0; i < SU; i++) {
          const a = j * (SU + 1) + i;
          const b = a + 1;
          const c = a + SU + 1;
          const d = c + 1;
          idx.push(a, b, d, a, d, c);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
      geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      geo.center();

      // french smile line: white free edge over a nude bed, mapped to the shape's x/y
      const cv = document.createElement("canvas");
      cv.width = 256;
      cv.height = 512;
      const c = cv.getContext("2d")!;
      c.fillStyle = "#e9b4aa";
      c.fillRect(0, 0, 256, 512);
      c.fillStyle = "#ffffff";
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(256, 0);
      c.lineTo(256, 150);
      c.quadraticCurveTo(128, 230, 0, 150);
      c.closePath();
      c.fill();
      const frenchTex = new THREE.CanvasTexture(cv);
      frenchTex.colorSpace = THREE.SRGBColorSpace;

      const mat = new THREE.MeshPhysicalMaterial({
        color: FINISHES[0].color,
        metalness: 0,
        roughness: 0.28,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        iridescence: 0,
        iridescenceIOR: 1.7,
        iridescenceThicknessRange: [120, 900],
        envMapIntensity: 1.3,
        side: THREE.DoubleSide,
      });
      const tip = new THREE.Mesh(geo, mat);
      tip.rotation.z = -0.32;
      const group = new THREE.Group();
      group.add(tip);
      scene.add(group);

      const resize = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        renderer.setSize(w, h, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      let px = 0;
      let py = 0;
      let tx = 0;
      let ty = 0;
      const section = el.closest("section") ?? el;
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      };
      section.addEventListener("pointermove", onMove as EventListener, { passive: true });

      const tmp = new THREE.Color();
      let shown = 0;
      let dip = 0;
      let raf = 0;
      let running = true;
      const t0 = performance.now();
      const frame = (now: number) => {
        const t = (now - t0) / 1000;
        const f = FINISHES[target.current];
        if (shown !== target.current) {
          shown = target.current;
          dip = 1;
        }
        // morph material toward the target finish
        if (f.key === "aurora") {
          // iridescence alone is faint under a studio env; drift the base hue pink → lilac → mint
          const h = (0.9 + 0.22 * Math.sin(t * 0.7) + 1) % 1;
          tmp.setHSL(h, 0.85, 0.68);
        } else {
          tmp.set(f.color);
        }
        mat.color.lerp(tmp, 0.08);
        mat.metalness += (f.metalness - mat.metalness) * 0.08;
        mat.roughness += (f.roughness - mat.roughness) * 0.08;
        mat.iridescence += (f.iridescence - mat.iridescence) * 0.08;
        const wantMap = f.french ? frenchTex : null;
        if (mat.map !== wantMap && dip < 0.5) {
          mat.map = wantMap;
          mat.needsUpdate = true;
        }
        dip *= 0.9;
        px += (tx - px) * 0.06;
        py += (ty - py) * 0.06;
        const s = 1 - dip * 0.05;
        group.scale.setScalar(s);
        group.rotation.y = (reduce ? 0 : Math.sin(t * 0.55) * 0.55) + px * 0.35;
        group.rotation.x = -0.18 + py * 0.25;
        group.position.y = reduce ? 0 : Math.sin(t * 0.9) * 0.04;
        renderer.render(scene, camera);
        if (running) raf = requestAnimationFrame(frame);
      };
      const io = new IntersectionObserver(([e]) => {
        running = e.isIntersecting;
        cancelAnimationFrame(raf);
        if (running) raf = requestAnimationFrame(frame);
      });
      io.observe(el);

      cleanup = () => {
        running = false;
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        section.removeEventListener("pointermove", onMove as EventListener);
        geo.dispose();
        mat.dispose();
        frenchTex.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div ref={mount} aria-hidden="true" className={big ? "relative h-[320px] w-full md:h-[500px]" : "relative h-[300px] w-full max-w-[520px] md:h-[440px]"}>
        {noGL && (
          <div className="absolute top-1/2 left-1/2 h-[200px] w-[124px] -translate-x-1/2 -translate-y-1/2 -rotate-[18deg] rounded-[50%_50%_44%_44%/62%_62%_38%_38%] bg-[linear-gradient(160deg,#fff_0%,#f2c4bb_35%,#e8175d_100%)] shadow-[inset_0_8px_20px_rgb(255_255_255/0.6)] md:h-[280px] md:w-[172px]" />
        )}
      </div>
      <div role="radiogroup" aria-label="네일 질감" className={`mt-2 inline-flex flex-wrap justify-center gap-1 rounded-full p-1 backdrop-blur-md ${tone === "light" ? "bg-brand-ink/5 ring-1 ring-brand-ink/10" : "bg-white/10 ring-1 ring-white/15"}`}>
        {FINISHES.map((f, k) => (
          <button
            key={f.key}
            type="button"
            role="radio"
            aria-checked={k === active}
            onClick={() => {
              userPicked.current = performance.now();
              setActive(k);
            }}
            className={`press h-9 rounded-full px-4 text-[13px] font-semibold transition-colors md:h-10 md:text-[14px] ${
              k === active ? (tone === "light" ? "bg-brand-ink text-white" : "bg-white text-brand-ink") : tone === "light" ? "text-iron-500 hover:text-brand-ink" : "text-white/70 hover:text-white"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}
