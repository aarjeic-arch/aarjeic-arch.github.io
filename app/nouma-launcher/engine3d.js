/* ============================================================================
 * NOUMA Launcher — 3-D engine (faithful JS port of the Android engines)
 * Sources:
 *   engine/SphereMathEngine.kt  — Fibonacci golden-angle lattice, perspective
 *                                 projection (900), scale 0.35–1.4, hit test
 *   engine/PolyhedraEngine.kt   — cube 6-face grids (half-edge = radius*0.82),
 *                                 pyramid 4 triangular faces (widening rows),
 *                                 wireframe edges
 * All coordinates share the Android right-handed space (y up, camera on -z),
 * so projection / rotation / hit-testing behave identically.
 * ==========================================================================*/
'use strict';

const Engine3D = (() => {

  /* ── SphereMathEngine ─────────────────────────────────────────────────── */

  const PHI = Math.PI * (3.0 - Math.sqrt(5.0)); // Golden Angle ≈ 137.5°

  /**
   * Fibonacci Lattice — optimal uniform distribution of `count` points on a
   * sphere of `radius`; no clustering at the poles.
   */
  function calculateSpherePositions(count, radius) {
    if (count <= 0) return [];
    if (count === 1) return [{ x: 0, y: 0, z: 0 }];
    const out = new Array(count);
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = PHI * i;
      out[i] = {
        x: Math.cos(theta) * radiusAtY * radius,
        y: y * radius,
        z: Math.sin(theta) * radiusAtY * radius
      };
    }
    return out;
  }

  /**
   * Perspective projection. perspective = 900, scale clamped 0.35–1.4,
   * alpha derived from scale and clamped 0.25–1 (exact Android formulas).
   */
  function project(p, centerX, centerY, perspective = 900, minScale = 0.35, maxScale = 1.4) {
    const distance = perspective + p.z;
    const scale = clamp(perspective / distance, minScale, maxScale);
    return {
      x: centerX + p.x * scale,
      y: centerY + p.y * scale,
      scale,
      alpha: clamp((scale - minScale) / (maxScale - minScale), 0.25, 1),
      depth: p.z
    };
  }

  /**
   * Closest icon within `hitRadius * scale` of the tap; prefers the
   * front-most (largest scale) via score = distSq - scale * 1000.
   */
  function hitTest(tapX, tapY, projected, hitRadius = 90) {
    let bestIdx = -1;
    let bestScore = Infinity;
    for (let i = 0; i < projected.length; i++) {
      const p = projected[i];
      const dx = tapX - p.x;
      const dy = tapY - p.y;
      const distSq = dx * dx + dy * dy;
      const r = hitRadius * p.scale;
      if (distSq <= r * r) {
        const score = distSq - p.scale * 1000;
        if (score < bestScore) {
          bestScore = score;
          bestIdx = i;
        }
      }
    }
    return bestIdx >= 0 ? bestIdx : null;
  }

  /* ── Rotations (Point3D.rotatedX / rotatedY equivalents) ─────────────── */

  function rotatedX(p, a) {
    const c = Math.cos(a), s = Math.sin(a);
    return { x: p.x, y: p.y * c - p.z * s, z: p.y * s + p.z * c };
  }
  function rotatedY(p, a) {
    const c = Math.cos(a), s = Math.sin(a);
    return { x: p.x * c + p.z * s, y: p.y, z: -p.x * s + p.z * c };
  }

  /* ── PolyhedraEngine — cube ───────────────────────────────────────────── */

  /**
   * Evenly spreads `count` anchors over the six faces of a cube whose
   * half-edge is radius * 0.82. Each face hosts an m×m grid; anchors sit a
   * hair above the surface (skin = h * 1.04) so icons never z-fight.
   */
  function calculateCubePositions(count, radius) {
    if (count <= 0) return [];
    if (count === 1) return [{ x: 0, y: 0, z: 0 }];

    const h = radius * 0.82;
    const skin = h * 1.04;
    const perFace = Math.ceil(count / 6);
    const m = Math.ceil(Math.sqrt(perFace)); // grid side per face
    const slots = m * m;

    const out = new Array(count);
    for (let i = 0; i < count; i++) {
      const face = Math.min(Math.floor(i / slots), 5);
      const slot = i % slots;
      const gx = slot % m;
      const gy = Math.floor(slot / m);
      const u = ((gx + 0.5) / m - 0.5) * 2 * h;
      const v = ((gy + 0.5) / m - 0.5) * 2 * h;
      switch (face) {
        case 0: out[i] = { x: u, y: v, z: skin }; break;          // front  (+z)
        case 1: out[i] = { x: -u, y: v, z: -skin }; break;        // back   (-z)
        case 2: out[i] = { x: skin, y: v, z: -u }; break;         // right  (+x)
        case 3: out[i] = { x: -skin, y: v, z: u }; break;         // left   (-x)
        case 4: out[i] = { x: u, y: -skin, z: -v }; break;        // top    (-y is up)
        default: out[i] = { x: u, y: skin, z: v }; break;         // bottom (+y)
      }
    }
    return out;
  }

  /** The 12 cube edges for the wireframe skeleton. */
  function cubeEdges(radius) {
    const h = radius * 0.82;
    const v = [
      { x: -h, y: -h, z: -h }, { x: h, y: -h, z: -h }, { x: h, y: -h, z: h }, { x: -h, y: -h, z: h },
      { x: -h, y: h, z: -h },  { x: h, y: h, z: -h },  { x: h, y: h, z: h },  { x: -h, y: h, z: h }
    ];
    const idx = [
      [0, 1], [1, 2], [2, 3], [3, 0],   // top face
      [4, 5], [5, 6], [6, 7], [7, 4],   // bottom face
      [0, 4], [1, 5], [2, 6], [3, 7]    // pillars
    ];
    return idx.map(([a, b]) => [v[a], v[b]]);
  }

  /* ── PolyhedraEngine — pyramid ────────────────────────────────────────── */

  /** Apex + 4 base corners (counter-clockwise, seen from above). */
  function pyramidVertices(radius) {
    const apex = { x: 0, y: -radius * 0.95, z: 0 };
    const b = radius * 0.80;
    const baseY = radius * 0.55;
    const base = [
      { x: -b, y: baseY, z: b },
      { x: b, y: baseY, z: b },
      { x: b, y: baseY, z: -b },
      { x: -b, y: baseY, z: -b }
    ];
    return { apex, base };
  }

  /**
   * Evenly spreads `count` anchors over the four triangular faces of a
   * square pyramid (apex up, base down). Each face fills horizontal rows
   * that widen towards the base — 1 anchor in the top row, then 2, 3…
   */
  function calculatePyramidPositions(count, radius) {
    if (count <= 0) return [];
    if (count === 1) return [{ x: 0, y: 0, z: 0 }];

    const { apex, base } = pyramidVertices(radius);
    const perFace = Math.ceil(count / 4);
    // smallest R with rows 1..R holding >= perFace anchors: R(R+1)/2 >= perFace
    let rows = 1;
    while ((rows * (rows + 1)) / 2 < perFace) rows++;

    const out = [];
    for (let face = 0; face < 4; face++) {
      const b1 = base[face];
      const b2 = base[(face + 1) % 4];
      for (let r = 1; r <= rows; r++) {
        const t = r / (rows + 0.35); // 0 → apex, 1 → base edge
        for (let k = 0; k < r; k++) {
          if (out.length >= (face + 1) * perFace || out.length >= count) break;
          const u = (k + 0.5) / r; // position along the row
          const bx = b1.x + u * (b2.x - b1.x);
          const by = b1.y + u * (b2.y - b1.y);
          const bz = b1.z + u * (b2.z - b1.z);
          out.push({
            x: apex.x + t * (bx - apex.x),
            y: apex.y + t * (by - apex.y),
            z: apex.z + t * (bz - apex.z)
          });
        }
        if (out.length >= (face + 1) * perFace || out.length >= count) break;
      }
      if (out.length >= count) break;
    }
    // Defensive: geometric edge cases should never leave us short
    while (out.length < count) out.push({ ...base[out.length % 4] });
    return out;
  }

  /** The 8 pyramid edges (4 base + 4 slant) for the wireframe skeleton. */
  function pyramidEdges(radius) {
    const { apex, base } = pyramidVertices(radius);
    const edges = [];
    for (let i = 0; i < 4; i++) {
      edges.push([base[i], base[(i + 1) % 4]]); // base square
      edges.push([apex, base[i]]);              // slant edges
    }
    return edges;
  }

  /* ── helpers ──────────────────────────────────────────────────────────── */

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

  return {
    PHI,
    calculateSpherePositions,
    calculateCubePositions,
    calculatePyramidPositions,
    cubeEdges,
    pyramidEdges,
    project,
    hitTest,
    rotatedX,
    rotatedY,
    clamp
  };
})();
