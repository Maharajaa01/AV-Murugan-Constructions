import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { HeroState } from './heroState';

interface WorkerProps {
  state: HeroState;
  position: [number, number, number];
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const sstep = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/**
 * Stylised site worker (white mannequin, orange hi-vis vest, yellow helmet) built from primitives.
 * Faces -Z. Feet stay planted; arms, torso and head are animated to "guide" the lift.
 */
export function Worker({ state, position }: WorkerProps) {
  const root = useRef<THREE.Group>(null);
  const torso = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);
  const elbowL = useRef<THREE.Group>(null);
  const elbowR = useRef<THREE.Group>(null);

  const mats = useMemo(
    () => ({
      white: new THREE.MeshStandardMaterial({ color: '#f4f4f2', roughness: 0.55 }),
      vest: new THREE.MeshStandardMaterial({ color: '#f26a3d', roughness: 0.6 }),
      stripe: new THREE.MeshStandardMaterial({ color: '#d9e44a', roughness: 0.5, emissive: '#6d7410', emissiveIntensity: 0.25 }),
      helmet: new THREE.MeshStandardMaterial({ color: '#f5c542', roughness: 0.35 }),
      boot: new THREE.MeshStandardMaterial({ color: '#8c8c90', roughness: 0.7 }),
    }),
    []
  );

  const pose = useRef({ lx: 0, lz: 0, le: 0, rx: 0, rz: 0, re: 0 });
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame((s, delta) => {
    const t = s.clock.elapsedTime;
    const p = state.p;
    const k = 1 - Math.exp(-delta * 6);

    // ---- target arm pose by scroll beat -------------------------------------------------
    // Beat 0–1  : right arm beckons the hook down, left hand rests on the pallet edge.
    // Beat 1–3  : both arms raised toward the load, signalling "take the strain / lift".
    // Beat 3–4.4: right arm sweeps sideways to steer the load, left on hip.
    // Beat 4.4+ : arms relax, small "all good" gesture.
    const beckon = 1 - sstep(0.85, 1.25, p);
    const raise = sstep(0.85, 1.4, p) * (1 - sstep(3.0, 3.4, p));
    const steer = sstep(3.0, 3.4, p) * (1 - sstep(4.3, 4.8, p));
    const relax = sstep(4.3, 4.9, p);

    const wave = Math.sin(t * 3.2);
    const slow = Math.sin(t * 1.6);

    let rz = 0.12;
    let rx = 0.05;
    let re = 0.1;
    let lz = -0.12;
    let lx = 0.05;
    let le = 0.1;

    // beckon: right arm up & out, forearm waving downward
    rz += beckon * (2.2 + wave * 0.12);
    re += beckon * (-0.6 + wave * 0.5);
    lx += beckon * 1.25; // left reaches forward to pallet
    le += beckon * 0.1;

    // raise: both arms up, hands pointing at load
    rz += raise * (2.5 + slow * 0.1);
    lz += raise * (-2.5 - slow * 0.1);
    rx += raise * 0.25;
    lx += raise * 0.25;
    re += raise * (-0.2 + wave * 0.15);
    le += raise * (-0.2 - wave * 0.15);

    // steer: right arm sweeps left→right, left hand on hip
    rz += steer * (1.7 + Math.sin(t * 1.8) * 0.45);
    rx += steer * 0.5;
    re += steer * -0.3;
    lz += steer * -0.45;
    le += steer * 1.5;

    // relax: arms hang, tiny settle
    rz += relax * (0.1 + slow * 0.03);
    lz += relax * (-0.1 - slow * 0.03);

    const ps = pose.current;
    ps.rz += (rz - ps.rz) * k;
    ps.rx += (rx - ps.rx) * k;
    ps.re += (re - ps.re) * k;
    ps.lz += (lz - ps.lz) * k;
    ps.lx += (lx - ps.lx) * k;
    ps.le += (le - ps.le) * k;

    if (armR.current) armR.current.rotation.set(ps.rx, 0, ps.rz);
    if (armL.current) armL.current.rotation.set(ps.lx, 0, ps.lz);
    if (elbowR.current) elbowR.current.rotation.set(-Math.max(0, ps.re), 0, 0);
    if (elbowL.current) elbowL.current.rotation.set(-Math.max(0, ps.le), 0, 0);

    // ---- head tracks the hook -----------------------------------------------------------
    if (head.current && root.current) {
      tmp.set(state.trolleyX - position[0], state.rigY - (position[1] + 0.85), 0 - position[2]);
      const yaw = -Math.atan2(tmp.x, -tmp.z);
      const pitch = Math.atan2(tmp.y, Math.hypot(tmp.x, tmp.z));
      head.current.rotation.y += (clamp(yaw, -1.0, 1.0) - head.current.rotation.y) * k;
      head.current.rotation.x += (clamp(pitch, -0.2, 0.75) - head.current.rotation.x) * k;
    }

    // ---- body motion (grounded: only the upper body moves) -----------------------------
    if (torso.current && head.current) {
      torso.current.rotation.y += (clamp(head.current.rotation.y * 0.35, -0.4, 0.4) - torso.current.rotation.y) * k;
      torso.current.rotation.z = Math.sin(t * 1.1) * 0.015;
      const breathe = 1 + Math.sin(t * 1.9) * 0.012;
      torso.current.scale.set(1, breathe, 1);
    }
  });

