"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import type { Theme } from "@/lib/useTheme";
import { CELLS, SIDE, foundCount, noise, rankAt, rankColour, rankLabel } from "./rank";

/** Where the business stands, in grid units. `drops` goes up each time the pin is set down somewhere new. */
export type PinState = { at: [number, number]; seed: number; drops: number; dragging: boolean };

const PALETTE = {
  light: { land: "#eef2e8", built: "#ffffff", water: "#c3d6cf", park: "#b5dc7e", pin: "#0a0b0d", eye: "#c9f73a", sun: 2, sky: 1.9 },
  dark: { land: "#0a0b0d", built: "#46514a", water: "#16382b", park: "#244a1c", pin: "#c9f73a", eye: "#0a0b0d", sun: 2.4, sky: 1.1 },
} as const;

const PITCH = 2.5;
const toWorld = (g: number) => (g - (SIDE - 1) / 2) * PITCH;
const toGrid = (w: number) => w / PITCH + (SIDE - 1) / 2;
const DISC_Y = 2.1;

const BLOCK = 1.55;
const COLS = 50;
const ROWS = 32;
const riverX = (z: number) => Math.sin(z * 0.2) * 3.4 + z * 0.22 - 1.5;

/** Nearest dry spot inside the grid. */
function settle(x: number, z: number): [number, number] {
  const off = x - riverX(z);
  const dry = Math.abs(off) < 1.7 ? riverX(z) + (off < 0 ? -1.7 : 1.7) : x;
  return [THREE.MathUtils.clamp(toGrid(dry), 0, SIDE - 1), THREE.MathUtils.clamp(toGrid(z), 0, SIDE - 1)];
}

type Live = { progress: RefObject<number>; pin: RefObject<PinState>; still: boolean };

