import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { buildJib, buildPendants, buildTower } from './craneGeometry';
import { JIB_Y, RIG_H, ROOF_Y, TOWER_X, YARD_X, type HeroState } from './heroState';
import { Worker } from './Worker';

const UP = new THREE.Vector3(0, 1, 0);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (t: number) => t * t * (3 - 2 * t);

const SLAB_N = 8;
const SLAB_PITCH = 0.1;
const PALLET_T = 0.06;
const PALLET_HX = 1.0; // pallet half-length  (X)
const PALLET_HZ = 0.5; // pallet half-width   (Z)
const SLING_LEN = Math.sqrt(RIG_H * RIG_H + PALLET_HX * PALLET_HX + PALLET_HZ * PALLET_HZ);

/** Final "deck" layout of the 8 panels on the roof (2 columns × 4 rows, leaving the pallet bay clear). */
const GRID: [number, number][] = [
  [-1.0, -1.75], [1.0, -1.75],
  [-1.0, -0.9], [1.0, -0.9],
  [-1.0, 0.9], [1.0, 0.9],
  [-1.0, 1.75], [1.0, 1.75],
];

/** Stretch a unit-height cylinder mesh between two points. */
function setCyl(m: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3, tmp: THREE.Vector3) {
  tmp.subVectors(b, a);
  const len = Math.max(tmp.length(), 1e-4);
  m.position.copy(a).addScaledVector(tmp, 0.5);
  m.quaternion.setFromUnitVectors(UP, tmp.divideScalar(len));
  m.scale.set(1, len, 1);
}

interface SceneProps {
  state: HeroState;
  /** When true the camera snaps to its target instead of easing (used for deterministic stills). */
  snapCamera?: boolean;
  shadows: boolean;
}

