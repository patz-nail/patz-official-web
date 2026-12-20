"use client";

import { useEffect, useRef } from "react";
import type * as Three from "three";
import { mountGL, type Ctx } from "./gl";
import { STEPS, type Side } from "./content";
import { Cta, Glow, Screen, css, useScrub, useSeen, useStops } from "./kit";

// T 조각: one set of clay props in one palette, used wherever the text gets long.
const C = { slate: "#5f6a8c", pale: "#d5dae6", mist: "#b2bacd", white: "#fbfcfe", pink: "#cf0f4c", sky: "#8b96b4", ink: "#15173d" };
type Kind = "cards" | "phone" | "pin" | "calendar" | "list" | "coins" | "chat" | "check" | "mark";
type Piece = { g: Three.Group; run: (t: number, pop: number) => void };

async function makeKit() {
  return (await import("three/examples/jsm/geometries/RoundedBoxGeometry.js")).RoundedBoxGeometry;
}
type Box = Awaited<ReturnType<typeof makeKit>>;

function piece({ THREE, renderer }: Ctx, Box: Box, kind: Kind, pic?: string): Piece {
  const g = new THREE.Group();
  const clay = (c: string, r = 0.62) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
  const add = (geo: Three.BufferGeometry, c: string | Three.Material, x = 0, y = 0, z = 0, to: Three.Object3D = g) => {
    const m = new THREE.Mesh(geo, typeof c === "string" ? clay(c) : c);
    m.position.set(x, y, z);
    to.add(m);
    return m;
  };
  const box = (w: number, h: number, d: number, r = 0.08) => new Box(w, h, d, 5, r);
  const cyl = (a: number, b: number, h: number) => new THREE.CylinderGeometry(a, b, h, 40);
  const s = Math.sin;
  switch (kind) {
    case "cards": {
      const cards = [7, 9, 3].map((n, i) => {
        const a = new THREE.Group();
        const tex = new THREE.TextureLoader().load(`/nails/n${n}.jpg`, () => renderer.domElement.dispatchEvent(new Event("redraw")));
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.repeat.set(0.6, 1); // a portrait cut of a landscape photo
        tex.offset.set(0.2, 0);
        add(box(1.6, 2.1, 0.1, 0.05), C.white, 0, 0, 0, a);
        add(new THREE.PlaneGeometry(1.42, 1.78), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), 0, 0.07, 0.055, a);
        a.position.z = i * 0.3;
        g.add(a);
        return a;
      });
      return { g, run: (t, p) => cards.forEach((a, i) => { a.position.x = (i - 1) * (0.35 + 0.45 * p); a.position.y = (1 - i) * 0.12 + 0.04 * s(t * 1.4 + i); a.rotation.z = (1 - i) * 0.1 * p; }) };
    }
    case "phone": {
      add(box(1.5, 3, 0.2, 0.1), "#3a4274");
      const tex = new THREE.TextureLoader().load(pic!, () => renderer.domElement.dispatchEvent(new Event("redraw")));
      tex.colorSpace = THREE.SRGBColorSpace;
      add(new THREE.PlaneGeometry(1.34, 2.84), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), 0, 0, 0.108);
      const chips = [[C.pink, 1.05, 0.9], [C.sky, -1.05, 0.2], [C.mist, 1, -0.8]].map(([c, x, y]) => add(box(0.62, 0.62, 0.3, 0.14), c as string, x as number, y as number, 0.5));
      return { g, run: (t, p) => chips.forEach((m, i) => { m.scale.setScalar(0.3 + 0.7 * p); m.position.z = 0.35 + p * 0.35 + 0.08 * s(t * 2 + i * 2); m.rotation.z = 0.2 * s(t + i); }) };
    }
    case "pin": {
      add(box(3, 0.24, 2.4, 0.1), C.pale, 0, -1.2);
      add(box(0.8, 0.7, 0.7), C.white, -0.9, -0.75, -0.5);
      add(box(0.7, 1.1, 0.7), C.slate, 1, -0.55, -0.6);
      add(box(0.6, 0.4, 0.6), C.sky, -0.9, -0.9, 0.6);
      const pin = new THREE.Group();
      add(new THREE.SphereGeometry(0.58, 40, 32), C.pink, 0, 1.1, 0, pin);
      add(new THREE.ConeGeometry(0.47, 1, 40), C.pink, 0, 0.42, 0, pin).rotation.x = Math.PI;
      add(new THREE.SphereGeometry(0.24, 32, 24), C.white, 0, 1.12, 0.44, pin);
      pin.position.y = -1.1;
      g.add(pin);
      return { g, run: (t, p) => { const h = Math.abs(s(t * 2.4)) * 0.3 * p; pin.position.y = -1.1 + h; pin.scale.set(1 + (0.3 - h) * 0.12, 1 - (0.3 - h) * 0.16, 1 + (0.3 - h) * 0.12); } };
    }
    case "chat": {
      const two = [[C.white, -0.35, 0.5, 2.1], [C.pink, 0.35, -0.65, 1.8]].map(([c, x, y, w], i) => {
        const b = new THREE.Group();
        add(box(w as number, 0.86, 0.34, 0.16), c as string, 0, 0, 0, b);
        add(box(0.3, 0.3, 0.3, 0.06), c as string, i ? 0.5 : -0.5, -0.4, 0, b).rotation.z = Math.PI / 4;
        for (const k of [-1, 0, 1]) add(new THREE.SphereGeometry(0.1, 20, 16), i ? C.white : C.slate, k * 0.36, 0, 0.18, b);
        b.position.set(x as number, y as number, i * 0.3);
        g.add(b);
        return b;
      });
      return { g, run: (t, p) => two.forEach((b, i) => { b.scale.setScalar(0.85 + 0.15 * p); b.position.y = (i ? -0.65 : 0.5) + 0.07 * s(t * 1.8 + i * 2); }) };
    }
    case "check": {
      add(cyl(1.1, 1.1, 0.34), C.pink).rotation.x = Math.PI / 2;
      const tick = new THREE.Group();
      add(box(0.24, 0.62, 0.2, 0.08), C.white, -0.34, -0.12, 0, tick).rotation.z = Math.PI / 4;
      add(box(0.24, 1.14, 0.2, 0.08), C.white, 0.2, 0.06, 0, tick).rotation.z = -Math.PI / 4;
      tick.position.z = 0.24;
      g.add(tick);
      return { g, run: (t, p) => { tick.scale.setScalar(0.5 + 0.5 * p); tick.rotation.z = 0.06 * s(t * 1.6); } };
    }
    case "mark": {
      const sh = new THREE.Shape([[-0.8, 1.2], [0.8, 1.2], [0.8, -1.2], [0, -0.55], [-0.8, -1.2]].map(([x, y]) => new THREE.Vector2(x, y)));
      add(new THREE.ExtrudeGeometry(sh, { depth: 0.26, bevelSize: 0.1, bevelThickness: 0.08, bevelSegments: 5 }), C.pink, 0, 0, -0.13);
      return { g, run: (t, p) => { g.scale.setScalar((0.8 + 0.2 * p) * (g.userData.s ?? 1)); g.rotation.z = 0.08 * s(t * 1.5); } };
    }
    case "calendar": {
      add(box(2.5, 2.4, 0.3, 0.12), C.white);
      add(box(2.5, 0.56, 0.36, 0.12), C.slate, 0, 0.98, 0.02);
      for (const x of [-0.7, 0.7]) add(cyl(0.07, 0.07, 0.44), C.ink, x, 1.28, 0.05);
      const cells = Array.from({ length: 12 }, (_, i) => add(box(0.42, 0.42, 0.16, 0.06), i === 6 ? C.pink : i % 5 === 2 ? C.sky : C.pale, -0.84 + (i % 4) * 0.56, 0.36 - Math.floor(i / 4) * 0.56, 0.18));
      return { g, run: (t, p) => { cells[6].position.z = 0.2 + p * (0.36 + 0.1 * s(t * 2.2)); cells[6].scale.setScalar(1 + p * 0.22); } };
    }
    case "list": {
      add(box(2.5, 2.7, 0.2, 0.1), C.white);
      const dots = [0.8, 0, -0.8].map((y, i) => {
        add(box(0.52, 0.52, 0.1, 0.05), C.slate, -0.8, y, 0.12);
        add(box(0.7, 0.12, 0.06, 0.03), C.ink, -0.08, y + 0.12, 0.12);
        add(box(0.46, 0.1, 0.06, 0.03), C.mist, -0.2, y - 0.12, 0.12);
        add(box(0.56, 0.3, 0.1, 0.05), i === 1 ? C.mist : C.pink, 0.8, y, 0.12);
        return add(box(0.22, 0.22, 0.1, 0.05), C.white, 0.8, y, 0.2);
      });
      return { g, run: (_, p) => dots.forEach((d, i) => (d.position.x = 0.8 + (i === 1 ? -0.13 : 0.26 * p - 0.13))) };
    }
    default: {
      const coins = Array.from({ length: 7 }, (_, i) => add(cyl(0.6, 0.6, 0.2), i % 2 ? C.mist : C.slate, i < 4 ? -0.6 : 0.75, 0, i < 4 ? 0 : 0.2));
      add(box(3, 0.2, 2, 0.1), C.pale, 0, -1.2);
      return { g, run: (t, p) => coins.forEach((c, i) => { const l = i < 4 ? i : i - 4; c.position.y = -1 + l * 0.22 + (1 - p) * (0.5 + l * 0.45) + (l === (i < 4 ? 3 : 2) ? Math.abs(s(t * 2.2 + i)) * 0.24 : 0); c.rotation.y = t * 0.3; }) };
    }
  }
}
const light = ({ THREE, scene }: Ctx) => {
  const d = new THREE.DirectionalLight("#ffffff", 1.7);
  d.position.set(-3, 5, 6);
  scene.add(d);
};