/** Streets, terraces and a taller centre in one instanced mesh. Rooftops rise under the cursor and light up where you're found. */
function City({ progress, pin, still, theme, pointer }: Live & { theme: Theme; pointer: RefObject<THREE.Vector3 | null> }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const uniforms = useRef<Record<string, THREE.IUniform> | null>(null);
  const wave = useRef({ drops: -1, t: 9 });
  const c = PALETTE[theme];

  const { boxes, parks } = useMemo(() => {
    const boxes: { x: number; z: number; w: number; d: number; h: number; tint: number }[] = [];
    const parks: [number, number][] = [];
    let n = 1;
    for (let i = 0; i < COLS; i++) {
      for (let j = 0; j < ROWS; j++) {
        const cx = (i - COLS / 2 + 0.5) * BLOCK;
        const cz = (j - ROWS / 2 + 0.5) * BLOCK;
        if (Math.abs(cx - riverX(cz)) < 1.75) continue;
        if (noise(i * 31 + j * 7) > 0.93) {
          parks.push([cx, cz]);
          continue;
        }
        const centre = Math.max(0, 1 - Math.hypot(cx, cz) / 11);
        const half = BLOCK * 0.21;
        for (const [ox, oz] of [[-half, -half], [half, -half], [-half, half], [half, half]]) {
          n++;
          if (noise(n) > 0.94) continue;
          boxes.push({
            x: cx + ox,
            z: cz + oz,
            w: BLOCK * (0.3 + noise(n * 3) * 0.1),
            d: BLOCK * (0.3 + noise(n * 5) * 0.1),
            h: 0.18 + noise(n * 7) * 0.34 + centre * centre * noise(n * 11) * 1.5,
            tint: 1 - noise(n * 13) * 0.22,
          });
        }
      }
    }
    return { boxes, parks };
  }, []);

  useLayoutEffect(() => {
    if (!mesh.current) return;
    const m = new THREE.Matrix4();
    const tint = new THREE.Color();
    boxes.forEach((b, i) => {
      m.makeScale(b.w, b.h, b.d).setPosition(b.x, b.h / 2, b.z);
      mesh.current!.setMatrixAt(i, m);
      mesh.current!.setColorAt(i, tint.setScalar(b.tint));
    });
    mesh.current.instanceMatrix.needsUpdate = true;
    if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true;
  }, [boxes]);

  const compile = useCallback((s: { uniforms: Record<string, THREE.IUniform>; vertexShader: string; fragmentShader: string }) => {
    Object.assign(s.uniforms, {
      uPointer: { value: new THREE.Vector2(99, 99) },
      uLift: { value: 0 },
      uPin: { value: new THREE.Vector2() },
      uWave: { value: 99 },
      uFound: { value: 0 },
      uLime: { value: new THREE.Color("#c9f73a") },
    });
    uniforms.current = s.uniforms;
    const shared = `uniform vec2 uPointer, uPin; uniform float uLift, uWave;
      varying vec2 vTown; varying float vGlow;
      `;
    s.vertexShader =
      shared +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        vTown = vec2(instanceMatrix[3][0], instanceMatrix[3][2]);
        vec2 toCursor = vTown - uPointer;
        float near = exp(-dot(toCursor, toCursor) * 0.2) * uLift;
        float gap = distance(vTown, uPin) - uWave;
        float ring = exp(-gap * gap * 0.9) * (1.0 - smoothstep(6.0, 24.0, uWave));
        vGlow = clamp(near * 0.55 + ring, 0.0, 1.0);
        transformed.y = (transformed.y + 0.5) * (1.0 + near * 1.6 + ring * 1.1) - 0.5;`,
      );
    s.fragmentShader =
      `uniform float uFound; uniform vec3 uLime;
      ` +
      shared +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        float lit = 1.0 - smoothstep(max(uFound - 1.6, 0.0), uFound + 0.6, distance(vTown, uPin));
        diffuseColor.rgb = mix(diffuseColor.rgb, uLime, max(vGlow, lit * 0.8));`,
      );
  }, []);

  useFrame((_, dt) => {
    const u = uniforms.current;
    if (!u || !pin.current) return;
    const k = still ? 1 : 1 - Math.exp(-dt * 8);
    const { at, seed, drops } = pin.current;
    u.uPin.value.set(toWorld(at[0]), toWorld(at[1]));

    // The ring leaves as the pin lands.
    if (wave.current.drops !== drops) wave.current = { drops, t: still ? 9 : -0.36 };
    wave.current.t += dt;
    u.uWave.value = wave.current.t < 0 ? 99 : wave.current.t * 13;

    const p = pointer.current;
    if (p) (u.uPointer.value as THREE.Vector2).lerp(new THREE.Vector2(p.x, p.z), u.uLift.value < 0.05 ? 1 : k);
    u.uLift.value += ((p && !still ? 1 : 0) - u.uLift.value) * k;

    const found = foundCount(at, progress.current ?? 0, seed);
    u.uFound.value += (Math.sqrt((found * PITCH * PITCH) / Math.PI) - u.uFound.value) * k * 0.6;
  });

  const river = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos: number[] = [];
    const idx: number[] = [];
    const steps = 90;
    for (let i = 0; i <= steps; i++) {
      const z = (i / steps - 0.5) * BLOCK * ROWS * 1.4;
      pos.push(riverX(z) - 0.95, 0.012, z, riverX(z) + 0.95, 0.012, z);
      if (i < steps) idx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
    }
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }, []);

  return (
    <>
      <mesh geometry={river}>
        <meshBasicMaterial color={c.water} side={THREE.DoubleSide} />
      </mesh>
      {parks.map(([x, z]) => (
        <mesh key={`${x}:${z}`} position={[x, 0.02, z]} receiveShadow>
          <boxGeometry args={[BLOCK * 0.8, 0.04, BLOCK * 0.8]} />
          <meshLambertMaterial color={c.park} />
        </mesh>
      ))}
      <instancedMesh ref={mesh} args={[undefined, undefined, boxes.length]} castShadow receiveShadow>
        <boxGeometry />
        <meshLambertMaterial color={c.built} onBeforeCompile={compile} />
      </instancedMesh>
    </>
  );
}