  const cap = (r: number, l: number) => <capsuleGeometry args={[r, l, 4, 10]} />;

  const arm = (
    side: 1 | -1,
    shoulder: React.RefObject<THREE.Group | null>,
    elbow: React.RefObject<THREE.Group | null>
  ) => (
    <group ref={shoulder} position={[side * 0.165, 0.76, 0]}>
      <mesh position={[0, -0.095, 0]} castShadow material={mats.white}>
        {cap(0.034, 0.13)}
      </mesh>
      <group ref={elbow} position={[0, -0.19, 0]}>
        <mesh position={[0, -0.085, 0]} castShadow material={mats.white}>
          {cap(0.03, 0.11)}
        </mesh>
        <mesh position={[0, -0.185, 0]} castShadow material={mats.white}>
          <sphereGeometry args={[0.036, 12, 10]} />
        </mesh>
      </group>
    </group>
  );

  return (
    <group ref={root} position={position}>
      {/* legs + boots */}
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.065, 0, 0]}>
          <mesh position={[0, 0.27, 0]} castShadow material={mats.white}>
            {cap(0.052, 0.34)}
          </mesh>
          <mesh position={[0, 0.03, -0.02]} castShadow material={mats.boot}>
            <boxGeometry args={[0.09, 0.06, 0.15]} />
          </mesh>
        </group>
      ))}
      {/* pelvis */}
      <mesh position={[0, 0.5, 0]} castShadow material={mats.white}>
        <boxGeometry args={[0.24, 0.1, 0.14]} />
      </mesh>

      {/* upper body (animated) */}
      <group ref={torso} position={[0, 0.5, 0]}>
        <group position={[0, -0.5, 0]}>
          <mesh position={[0, 0.66, 0]} castShadow material={mats.white}>
            {cap(0.1, 0.1)}
          </mesh>
          {/* hi-vis vest */}
          <mesh position={[0, 0.66, 0]} castShadow material={mats.vest}>
            <boxGeometry args={[0.285, 0.27, 0.175]} />
          </mesh>
          {[-1, 1].map((z) => (
            <group key={z}>
              <mesh position={[-0.07, 0.66, z * 0.0885]} material={mats.stripe}>
                <boxGeometry args={[0.03, 0.27, 0.004]} />
              </mesh>
              <mesh position={[0.07, 0.66, z * 0.0885]} material={mats.stripe}>
                <boxGeometry args={[0.03, 0.27, 0.004]} />
              </mesh>
              <mesh position={[0, 0.6, z * 0.0885]} material={mats.stripe}>
                <boxGeometry args={[0.285, 0.03, 0.004]} />
              </mesh>
            </group>
          ))}
          {arm(1, armR, elbowR)}
          {arm(-1, armL, elbowL)}
          {/* neck + head + helmet */}
          <group ref={head} position={[0, 0.83, 0]}>
            <mesh position={[0, 0.02, 0]} castShadow material={mats.white}>
              <cylinderGeometry args={[0.028, 0.032, 0.05, 10]} />
            </mesh>
            <mesh position={[0, 0.1, 0]} castShadow material={mats.white}>
              <sphereGeometry args={[0.07, 16, 14]} />
            </mesh>
            <mesh position={[0, 0.125, 0]} castShadow material={mats.helmet}>
              <sphereGeometry args={[0.083, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
            </mesh>
            <mesh position={[0, 0.123, 0]} castShadow material={mats.helmet}>
              <cylinderGeometry args={[0.095, 0.095, 0.012, 20]} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}
