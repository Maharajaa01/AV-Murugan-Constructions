import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { JIB_Y } from './heroState';

type V3 = [number, number, number];
const UP = new THREE.Vector3(0, 1, 0);

/** A thin cylinder between two points (lattice member). */
function beam(a: V3, b: V3, r: number): THREE.BufferGeometry {
  const A = new THREE.Vector3(...a);
  const B = new THREE.Vector3(...b);
  const dir = B.clone().sub(A);
  const len = dir.length();
  const g = new THREE.CylinderGeometry(r, r, len, 5, 1);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, dir.normalize()));
  g.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2);
  return g;
}

function merge(list: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const merged = mergeGeometries(list, false);
  list.forEach((g) => g.dispose());
  return merged ?? new THREE.BufferGeometry();
}

/** Lattice mast + outriggers. Origin = crane base. */
export function buildTower(): THREE.BufferGeometry {
  const gs: THREE.BufferGeometry[] = [];
  const w = 0.3;
  const TH = JIB_Y - 0.3;
  const n = 20;
  const dh = TH / n;
  const c: [number, number][] = [[-w, -w], [w, -w], [w, w], [-w, w]];

  c.forEach(([x, z]) => gs.push(beam([x, 0, z], [x, TH, z], 0.035)));
  for (let i = 0; i <= n; i++) {
    const y = i * dh;
    for (let k = 0; k < 4; k++) {
      const [x1, z1] = c[k];
      const [x2, z2] = c[(k + 1) % 4];
      gs.push(beam([x1, y, z1], [x2, y, z2], 0.016));
      if (i < n) {
        const flip = (i + k) % 2 === 0;
        gs.push(
          flip
            ? beam([x1, y, z1], [x2, y + dh, z2], 0.014)
            : beam([x2, y, z2], [x1, y + dh, z1], 0.014)
        );
      }
    }
  }
  // Outrigger legs + ground frame
  c.forEach(([x, z], k) => {
    const fx = x * 4.2;
    const fz = z * 4.2;
    gs.push(beam([x, 1.6, z], [fx, 0.05, fz], 0.045));
    gs.push(beam([x, 0.9, z], [fx, 0.05, fz], 0.03));
    const [nx, nz] = c[(k + 1) % 4];
    gs.push(beam([fx, 0.05, fz], [nx * 4.2, 0.05, nz * 4.2], 0.04));
  });
  return merge(gs);
}

/** Jib (reaches toward -X), counter-jib (+X) and apex frame. Origin = tower axis at JIB_Y. */
export function buildJib(): THREE.BufferGeometry {
  const gs: THREE.BufferGeometry[] = [];
  const L = 13;
  const step = 0.5;
  const top = 0.3;
  const bot = -0.12;
  const hw = 0.3;
  // chords
  gs.push(beam([0, top, 0], [-L, top - 0.08, 0], 0.035));
  gs.push(beam([0, bot, -hw], [-L, bot, -hw], 0.035));
  gs.push(beam([0, bot, hw], [-L, bot, hw], 0.035));
  for (let x = 0; x < L; x += step) {
    const xj = x + step;
    const tTop = top - 0.08 * (x / L);
    const tTopJ = top - 0.08 * (xj / L);
    gs.push(beam([-x, tTop, 0], [-xj, bot, -hw], 0.014));
    gs.push(beam([-x, tTop, 0], [-xj, bot, hw], 0.014));
    gs.push(beam([-xj, tTopJ, 0], [-xj, bot, -hw], 0.012));
    gs.push(beam([-xj, tTopJ, 0], [-xj, bot, hw], 0.012));
    gs.push(beam([-x, bot, -hw], [-xj, bot, hw], 0.01));
  }
  // counter-jib
  const CL = 4.4;
  const ct = 0.14;
  const cb = -0.14;
  [-hw, hw].forEach((z) => {
    gs.push(beam([0, ct, z], [CL, ct, z], 0.035));
    gs.push(beam([0, cb, z], [CL, cb, z], 0.035));
  });
  for (let x = 0; x < CL; x += 0.55) {
    const xj = Math.min(CL, x + 0.55);
    [-hw, hw].forEach((z) => gs.push(beam([x, cb, z], [xj, ct, z], 0.014)));
    gs.push(beam([xj, ct, -hw], [xj, ct, hw], 0.014));
    gs.push(beam([xj, cb, -hw], [xj, cb, hw], 0.014));
  }
  // apex (cat-head)
  const apexY = 1.9;
  [[-hw, -hw], [hw, -hw], [hw, hw], [-hw, hw]].forEach(([x, z]) => {
    gs.push(beam([x, 0.1, z], [x * 0.25, apexY, z * 0.25], 0.035));
  });
  for (let i = 1; i < 6; i++) {
    const y = 0.1 + (apexY - 0.1) * (i / 6);
    const s = 1 - (i / 6) * 0.75;
    const p: [number, number][] = [[-hw, -hw], [hw, -hw], [hw, hw], [-hw, hw]];
    for (let k = 0; k < 4; k++) {
      const a = p[k];
      const b = p[(k + 1) % 4];
      gs.push(beam([a[0] * s, y, a[1] * s], [b[0] * s, y, b[1] * s], 0.014));
    }
  }
  return merge(gs);
}

/** Pendant (tie) cables from the apex to the jib and counter-jib — thin, dark. */
export function buildPendants(): THREE.BufferGeometry {
  const apex: V3 = [0, 1.9, 0];
  return merge([
    beam(apex, [-4.6, 0.25, 0], 0.016),
    beam(apex, [-9.6, 0.2, 0], 0.016),
    beam(apex, [3.8, 0.14, 0], 0.02),
    beam(apex, [4.3, 0.14, 0], 0.02),
  ]);
}
