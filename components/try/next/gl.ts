import type * as T from "three";

// Small three.js harness for the 3D scenes: lazy import, resize,
// pause when off screen, one still frame for reduced motion, full cleanup.
export type Ctx = {
  THREE: typeof T;
  scene: T.Scene;
  camera: T.PerspectiveCamera;
  renderer: T.WebGLRenderer;
  /** pointer relative to the element, -1..1 (y up), with per-frame velocity */
  p: { x: number; y: number; vx: number; vy: number; down: boolean };
};
type Frame = (t: number, dt: number) => void;

export function mountGL(
  el: HTMLElement,
  build: (c: Ctx) => Frame,
  opt: { fov?: number; z?: number; env?: boolean; maxDpr?: number; settle?: boolean } = {},
): () => void {
  let dead = false;
  let cleanup = () => {};
  (async () => {
    const THREE = await import("three");
    const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
    if (dead) return;
    let renderer: T.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      el.dataset.nogl = "1";
      return;
    }
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, opt.maxDpr ?? 2));
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    if (opt.env !== false) scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    const camera = new THREE.PerspectiveCamera(opt.fov ?? 30, 1, 0.1, 100);
    camera.position.z = opt.z ?? 8;
    const p = { x: 0, y: 0, vx: 0, vy: 0, down: false };
    const frame = build({ THREE, scene, camera, renderer, p });

    let raf = 0;
    let on = false;
    let t = 0;
    let last = 0;
    const draw = (dt: number) => {
      t += dt;
      frame(t, dt);
      p.vx *= 0.85;
      p.vy *= 0.85;
      renderer.render(scene, camera);
    };
    const loop = (now: number) => {
      const dt = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      draw(dt);
      if (on) raf = requestAnimationFrame(loop);
    };
    // Reduced motion: one still frame. With opt.settle the scene is first run forward unseen, so it
    // shows its resting state, and it is drawn again after a scroll or a late picture ("redraw").
    const settle = () => {
      if (opt.settle) for (let i = 0; i < 90; i++) frame((t += 0.033), 0.033);
      draw(0.016);
    };
    let wait = 0;
    const again = () => {
      if (dead) return; // a picture can finish loading after the page has gone
      cancelAnimationFrame(wait);
      wait = requestAnimationFrame(settle);
    };
    if (still && opt.settle) {
      window.addEventListener("scroll", again, { passive: true });
      renderer.domElement.addEventListener("redraw", again);
    }
    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (still) settle();
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return; // hidden on the owner side: dividing by 0 would break the springs for good
      // clamped a little past the edge, so a pointer far outside does not over-steer the scene
      const x = Math.max(-1.6, Math.min(1.6, ((e.clientX - r.left) / r.width) * 2 - 1));
      const y = Math.max(-1.6, Math.min(1.6, 1 - ((e.clientY - r.top) / r.height) * 2));
      p.vx = x - p.x;
      p.vy = y - p.y;
      p.x = x;
      p.y = y;
    };
    const down = () => (p.down = true);
    const up = () => (p.down = false);
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting && !still;
      cancelAnimationFrame(raf);
      last = 0;
      if (on) raf = requestAnimationFrame(loop);
    });
    io.observe(el);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    el.addEventListener("pointerdown", down);
    cleanup = () => {
      on = false;
      cancelAnimationFrame(raf);
      cancelAnimationFrame(wait);
      window.removeEventListener("scroll", again);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      el.removeEventListener("pointerdown", down);
      scene.traverse((o) => {
        const m = o as T.Mesh;
        m.geometry?.dispose();
        for (const x of [m.material].flat()) x?.dispose?.();
      });
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  })();
  return () => {
    dead = true;
    cleanup();
  };
}