function discTexture(rank: number, family: string) {
  const s = 160;
  const el = document.createElement("canvas");
  el.width = el.height = s;
  const c = el.getContext("2d")!;
  c.beginPath();
  c.arc(s / 2, s / 2, s / 2 - 3, 0, Math.PI * 2);
  c.fillStyle = rankColour(rank);
  c.fill();
  c.fillStyle = "#0a0b0d";
  c.font = `700 ${rank > 20 ? 56 : 76}px ${family}`;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(rankLabel(rank), s / 2, s / 2 + 4);
  const t = new THREE.CanvasTexture(el);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** The 49 numbered discs. Each steps towards its target, nearest the pin first. */
function Grid({ progress, pin, still, hover }: Live & { hover: RefObject<number | null> }) {
  const group = useRef<THREE.Group>(null);
  const textures = useMemo(() => {
    const family = getComputedStyle(document.body).fontFamily;
    return Array.from({ length: 22 }, (_, r) => discTexture(Math.max(1, r), family));
  }, []);
  useEffect(() => () => textures.forEach((t) => t.dispose()), [textures]);

  const cells = useRef(Array.from({ length: CELLS }, () => ({ shown: 21, pop: 0, next: 0, big: 0 })));
  const born = useRef<number | null>(null);

  useFrame(({ clock }, dt) => {
    if (!group.current || !pin.current) return;
    const now = clock.elapsedTime;
    born.current ??= now;
    const { at, seed, dragging } = pin.current;
    group.current.children.forEach((child, i) => {
      const sprite = child as THREE.Sprite;
      const cell = cells.current[i];
      const away = Math.hypot((i % SIDE) - at[0], Math.floor(i / SIDE) - at[1]);
      const target = rankAt(i, at, progress.current ?? 0, seed);

      if (still) cell.shown = target;
      else if (cell.shown !== target && now > cell.next) {
        const gap = target - cell.shown;
        cell.shown += Math.sign(gap) * Math.max(1, Math.round(Math.abs(gap) / 4));
        cell.next = now + (dragging ? 0.02 : 0.035 + away * 0.012);
        cell.pop = 1;
      }
      const material = sprite.material;
      if (material.map !== textures[cell.shown]) {
        material.map = textures[cell.shown];
        material.needsUpdate = true;
      }
      cell.pop = Math.max(0, cell.pop - dt * 4);
      cell.big += ((hover.current === i ? 1 : 0) - cell.big) * (1 - Math.exp(-dt * 12));
      const t = still ? 1 : THREE.MathUtils.clamp((now - born.current! - 0.25 - away * 0.09) * 1.8, 0, 1);
      const enter = 1 - Math.pow(1 - t, 4);
      sprite.scale.setScalar(Math.max(0.001, enter * (1.28 + cell.pop * 0.22 + cell.big * 0.6)));
      sprite.position.y = DISC_Y + (1 - enter) * 3 + cell.big * 0.4;
    });
  });

  return (
    <group ref={group}>
      {Array.from({ length: CELLS }, (_, i) => (
        <sprite key={i} position={[toWorld(i % SIDE), DISC_Y, toWorld(Math.floor(i / SIDE))]}>
          <spriteMaterial map={textures[21]} transparent alphaTest={0.4} depthTest={false} fog={false} />
        </sprite>
      ))}
    </group>
  );
}

/** The business itself. Lifts while you carry it and drops where you let go. */
function Pin({ pin, still, theme, onGrab }: Pick<Live, "pin" | "still"> & { theme: Theme; onGrab: (e: ThreeEvent<PointerEvent>) => void }) {
  const ref = useRef<THREE.Group>(null);
  const drop = useRef({ drops: -1, t: 0 });
  const c = PALETTE[theme];

  const body = useMemo(() => {
    const pts = [[0, 0], [0.1, 0.22], [0.36, 0.85], [0.56, 1.25], [0.62, 1.55], [0.54, 1.88], [0.32, 2.1], [0, 2.17]];
    return new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(40), 40);
  }, []);

  useFrame(({ camera }, dt) => {
    const g = ref.current;
    if (!g || !pin.current) return;
    const { at, drops, dragging } = pin.current;
    const tx = toWorld(at[0]);
    const tz = toWorld(at[1]);
    if (drop.current.drops !== drops) {
      drop.current = { drops, t: still ? 1 : 0 };
      g.position.set(tx, 0, tz);
    }
    drop.current.t = Math.min(1, drop.current.t + dt * 1.5);
    const k = still ? 1 : 1 - Math.exp(-dt * 18);
    g.position.x += (tx - g.position.x) * k;
    g.position.z += (tz - g.position.z) * k;
    // Falls, squashes a little on landing, then stands.
    const t = drop.current.t;
    const fall = Math.min(1, t / 0.55);
    const land = t > 0.55 ? Math.sin(((t - 0.55) / 0.45) * Math.PI * 2) * (1 - t) : 0;
    g.position.y = 2.5 + (1 - fall * fall) * 9 + (dragging ? 1 : 0);
    g.scale.set(1.15 + land * 0.25, 1.15 - land * 0.4, 1.15 + land * 0.25);
    // Leans back as the camera rises, so it always reads as a map pin.
    const { x, y, z } = camera.position;
    g.rotation.set(-Math.atan2(y, Math.hypot(x, z)) * 0.8, Math.atan2(x, z), 0, "YXZ");
  });

  return (
    <group ref={ref} onPointerDown={onGrab}>
      <mesh position={[0, 1.2, 0]} visible={false}>
        <sphereGeometry args={[1.35, 12, 12]} />
      </mesh>
      <mesh geometry={body} renderOrder={5}>
        <meshStandardMaterial color={c.pin} roughness={0.35} transparent fog={false} />
      </mesh>
      <mesh position={[0, 1.55, 0.36]} renderOrder={6}>
        <sphereGeometry args={[0.34, 32, 32]} />
        <meshBasicMaterial color={c.eye} transparent fog={false} />
      </mesh>
    </group>
  );
}