export function HeroT({ who }: { who: Side }) {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!el.current) return;
    let off = () => {}, dead = false;
    const host = el.current;
    makeKit().then((Box) => {
      if (dead) return;
      off = mountGL(host, (c) => {
        const { THREE, scene, camera, p } = c;
        light(c);
        const root = new THREE.Group();
        scene.add(root);
        const set: [Kind, number, number, number, number, string?][] = who === "guest"
          ? [["phone", 0, 0.2, 0, 1, "/app/guest-home.webp"], ["cards", -3.1, 0.3, -0.4, 0.8], ["pin", 3.2, -0.5, -0.2, 0.82], ["calendar", 1.9, 1.3, -1.4, 0.62]]
          : [["calendar", 0, 0.2, 0, 1.15], ["phone", -3, 0, -0.4, 0.86, "/videos/app-approve.jpg"], ["coins", 3.1, -0.3, 0, 0.86], ["list", 2, 1.5, -1.6, 0.56]];
        const all = set.map(([k, x, y, z, s, pic]) => {
          const q = piece(c, Box, k, pic);
          q.g.position.set(x, y, z);
          q.g.scale.setScalar(s);
          root.add(q.g);
          return { ...q, y, pop: 0, spin: 0 };
        });
        const ray = new THREE.Raycaster(), v = new THREE.Vector2();
        let n = 0, hot = -1;
        return (t) => {
          const narrow = camera.aspect < 1;
          root.scale.setScalar(narrow ? 0.42 : Math.min(0.74, camera.aspect / 2.3));
          root.position.set(narrow ? 0 : 1.75, narrow ? -0.1 : -0.45, 0);
          root.rotation.y += (p.x * 0.28 - root.rotation.y) * 0.06;
          root.rotation.x += (0.2 - p.y * 0.14 - root.rotation.x) * 0.06;
          if (n++ % 6 === 0) {
            ray.setFromCamera(v.set(p.x, p.y), camera);
            hot = all.findIndex((a) => ray.intersectObject(a.g, true).length);
          }
          all.forEach((a, i) => {
            const inn = Math.min(1, Math.max(0, t * 1.5 - i * 0.16)), e = 1 - Math.pow(1 - inn, 4);
            a.pop += ((i === hot ? 1 : 0.35) * e - a.pop) * 0.09;
            a.spin += ((i === hot ? 0.5 : 0) - a.spin) * 0.08;
            a.g.position.y = a.y - (1 - e) * 5 + Math.sin(t * 1.1 + i * 1.7) * 0.08 + (i === hot ? 0.16 : 0);
            a.g.rotation.y = -0.34 + i * 0.1 + a.spin;
            a.run(t, a.pop);
          });
        };
      }, { z: 13, fov: 30, settle: true });
    });
    return () => { dead = true; off(); };
  }, [who]);
  return (
    <section id={who === "guest" ? "top" : "partner"} data-tone="light" className="t-hero">
      <Glow as="h1" text={who === "guest" ? "네일에 필요한 조각을\n다 모았어요" : "샵 운영에 필요한 조각을\n다 모았어요"} />
      <div ref={el} className="t-gl" aria-hidden="true" />
      <div className="t-hero-b">
        <p>{who === "guest" ? "취향 찾기, 샵 찾기, 예약까지 한 앱에서 맞춰져요." : "예약 승인, 일정, 상품, 정산까지 한 앱에서 맞춰져요."}</p>
        <Cta who={who} />
      </div>
    </section>
  );
}