export function ConstructionScene({ state: S, snapCamera = false, shadows }: SceneProps) {
  // ---------- materials & shared geometry ------------------------------------------------
  const M = useMemo(
    () => ({
      white: new THREE.MeshStandardMaterial({ color: '#f1f1f0', roughness: 0.85 }),
      concrete: new THREE.MeshStandardMaterial({ color: '#e7e7e6', roughness: 0.9 }),
      grey: new THREE.MeshStandardMaterial({ color: '#8d8d92', roughness: 0.7 }),
      darkGrey: new THREE.MeshStandardMaterial({ color: '#5f5f64', roughness: 0.6, metalness: 0.2 }),
      orange: new THREE.MeshStandardMaterial({ color: '#f08a5d', roughness: 0.5 }),
      craneOrange: new THREE.MeshStandardMaterial({ color: '#ee7a3a', roughness: 0.45, metalness: 0.1 }),
      cable: new THREE.MeshStandardMaterial({ color: '#141416', roughness: 0.5 }),
      pendant: new THREE.MeshStandardMaterial({ color: '#3a3a40', roughness: 0.5, metalness: 0.4 }),
      ground: new THREE.MeshStandardMaterial({ color: '#ececee', roughness: 1 }),
      outline: new THREE.MeshBasicMaterial({ color: '#ff6a2b' }),
    }),
    []
  );
  const G = useMemo(
    () => ({
      tower: buildTower(),
      jib: buildJib(),
      pendants: buildPendants(),
      slab: new RoundedBoxGeometry(1.8, 0.092, 0.76, 2, 0.018),
      pallet: new RoundedBoxGeometry(PALLET_HX * 2 + 0.12, PALLET_T, PALLET_HZ * 2 + 0.12, 2, 0.01),
      sling: new THREE.CylinderGeometry(0.013, 0.013, 1, 6),
      hoist: new THREE.CylinderGeometry(0.013, 0.013, 1, 6),
      unitBox: new THREE.BoxGeometry(1, 1, 1),
    }),
    []
  );
  useEffect(
    () => () => {
      Object.values(M).forEach((m) => m.dispose());
      Object.values(G).forEach((g) => g.dispose());
    },
    [M, G]
  );

  // ---------- refs -----------------------------------------------------------------------
  const swing = useRef<THREE.Group>(null);
  const pallet = useRef<THREE.Group>(null);
  const trolley = useRef<THREE.Mesh>(null);
  const slabs = useRef<(THREE.Mesh | null)[]>([]);
  const slings = useRef<(THREE.Mesh | null)[]>([]);
  const hoists = useRef<(THREE.Mesh | null)[]>([]);

  // pendulum + camera runtime state
  const sim = useRef({
    thx: 0, thz: 0, vx: 0, vz: 0,
    prevTx: S.trolleyX, prevV: 0, acc: 0,
    wasLifted: false,
    camPos: new THREE.Vector3(S.camX, S.camY, S.camZ),
    camLook: new THREE.Vector3(S.lookX, S.lookY, S.lookZ),
    fov: S.fov,
    sx: S.shiftX, sy: S.shiftY, zoom: S.zoom,
  });
  const tmp = useMemo(
    () => ({
      a: new THREE.Vector3(), b: new THREE.Vector3(), c: new THREE.Vector3(), d: new THREE.Vector3(),
      q: new THREE.Quaternion(), idq: new THREE.Quaternion(), pos: new THREE.Vector3(),
      look: new THREE.Vector3(), cam: new THREE.Vector3(),
    }),
    []
  );

  const SLING_SIGNS: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]];

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const sm = sim.current;
    const swingG = swing.current;
    const palletG = pallet.current;
    if (!swingG || !palletG) return;

    // ---------- rigging mechanics -------------------------------------------------------
    const tx = S.trolleyX;
    const rigY = S.rigY;
    const rest = tx > -3 ? ROOF_Y : 0; // surface the pallet rests on at the hook's current X
    const carrying = S.attach > 0.5;
    const originY = carrying ? Math.max(rest, rigY - RIG_H) : rest;
    const pl = rigY - originY; // rig-point → pallet height (≤ RIG_H when carrying)
    const lifted = carrying && originY > rest + 0.02;

    // trolley acceleration (smoothed) → drives the pendulum
    const v = (tx - sm.prevTx) / Math.max(dt, 1e-3);
    const accRaw = (v - sm.prevV) / Math.max(dt, 1e-3);
    sm.acc += (Math.max(-8, Math.min(8, accRaw)) - sm.acc) * Math.min(1, dt * 8);
    sm.prevTx = tx;
    sm.prevV = v;

    if (lifted) {
      if (!sm.wasLifted) sm.vx += 0.25; // small kick as the load leaves the ground
      const L = 3.2;
      const w2 = 3.2;
      const damp = 0.55;
      const steps = 3;
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        const ax = -w2 * sm.thx - damp * sm.vx - sm.acc / L + 0.05 * Math.sin(t * 1.1);
        const az = -w2 * sm.thz - damp * sm.vz + 0.035 * Math.sin(t * 0.8 + 1.3);
        sm.vx += ax * h;
        sm.vz += az * h;
        sm.thx = Math.max(-0.3, Math.min(0.3, sm.thx + sm.vx * h));
        sm.thz = Math.max(-0.3, Math.min(0.3, sm.thz + sm.vz * h));
      }
    } else {
      // load resting on a surface: no swing
      sm.thx *= 0.85; sm.thz *= 0.85; sm.vx = 0; sm.vz = 0;
    }
    sm.wasLifted = lifted;

    swingG.position.set(tx, rigY, 0);
    swingG.rotation.set(-sm.thz, 0, sm.thx);
    palletG.position.set(0, -pl, 0);
    swingG.updateMatrixWorld(true);

    // slings: rigging point → pallet corners (or dangling when detached), with slack sag
    const R = tmp.a.set(0, 0, 0);
    SLING_SIGNS.forEach(([sx, sz], i) => {
      const C = tmp.b.set(sx * PALLET_HX, -pl, sz * PALLET_HZ);
      const D = tmp.c.set(sx * 0.22, -0.85, sz * 0.12);
      const E = tmp.d.copy(D).lerp(C, S.attach);
      const dist = E.length();
      const slack = Math.max(0, SLING_LEN - dist);
      const sag = Math.min(0.9, Math.sqrt(0.375 * dist * slack));
      const M1 = new THREE.Vector3().copy(R).add(E).multiplyScalar(0.5);
      M1.y -= sag;
      const s1 = slings.current[i * 2];
      const s2 = slings.current[i * 2 + 1];
      const scratch = new THREE.Vector3();
      if (s1) setCyl(s1, R, M1, scratch);
      if (s2) setCyl(s2, M1, E, scratch);
    });

    // hoist cables: trolley → hook block (world space)
    const topLocal = tmp.a.set(0, 0.8, 0);
    const hookTop = swingG.localToWorld(topLocal);
    [-0.07, 0.07].forEach((dx, i) => {
      const m = hoists.current[i];
      if (!m) return;
      const A = new THREE.Vector3(tx + dx, JIB_Y - 0.4, 0);
      const B = new THREE.Vector3(hookTop.x + dx, hookTop.y, hookTop.z);
      setCyl(m, A, B, tmp.b);
    });
    if (trolley.current) trolley.current.position.set(tx, JIB_Y - 0.28, 0);

    // ---------- panels: ride on the pallet, then fan out into the deck layout ----------
    palletG.getWorldQuaternion(tmp.q);
    for (let i = 0; i < SLAB_N; i++) {
      const m = slabs.current[i];
      if (!m) continue;
      tmp.pos.set(0, PALLET_T + 0.046 + i * SLAB_PITCH, 0).applyMatrix4(palletG.matrixWorld);
      const e = easeInOut(clamp01(S.spread * 1.7 - i * 0.1));
      m.quaternion.copy(tmp.q);
      if (e > 0) {
        const [gx, gz] = GRID[i];
        tmp.look.set(gx, ROOF_Y + 0.046, gz);
        tmp.pos.lerp(tmp.look, e);
        tmp.pos.y += 0.55 * Math.sin(Math.PI * e);
        m.quaternion.slerp(tmp.idq, e);
      }
      m.position.copy(tmp.pos);
    }

    // ---------- camera ---------------------------------------------------------------------
    const k = snapCamera ? 1 : 1 - Math.exp(-dt * 5);
    tmp.cam.set(S.camX, S.camY, S.camZ);
    tmp.look.set(S.lookX, S.lookY, S.lookZ);
    sm.camPos.lerp(tmp.cam, k);
    sm.camLook.lerp(tmp.look, k);
    sm.fov += (S.fov - sm.fov) * k;
    sm.sx += (S.shiftX - sm.sx) * k;
    sm.sy += (S.shiftY - sm.sy) * k;
    sm.zoom += (S.zoom - sm.zoom) * k;

    const cam = state.camera as THREE.PerspectiveCamera;
    cam.position.copy(sm.camLook).addScaledVector(tmp.a.copy(sm.camPos).sub(sm.camLook), sm.zoom);
    cam.lookAt(sm.camLook);
    cam.fov = sm.fov;
    const { width, height } = state.size;
    if (Math.abs(sm.sx) > 1e-3 || Math.abs(sm.sy) > 1e-3) {
      cam.setViewOffset(width, height, sm.sx * width, sm.sy * height, width, height);
    } else {
      cam.clearViewOffset();
    }
    cam.updateProjectionMatrix();
  });

  // ---------- static scene pieces --------------------------------------------------------
  const colX = [-2.4, -0.8, 0.8, 2.4];
  const colZ = [-2.0, 0, 2.0];
  const floorTops = [1.2, 2.4, 3.6];

  const ring = (cx: number, cz: number, hx: number, hz: number, y: number, key: string) => {
    const th = 0.035;
    return (
      <group key={key}>
        <mesh position={[cx, y, cz - hz]} scale={[hx * 2, 0.012, th]} geometry={G.unitBox} material={M.outline} />
        <mesh position={[cx, y, cz + hz]} scale={[hx * 2, 0.012, th]} geometry={G.unitBox} material={M.outline} />
        <mesh position={[cx - hx, y, cz]} scale={[th, 0.012, hz * 2]} geometry={G.unitBox} material={M.outline} />
        <mesh position={[cx + hx, y, cz]} scale={[th, 0.012, hz * 2]} geometry={G.unitBox} material={M.outline} />
      </group>
    );
  };

  return (
    <>
      <color attach="background" args={['#ececee']} />
      <fog attach="fog" args={['#ececee', 26, 58]} />

      {/* light: soft studio environment + one shadow-casting key */}
      <ambientLight intensity={0.55} />
      <hemisphereLight args={['#ffffff', '#d4d4d8', 0.5]} />
      <directionalLight
        position={[8, 16, 9]}
        intensity={2.1}
        castShadow={shadows}
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-camera-left={-16}
        shadow-camera-right={16}
        shadow-camera-top={16}
        shadow-camera-bottom={-16}
        shadow-camera-near={1}
        shadow-camera-far={50}
      />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[0, 8, 6]} scale={[14, 8, 1]} rotation-x={-Math.PI / 3} />
        <Lightformer form="rect" intensity={1.2} position={[-9, 4, 2]} scale={[8, 6, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={0.8} position={[9, 3, -3]} scale={[8, 6, 1]} rotation-y={-Math.PI / 2} />
      </Environment>

      {/* ground */}
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.002, 0]} receiveShadow material={M.ground}>
        <planeGeometry args={[160, 160]} />
      </mesh>
      {!shadows && <ContactShadows position={[0, 0.002, 0]} opacity={0.35} scale={30} blur={2.4} far={8} resolution={512} frames={1} />}

      {/* site outlines on the ground (building footprint + loading yard) */}
      {ring(0, 0, 3.0, 2.6, 0.01, 'o1')}
      {ring(YARD_X, 0, 1.9, 1.5, 0.01, 'o2')}

      {/* ---------- building: 3-storey RCC frame ---------- */}
      <group>
        {colX.flatMap((x) =>
          colZ.map((z) => (
            <mesh key={`${x}${z}`} position={[x, 1.8, z]} castShadow receiveShadow material={M.white}>
              <boxGeometry args={[0.24, 3.6, 0.24]} />
            </mesh>
          ))
        )}
        {floorTops.map((y) => (
          <mesh key={y} position={[0, y - 0.07, 0]} castShadow receiveShadow material={M.concrete}>
            <boxGeometry args={[5.4, 0.14, 4.6]} />
          </mesh>
        ))}
        {/* parapet */}
        {[
          [0, -2.25, 5.4, 0.1],
          [0, 2.25, 5.4, 0.1],
        ].map(([x, z, w, d], i) => (
          <mesh key={`pz${i}`} position={[x, ROOF_Y + 0.08, z]} castShadow material={M.white}>
            <boxGeometry args={[w, 0.16, d]} />
          </mesh>
        ))}
        {[-2.65, 2.65].map((x) => (
          <mesh key={`px${x}`} position={[x, ROOF_Y + 0.08, 0]} castShadow material={M.white}>
            <boxGeometry args={[0.1, 0.16, 4.6]} />
          </mesh>
        ))}
        {/* grey infill walls on levels 1 & 2 (back + sides), echoing the reference */}
        {[1.2, 2.4].map((y) => (
          <group key={`w${y}`}>
            <mesh position={[0, y - 0.55, -2.0]} castShadow receiveShadow material={M.grey}>
              <boxGeometry args={[4.8, 0.7, 0.14]} />
            </mesh>
            <mesh position={[-2.4, y - 0.55, 0]} castShadow receiveShadow material={M.grey}>
              <boxGeometry args={[0.14, 0.7, 4.0]} />
            </mesh>
          </group>
        ))}
        {/* stair/lift core on the roof */}
        <mesh position={[-1.9, ROOF_Y + 0.35, -1.55]} castShadow receiveShadow material={M.white}>
          <boxGeometry args={[0.9, 0.7, 0.9]} />
        </mesh>
      </group>

      {/* site clutter: block stacks & material bays */}
      {[[-3.6, 2.4], [-3.15, 2.4], [-3.6, 2.85]].map(([x, z], i) => (
        <mesh key={`b${i}`} position={[x, 0.18, z]} castShadow receiveShadow material={M.grey}>
          <boxGeometry args={[0.4, 0.36, 0.3]} />
        </mesh>
      ))}
      <mesh position={[3.9, 0.07, 3.1]} castShadow receiveShadow material={M.concrete}>
        <boxGeometry args={[1.8, 0.14, 0.7]} />
      </mesh>

      {/* ---------- tower crane ---------- */}
      <group position={[TOWER_X, 0, 0]}>
        <mesh geometry={G.tower} material={M.craneOrange} castShadow />
        <group position={[0, JIB_Y, 0]}>
          <mesh geometry={G.jib} material={M.craneOrange} castShadow />
          <mesh geometry={G.pendants} material={M.pendant} />
          {/* slew ring, operator cab, machinery, counterweights, jib tip */}
          <mesh position={[0, -0.34, 0]} castShadow material={M.craneOrange}>
            <cylinderGeometry args={[0.5, 0.56, 0.22, 20]} />
          </mesh>
          <mesh position={[0.15, -0.7, 0.62]} castShadow material={M.white}>
            <boxGeometry args={[0.55, 0.55, 0.5]} />
          </mesh>
          <mesh position={[0.15, -0.66, 0.88]} material={M.darkGrey}>
            <boxGeometry args={[0.4, 0.28, 0.02]} />
          </mesh>
          <mesh position={[2.1, 0.0, 0]} castShadow material={M.white}>
            <boxGeometry args={[0.8, 0.45, 0.5]} />
          </mesh>
          {[3.3, 3.75, 4.2].map((x) => (
            <mesh key={x} position={[x, -0.02, 0]} castShadow material={M.grey}>
              <boxGeometry args={[0.38, 0.5, 0.56]} />
            </mesh>
          ))}
          <mesh position={[-13, 0.12, 0]} castShadow material={M.craneOrange}>
            <boxGeometry args={[0.35, 0.3, 0.7]} />
          </mesh>
          <mesh position={[0, 1.95, 0]} material={M.darkGrey}>
            <sphereGeometry args={[0.07, 10, 8]} />
          </mesh>
        </group>
      </group>

      {/* trolley */}
      <mesh ref={trolley} position={[S.trolleyX, JIB_Y - 0.28, 0]} castShadow material={M.craneOrange}>
        <boxGeometry args={[0.42, 0.2, 0.62]} />
      </mesh>
      {[0, 1].map((i) => (
        <mesh
          key={`h${i}`}
          ref={(el) => {
            hoists.current[i] = el;
          }}
          geometry={G.hoist}
          material={M.cable}
        />
      ))}

      {/* ---------- hook rig: hook block + slings + pallet (swings as one body) ---------- */}
      <group ref={swing} position={[S.trolleyX, S.rigY, 0]}>
        {/* hook block (reference: orange teardrop sheave block) */}
        <group position={[0, 0.02, 0]}>
          <mesh position={[0, 0.5, 0]} rotation-x={Math.PI / 2} castShadow material={M.craneOrange}>
            <cylinderGeometry args={[0.2, 0.2, 0.1, 24]} />
          </mesh>
          <mesh position={[0, 0.34, 0]} castShadow material={M.craneOrange}>
            <boxGeometry args={[0.16, 0.26, 0.1]} />
          </mesh>
          <mesh position={[0, 0.2, 0]} castShadow material={M.craneOrange}>
            <boxGeometry args={[0.1, 0.14, 0.14]} />
          </mesh>
          <mesh position={[0, 0.7, 0]} castShadow material={M.craneOrange}>
            <boxGeometry args={[0.1, 0.18, 0.1]} />
          </mesh>
          <mesh position={[0, 0.08, 0]} rotation-x={Math.PI / 2} castShadow material={M.darkGrey}>
            <torusGeometry args={[0.06, 0.015, 8, 16]} />
          </mesh>
        </group>

        {Array.from({ length: 8 }, (_, i) => (
          <mesh
            key={`s${i}`}
            ref={(el) => {
              slings.current[i] = el;
            }}
            geometry={G.sling}
            material={M.cable}
          />
        ))}

        <group ref={pallet}>
          <mesh position={[0, PALLET_T / 2, 0]} castShadow receiveShadow geometry={G.pallet} material={M.darkGrey} />
        </group>
      </group>

      {/* individual panels (world space; ride the pallet, then spread into the deck layout) */}
      {Array.from({ length: SLAB_N }, (_, i) => (
        <mesh
          key={`p${i}`}
          ref={(el) => {
            slabs.current[i] = el;
          }}
          geometry={G.slab}
          material={M.orange}
          castShadow
          receiveShadow
        />
      ))}

      <Worker state={S} position={[YARD_X + 0.35, 0, 1.05]} />
    </>
  );
}