const ease = (t: number) => t * t * (3 - 2 * t);

/** Starts low over the rooftops and finishes straight overhead, the way a rank report looks. */
function Rig({ progress, pin, still }: Live) {
  const { camera, size } = useThree();
  const now = useRef({ p: 0, x: 0, y: 0 });

  useFrame(({ pointer, scene }, dt) => {
    const cam = camera as THREE.PerspectiveCamera;
    const k = still ? 1 : 1 - Math.exp(-dt * 5);
    now.current.p += ((progress.current ?? 0) - now.current.p) * k;
    // The view holds still while the pin is being carried.
    if (!pin.current?.dragging) {
      now.current.x += ((still ? 0 : pointer.x) - now.current.x) * k * 0.5;
      now.current.y += ((still ? 0 : pointer.y) - now.current.y) * k * 0.5;
    }

    const wide = size.width >= 1024;
    const p = ease(Math.min(1, now.current.p * 1.6));
    const tilt = THREE.MathUtils.lerp(0.6, 1.42, p) - now.current.y * 0.04 * (1 - p);
    // Squarer screens leave less room beside the copy, so the town steps back.
    const squat = wide ? Math.max(1, 1.75 / (size.width / size.height)) : 1;
    const dist = THREE.MathUtils.lerp(wide ? 31 : 50, wide ? 35 : 66, p) * squat;
    const turn = THREE.MathUtils.lerp(-0.42, 0, p) + now.current.x * 0.1 * (1 - p);

    cam.position.set(Math.sin(turn) * Math.cos(tilt) * dist, Math.sin(tilt) * dist, Math.cos(turn) * Math.cos(tilt) * dist);
    cam.lookAt(0, 0, 0);

    // Slide the town clear of the copy: right on desktop, below then above it on phones.
    const { width: w, height: h } = size;
    const sx = wide ? -0.26 * w : 0;
    const sy = wide ? THREE.MathUtils.lerp(-0.08, 0, p) * h : THREE.MathUtils.lerp(-0.17, 0.17, p) * h;
    cam.setViewOffset(w, h, sx, sy, w, h);

    const fog = scene.fog as THREE.Fog;
    fog.near = dist * 1.02;
    fog.far = dist * 1.75;
  });
  return null;
}