// The end of the sentence never moves. Only the marked part in front changes.
const FIX: Record<Side, { end: string; list: string[] }> = {
  guest: { end: "네일 예약", list: ["내 취향에 맞는", "가까운 샵에서", "되는 시간에", "사진 한 장으로"] },
  owner: { end: "예약 받기", list: ["DM 없이", "달력 하나로", "되는 시간에만", "시술에 집중하며"] },
};
export function FixT({ who }: { who: Side }) {
  const f = FIX[who];
  const { ref, on } = useStops(f.list.length);
  return (
    <section ref={ref} className="t-fix">
      <h2>
        <span className="sr-only">{f.list.map((l) => `${l} ${f.end}`).join(", ")}</span>
        <span aria-hidden="true">
          <span className="t-swap">{f.list.map((t, i) => <em key={t} data-on={i === on || undefined} data-past={i < on || undefined}>{t}</em>)}</span>
          <span>{f.end}</span>
        </span>
      </h2>
    </section>
  );
}

// Two props stand in front of each clip: one low on the left, one high on the right.
const KINDS: Record<Side, [Kind, Kind][]> = {
  guest: [["cards", "check"], ["pin", "mark"], ["list", "cards"], ["calendar", "chat"]],
  owner: [["chat", "check"], ["calendar", "pin"], ["list", "cards"], ["coins", "calendar"]],
};
// All names stay on the left; on the right the app plays while props travel past it.
export function ListT({ who }: { who: Side }) {
  const steps = STEPS[who];
  const el = useRef<HTMLDivElement>(null);
  const at = useRef(0);
  const { ref, on, go } = useStops(steps.length, (p) => (at.current = Math.max(0, Math.min(steps.length - 1, p * steps.length - 0.5))));
  useEffect(() => {
    if (!el.current) return;
    let off = () => {}, dead = false;
    const host = el.current;
    makeKit().then((Box) => {
      if (dead) return;
      off = mountGL(host, (c) => {
        const { scene, camera, p } = c;
        light(c);
        const all = KINDS[who].flatMap((two, i) => two.map((k, side) => {
          const q = piece(c, Box, k);
          q.g.position.y = -i * 6.4 + (side ? 1.5 : -1.35);
          q.g.userData.s = 0.5;
          q.g.scale.setScalar(0.5);
          scene.add(q.g);
          return { ...q, pop: 0, i, side };
        }));
        let y = 0;
        return (t, dt) => {
          const near = Math.round(at.current), d = at.current - near;
          const to = near + Math.sign(d) * Math.pow(Math.abs(d) * 2, 3) / 2; // rests on each prop, then moves on
          y += (to - y) * Math.min(1, dt * 9);
          camera.position.y = -y * 6.4;
          all.forEach((a) => {
            const { i, side } = a;
            const here = Math.abs(i - y) < 0.5 ? 1 : 0;
            a.pop += (here - a.pop) * 0.06;
            a.g.visible = Math.abs(i - y) < 1.2;
            a.g.position.x = (side ? 1 : -1) * Math.min(1.62, camera.aspect * 1.72);
            a.g.rotation.y += ((side ? -0.4 : 0.34) + p.x * 0.28 + (i - y) * 1.4 - a.g.rotation.y) * 0.1;
            a.g.rotation.x += (0.24 - p.y * 0.2 - a.g.rotation.x) * 0.1;
            a.run(t, a.pop);
          });
        };
      }, { z: 10.5, fov: 30, settle: true });
    });
    return () => { dead = true; off(); };
  }, [who]);
  return (
    <section ref={ref} id={who === "guest" ? "guest" : "feat"} className="t-list" data-at={on}>
      <div className="t-list-pin">
        <ol>
          {steps.map((s, i) => (
            <li key={s.k} data-on={i === on || undefined}>
              <button type="button" aria-expanded={i === on} onClick={() => go(i)}>{s.k}</button>
              <div><p><b>{s.t}</b>{s.b}</p></div>
            </li>
          ))}
        </ol>
        <div className="t-shaft">
          <div className="t-clips">{steps.map((s, i) => <div key={s.k} data-on={i === on || undefined} aria-hidden={i !== on}><Screen who={who} i={i} on={i === on} /></div>)}</div>
          <div ref={el} className="t-props" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

// The app icon comes together from four pieces; the last one waits for you to arrive.
export function EndT({ who }: { who: Side }) {
  const ref = useScrub();
  const seen = useSeen<HTMLDivElement>(0.4);
  return (
    <section ref={ref} className="t-end">
      <div ref={seen} className="t-end-pin">
        <div className="t-icon" role="img" aria-label="파츠 앱 아이콘">{[0, 1, 2, 3].map((i) => <i key={i} style={css({ "--x": i % 2, "--y": i >> 1, "--i": i })} />)}</div>
        <h2>{who === "guest" ? "이제 예약만 남았어요" : "이제 원장님 샵만 남았어요"}</h2>
        <Cta who={who} />
      </div>
    </section>
  );
}

export const SplashT = () => <div>{[0, 1, 2, 3].map((i) => <i key={i} style={css({ "--i": i })} />)}</div>;
