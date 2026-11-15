"use client";

import { useEffect, useRef } from "react";
import { buildNailGeometry } from "@/lib/nailGeometry";

// A meadow where every flower is made of five glossy nail tips (Spring by day,
// Aster by night). One shader sky with drifting clouds or stars, a fogged ground,
// instanced petals that sway, and loose petals floating past. `night` eases the
// whole scene between the two moods. Pointer moves the camera a little.

const DAY = { top: [0.2, 0.47, 0.88], hor: [0.93, 0.85, 0.92], ground: 0x9fd07a, fog: 0xe9dcea };
const NIGHT = { top: [0.02, 0.03, 0.09], hor: [0.11, 0.12, 0.29], ground: 0x1c1f45, fog: 0x1a1c48 };
const PETAL_COLORS = ["#ffd3e0", "#ffffff", "#f6c1cf", "#f2ddd7", "#e8175d", "#ffc2d6", "#efe1ff"];

export default function FieldScene({ night, className }: { night: boolean; className?: string }) {
  const mount = useRef<HTMLDivElement>(null);
  const nightRef = useRef(night);
  useEffect(() => {
    nightRef.current = night;
  }, [night]);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      if (disposed) return;
      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true });
      } catch {
        el.parentElement?.classList.add("no-gl");
        return;
      }
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.fog = new THREE.Fog(DAY.fog, 6, 34);
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 120);
      camera.position.set(0, 0.9, 6);

      // sky
      const skyU = {
        uTime: { value: 0 },
        uNight: { value: nightRef.current ? 1 : 0 },
        uTopD: { value: new THREE.Vector3(...DAY.top) },
        uHorD: { value: new THREE.Vector3(...DAY.hor) },
        uTopN: { value: new THREE.Vector3(...NIGHT.top) },
        uHorN: { value: new THREE.Vector3(...NIGHT.hor) },
      };
      const sky = new THREE.Mesh(
        new THREE.SphereGeometry(80, 32, 16),
        new THREE.ShaderMaterial({
          side: THREE.BackSide,
          depthWrite: false,
          fog: false,
          uniforms: skyU,
          vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
          fragmentShader: `
            varying vec3 vP; uniform float uTime, uNight; uniform vec3 uTopD,uHorD,uTopN,uHorN;
            float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
            float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
              return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
            float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*n(p); p*=2.03; a*=.5; } return s; }
            void main(){
              float y = clamp(vP.y, 0., 1.);
              vec3 day = mix(uHorD, uTopD, pow(y, .55));
              vec3 nig = mix(uHorN, uTopN, pow(y, .5));
              vec2 q = vP.xz / max(vP.y, .08);
              float c = smoothstep(.58, .8, fbm(q*.55 + vec2(uTime*.012, 0.)));
              day = mix(day, vec3(1.), c * smoothstep(.02, .25, vP.y) * .9);
              vec2 sp = vP.xz/(vP.y+.3)*90.;
              float st = step(.9965, h(floor(sp))) * smoothstep(.05,.4,vP.y);
              st *= .6 + .4*sin(uTime*2. + h(floor(sp))*40.);
              nig += st * vec3(1., .95, .9);
              gl_FragColor = vec4(mix(day, nig, uNight), 1.);
            }`,
        }),
      );
      scene.add(sky);

      // ground
      const ground = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), new THREE.MeshStandardMaterial({ color: DAY.ground, roughness: 1 }));
      ground.rotation.x = -Math.PI / 2;
      scene.add(ground);

      const hemi = new THREE.HemisphereLight(0xffffff, 0xffe4ec, 1.6);
      const sun = new THREE.DirectionalLight(0xfff2e6, 2.2);
      sun.position.set(-4, 6, 3);
      scene.add(hemi, sun);

      // flowers: 5 nail-tip petals around a small centre
      const petalGeo = buildNailGeometry(THREE, 14, 22, false);
      petalGeo.translate(0, 0.8, 0); // base of the nail at the origin so it hinges there
      petalGeo.scale(0.16, 0.16, 0.16);
      const petalMat = new THREE.MeshPhysicalMaterial({ roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.08, side: THREE.DoubleSide, emissive: new THREE.Color("#ff6aa0"), emissiveIntensity: 0 });
      const FLOWERS = innerWidth < 768 ? 220 : 380;
      const PETALS = 5;
      const petals = new THREE.InstancedMesh(petalGeo, petalMat, FLOWERS * PETALS);
      const centres = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 10, 8), new THREE.MeshStandardMaterial({ color: "#ffb347", emissive: new THREE.Color("#ff8a3d"), emissiveIntensity: 0 }), FLOWERS);
      const flowers: { x: number; z: number; y: number; s: number; tilt: number; spin: number; ph: number }[] = [];
      const col = new THREE.Color();
      for (let f = 0; f < FLOWERS; f++) {
        const z = 4 - Math.pow(Math.random(), 0.7) * 34;
        const spread = 2.5 + (4 - z) * 0.9;
        const x = (Math.random() * 2 - 1) * spread;
        const s = 0.7 + Math.random() * 0.7;
        flowers.push({ x, z, y: 0.12 + Math.random() * 0.32, s, tilt: 0.42 + Math.random() * 0.4, spin: Math.random() * Math.PI, ph: Math.random() * 6.28 });
        col.set(PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)]);
        for (let p = 0; p < PETALS; p++) petals.setColorAt(f * PETALS + p, col);
      }
      scene.add(petals, centres);

      // loose petals floating
      const LOOSE = 40;
      const loose = new THREE.InstancedMesh(petalGeo, petalMat, LOOSE);
      const drift = Array.from({ length: LOOSE }, () => ({ x: (Math.random() * 2 - 1) * 7, y: Math.random() * 4, z: -Math.random() * 14 + 3, v: 0.15 + Math.random() * 0.25, r: Math.random() * 6 }));
      for (let i = 0; i < LOOSE; i++) loose.setColorAt(i, col.set(PETAL_COLORS[i % 3]));
      scene.add(loose);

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

      let tx = 0;
      let ty = 0;
      let px = 0;
      let py = 0;
      const onMove = (e: PointerEvent) => {
        tx = (e.clientX / innerWidth - 0.5) * 2;
        ty = (e.clientY / innerHeight - 0.5) * 2;
      };
      addEventListener("pointermove", onMove, { passive: true });

      const m = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      const e = new THREE.Euler();
      const pos = new THREE.Vector3();
      const sc = new THREE.Vector3();
      const fogDay = new THREE.Color(DAY.fog);
      const fogNight = new THREE.Color(NIGHT.fog);
      const gDay = new THREE.Color(DAY.ground);
      const gNight = new THREE.Color(NIGHT.ground);
      let nightMix = nightRef.current ? 1 : 0;
      let raf = 0;
      let running = true;
      const t0 = performance.now();

      const frame = (now: number) => {
        const t = reduce ? 0 : (now - t0) / 1000;
        nightMix += ((nightRef.current ? 1 : 0) - nightMix) * 0.04;
        skyU.uTime.value = t;
        skyU.uNight.value = nightMix;
        (scene.fog as import("three").Fog).color.copy(fogDay).lerp(fogNight, nightMix);
        (ground.material as import("three").MeshStandardMaterial).color.copy(gDay).lerp(gNight, nightMix);
        hemi.intensity = 1.6 - 1.0 * nightMix;
        scene.environmentIntensity = 1 - 0.75 * nightMix;
        sun.intensity = 2.2 - 2.1 * nightMix;
        petalMat.emissiveIntensity = 0.28 * nightMix;
        (centres.material as import("three").MeshStandardMaterial).emissiveIntensity = 2.5 * nightMix;

        for (let f = 0; f < flowers.length; f++) {
          const fl = flowers[f];
          const sway = Math.sin(t * 1.3 + fl.ph + fl.x * 0.3) * 0.12;
          const cx = fl.x + sway * fl.y;
          for (let p = 0; p < PETALS; p++) {
            const a = fl.spin + (p / PETALS) * Math.PI * 2;
            e.set(0, 0, 0);
            q.setFromEuler(e.set(0, a, 0, "YXZ"));
            const tilt = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), fl.tilt);
            const lean = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), sway);
            q.multiply(tilt).premultiply(lean);
            pos.set(cx, fl.y, fl.z);
            sc.setScalar(fl.s);
            m.compose(pos, q, sc);
            petals.setMatrixAt(f * PETALS + p, m);
          }
          m.compose(pos.set(cx, fl.y + 0.01, fl.z), q.identity(), sc.setScalar(fl.s));
          centres.setMatrixAt(f, m);
        }
        petals.instanceMatrix.needsUpdate = true;
        centres.instanceMatrix.needsUpdate = true;

        for (let i = 0; i < LOOSE; i++) {
          const d = drift[i];
          d.x += 0.006 + Math.sin(t + i) * 0.002;
          d.y -= d.v * 0.008;
          if (d.y < 0 || d.x > 8) {
            d.y = 3.5 + Math.random();
            d.x = -8 + Math.random() * 6;
          }
          e.set(t * 0.8 + d.r, t * 0.5 + i, d.r);
          m.compose(pos.set(d.x, d.y, d.z), q.setFromEuler(e), sc.setScalar(0.55));
          loose.setMatrixAt(i, m);
        }
        loose.instanceMatrix.needsUpdate = true;

        px += (tx - px) * 0.04;
        py += (ty - py) * 0.04;
        camera.position.x = px * 0.5;
        camera.position.y = 0.9 - py * 0.15;
        camera.lookAt(px * 0.2, 1.25, -6);
        renderer.render(scene, camera);
        if (running) raf = requestAnimationFrame(frame);
      };
      const io = new IntersectionObserver(([en]) => {
        running = en.isIntersecting;
        cancelAnimationFrame(raf);
        if (running) raf = requestAnimationFrame(frame);
      });
      io.observe(el);

      cleanup = () => {
        running = false;
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        removeEventListener("pointermove", onMove);
        scene.traverse((o) => {
          const mesh = o as import("three").Mesh;
          mesh.geometry?.dispose?.();
          const mat = mesh.material as import("three").Material | undefined;
          mat?.dispose?.();
        });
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

  return <div ref={mount} aria-hidden="true" className={className} />;
}
