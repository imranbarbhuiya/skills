#!/usr/bin/env bun
/**
 * Headless 3D walk, stair-climb and collision check for a house-concept project.
 * Usage: bun scripts/check-walk.ts [project-dir]
 *
 * Imports `src/model.ts` and `src/three/navigation.ts` directly (no browser or npm install needed) and checks:
 * 1. `check()` geometry self-checks pass
 * 2. Every "Go to" place resolves on its intended level
 * 3. Every dog-leg stair climbs cleanly up to the roof and back down (with phase 2 on and off)
 * 4. Roof parapets stop the walker from stepping off the terrace
 */
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const dir = resolve(process.argv[2] ?? process.cwd());
const model = await import(pathToFileURL(resolve(dir, "src/model.ts")).href);
const nav = await import(pathToFileURL(resolve(dir, "src/three/navigation.ts")).href);

const { FLOOR, HOUSE, MODEL_P2, PLINTH, STAIRS, check } = model;
const { EYE_HEIGHT, findFreeSpot, getPlaces, roomAt, stepWalker } = nav;

let passed = 0;
let failed = 0;
const assert = (cond: boolean, msg: string) => {
  if (cond) { passed++; console.log(`PASS: ${msg}`); }
  else { failed++; console.error(`FAIL: ${msg}`); }
};

function walkPath(w: { x: number; y: number; footZ: number; eyeZ: number; yaw: number; pitch: number }, pts: [number, number][], phase2: boolean) {
  for (const [tx, ty] of pts) {
    for (let i = 0; i < 250; i++) {
      const dx = tx - w.x, dy = ty - w.y, d = Math.hypot(dx, dy);
      if (d < 0.25) break;
      const step = Math.min(0.4, d);
      stepWalker(w, (dx / d) * step, (dy / d) * step, phase2, false);
    }
  }
}

// 1. Model geometry checks
const errs: string[] = check();
assert(errs.length === 0, errs.length ? `model check(): ${errs.join("; ")}` : "model check() passes");

const phases = MODEL_P2 ? [true, false] : [true];
for (const phase2 of phases) {
  const tag = phase2 ? "phase2=on" : "phase2=off";

  // 2. Every Go-to spot lands on its expected level
  const places = getPlaces().filter((p: { phase2?: boolean }) => phase2 || !p.phase2);
  for (const p of places) {
    const targetZ = p.level === 1 ? FLOOR : 0;
    const [x, y, z] = findFreeSpot(p.at[0], p.at[1], targetZ, phase2);
    const ok = p.level === 1 ? Math.abs(z - FLOOR) < 0.2 : z <= 0.2 && z >= -PLINTH - 0.2;
    assert(ok, `[${tag}] Go to "${p.name}" -> z=${z.toFixed(2)} (${roomAt(x, y, z, phase2).room})`);
  }

  // 3. Climb every dog-leg stair up to the roof and back down
  STAIRS.forEach((d: typeof STAIRS[number], idx: number) => {
    const alongY = d.spec.axis === "y";
    const pt = (a: number, c: number): [number, number] => (alongY ? [c, a] : [a, c]);
    const c1 = (d.flight1[0] + d.flight1[1]) / 2;
    const c2 = (d.flight2[0] + d.flight2[1]) / 2;
    const landMid = (d.landing[0] + d.landing[1]) / 2;
    const footA = d.start - d.dir * 1.4;
    const topA = d.start - d.dir * 1.6;

    const footPt = pt(footA, c1);
    const [sx, sy, sz] = findFreeSpot(footPt[0], footPt[1], d.spec.outside ? -PLINTH : 0, phase2);
    const w = { x: sx, y: sy, footZ: sz, eyeZ: sz + EYE_HEIGHT, yaw: 0, pitch: 0 };

    // Climb up: flight 1 → landing → flight 2 → step onto roof
    walkPath(w, [pt(landMid, c1), pt(landMid, c2), pt(topA, c2)], phase2);
    assert(Math.abs(w.footZ - FLOOR) < 0.2, `[${tag}] stair #${idx + 1} climbs up to roof (z=${w.footZ.toFixed(2)})`);

    // Walk back down: flight 2 → landing → flight 1 → ground/plinth
    walkPath(w, [pt(landMid, c2), pt(landMid, c1), pt(footA, c1)], phase2);
    assert(w.footZ <= 0.2, `[${tag}] stair #${idx + 1} walks back down (z=${w.footZ.toFixed(2)})`);
  });

  // 4. Roof parapet holds the walker on the terrace
  const roof1 = HOUSE.roofs.find((r: { phase: number; slabOnly?: boolean }) => r.phase === 1 && !r.slabOnly)?.r;
  if (roof1) {
    const cx = (roof1.x0 + roof1.x1) / 2, cy = (roof1.y0 + roof1.y1) / 2;
    const [rx, ry, rz] = findFreeSpot(cx, cy, FLOOR, phase2);
    const w = { x: rx, y: ry, footZ: rz, eyeZ: rz + EYE_HEIGHT, yaw: 0, pitch: 0 };
    // Try walking far past the roof's outer edges
    walkPath(w, [[roof1.x0 - 15, ry]], phase2);
    assert(Math.abs(w.footZ - FLOOR) < 0.2, `[${tag}] west roof edge stops walker (x=${w.x.toFixed(2)}, z=${w.footZ.toFixed(2)})`);
    walkPath(w, [[rx, roof1.y0 - 15]], phase2);
    assert(Math.abs(w.footZ - FLOOR) < 0.2, `[${tag}] south roof edge stops walker (y=${w.y.toFixed(2)}, z=${w.footZ.toFixed(2)})`);
  }
}

console.log(`\nSummary: ${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