type Props = Live & {
  theme: Theme;
  active: boolean;
  /** Pick up, carry or set down the pin. */
  onPin: (change: Partial<PinState>) => void;
  /** The cursor is over a numbered disc, or has left one. */
  onHover: (cell: number | null, x: number, y: number) => void;
};

function Town({ progress, pin, still, theme, onPin, onHover }: Omit<Props, "active">) {
  const pointer = useRef<THREE.Vector3 | null>(null);
  const hover = useRef<number | null>(null);

  useEffect(() => {
    const release = () => {
      const p = pin.current;
      if (!p?.dragging) return;
      onPin({ dragging: false, at: settle(toWorld(p.at[0]), toWorld(p.at[1])) });
    };
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    return () => {
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
  }, [pin, onPin]);

  const move = (e: ThreeEvent<PointerEvent>) => {
    if (e.pointerType !== "mouse" || !pin.current) return;
    pointer.current = e.point.clone();
    if (pin.current.dragging) {
      onPin({ at: [THREE.MathUtils.clamp(toGrid(e.point.x), 0, SIDE - 1), THREE.MathUtils.clamp(toGrid(e.point.z), 0, SIDE - 1)] });
    }
    // The discs float above the ground, so look for them at their own height.
    const at = e.ray.at((DISC_Y - e.ray.origin.y) / e.ray.direction.y, new THREE.Vector3());
    const gx = Math.round(toGrid(at.x));
    const gy = Math.round(toGrid(at.z));
    const inside = gx >= 0 && gx < SIDE && gy >= 0 && gy < SIDE;
    const on = inside && !pin.current.dragging && Math.hypot(toWorld(gx) - at.x, toWorld(gy) - at.z) < 0.8;
    hover.current = on ? gy * SIDE + gx : null;
    onHover(hover.current, e.nativeEvent.offsetX, e.nativeEvent.offsetY);
  };

  return (
    <>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        onPointerMove={move}
        onPointerOut={() => {
          pointer.current = null;
          hover.current = null;
          onHover(null, 0, 0);
        }}
        onClick={(e) => {
          if (e.delta <= 8 && pin.current) onPin({ at: settle(e.point.x, e.point.z), drops: pin.current.drops + 1 });
        }}
      >
        <planeGeometry args={[140, 140]} />
        <meshLambertMaterial color={PALETTE[theme].land} />
      </mesh>
      <City progress={progress} pin={pin} still={still} theme={theme} pointer={pointer} />
      <Grid progress={progress} pin={pin} still={still} hover={hover} />
      <Pin
        pin={pin}
        still={still}
        theme={theme}
        onGrab={(e) => {
          // Touch is left alone so the page still scrolls; a tap on the map moves the pin instead.
          if (e.pointerType === "mouse") onPin({ dragging: true });
        }}
      />
      <Rig progress={progress} pin={pin} still={still} />
    </>
  );
}

export default function RankScene({ active, ...town }: Props) {
  const c = PALETTE[town.theme];
  return (
    <Canvas
      shadows
      className="!absolute inset-0 cursor-grab active:cursor-grabbing"
      style={{ touchAction: "pan-y" }}
      camera={{ fov: 34, near: 1, far: 160, position: [0, 12, 22] }}
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      flat
      onCreated={({ gl }) => {
        // The town never moves, so its shadows are drawn once.
        gl.shadowMap.autoUpdate = false;
        gl.shadowMap.needsUpdate = true;
      }}
      aria-hidden
    >
      <color attach="background" args={[c.land]} />
      <fog attach="fog" args={[c.land, 26, 46]} />
      <ambientLight intensity={c.sky} />
      <directionalLight
        position={[-12, 17, 7]}
        intensity={c.sun}
        castShadow
        shadow-mapSize={[4096, 2048]}
        shadow-camera-left={-38}
        shadow-camera-right={38}
        shadow-camera-top={24}
        shadow-camera-bottom={-24}
        shadow-normalBias={0.04}
      />
      <Town {...town} />
    </Canvas>
  );
}
