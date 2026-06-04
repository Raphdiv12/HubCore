"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getScrollProgress } from "@/lib/scroll-store";

// ─── Constants ────────────────────────────────────────────────────────────────
const PARTICLE_COUNT = 280;    // 220–350 range; faked density via opacity/depth
const MAX_CONNECTIONS = 14;    // Hard ceiling — architectural restraint, not neural web
const CONNECT_DIST_SQ = 1.6 * 1.6; // Squared for cheap distance check (no sqrt)
const W = 9, H = 6, D = 4;   // Scene bounds in Three.js world units

// ─── Particle initialisation (runs once, outside component) ──────────────────
function buildParticleData() {
  const pos = new Float32Array(PARTICLE_COUNT * 3);
  const vel = new Float32Array(PARTICLE_COUNT * 3);
  const phi = new Float32Array(PARTICLE_COUNT); // per-particle phase offset

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const i3 = i * 3;
    // Distribute across scene bounds — slightly denser toward centre via bias
    pos[i3]   = (Math.random() - 0.5) * W * 2;
    pos[i3+1] = (Math.random() - 0.5) * H * 2;
    pos[i3+2] = (Math.random() - 0.5) * D * 2;

    // Very slow, differentiated drift so no particle moves identically
    vel[i3]   = (Math.random() - 0.5) * 0.0014;
    vel[i3+1] = (Math.random() - 0.5) * 0.0011;
    vel[i3+2] = (Math.random() - 0.5) * 0.0007;

    phi[i] = Math.random() * Math.PI * 2;
  }

  return { pos, vel, phi };
}

// ─── Component ────────────────────────────────────────────────────────────────
export function ParticleField() {
  const ptRef   = useRef<THREE.Points>(null!);
  const lineRef = useRef<THREE.LineSegments>(null!);

  // Particle data lives in a ref — stable, mutable, never triggers re-renders
  const data = useRef(buildParticleData());

  // ── Point geometry ── initialised once from particle data copy
  const pointGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    // Slice creates an independent copy so data.current.pos stays as source-of-truth
    geo.setAttribute(
      "position",
      new THREE.BufferAttribute(data.current.pos.slice(), 3)
    );
    return geo;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Line geometry ── pre-allocated for max connection slots
  const lineGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    // MAX_CONNECTIONS line segments × 2 endpoints × 3 floats (xyz)
    const arr = new Float32Array(MAX_CONNECTIONS * 6);
    geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    geo.setDrawRange(0, 0); // Hidden until scroll threshold reached
    return geo;
  }, []);

  // ── Per-frame update ──────────────────────────────────────────────────────
  useFrame(({ clock }) => {
    if (!ptRef.current || !lineRef.current) return;

    const t      = clock.elapsedTime;
    const scroll = getScrollProgress();

    const { vel, phi } = data.current;
    const pAttr = ptRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const pArr  = pAttr.array as Float32Array;

    // Atmospheric deceleration: motion slows as user scrolls deeper
    const speed = Math.max(0.15, 1.0 - scroll * 0.82);

    // ── Particle motion ──
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const p  = phi[i];

      // Gentle sinusoidal drift — organic, not mechanical
      pArr[i3]   += vel[i3]   * speed + Math.sin(t * 0.22 + p)       * 0.00022;
      pArr[i3+1] += vel[i3+1] * speed + Math.cos(t * 0.17 + p * 0.8) * 0.00016;
      pArr[i3+2] += vel[i3+2] * speed;

      // Soft boundary: particles ease back inward rather than hard-wrap
      if (Math.abs(pArr[i3])   > W) pArr[i3]   *= 0.97;
      if (Math.abs(pArr[i3+1]) > H) pArr[i3+1] *= 0.97;
      if (Math.abs(pArr[i3+2]) > D) pArr[i3+2] *= 0.97;
    }
    pAttr.needsUpdate = true;

    // ── Connection visibility alpha ──
    // Scroll 0.00→0.25: no connections (pure ambient, hero)
    // Scroll 0.25→0.55: lines emerge slowly
    // Scroll 0.55→0.82: sparse lines at full presence
    // Scroll 0.82→1.00: lines resolve away — calm, not climatic
    let alpha = 0;
    if (scroll >= 0.25 && scroll < 0.55) {
      alpha = (scroll - 0.25) / 0.30;           // 0→1 fade in
    } else if (scroll >= 0.55 && scroll < 0.82) {
      alpha = 1.0;                               // Held — sparse but present
    } else if (scroll >= 0.82) {
      alpha = Math.max(0, 1.0 - (scroll - 0.82) / 0.18); // Gentle fade out
    }

    const maxNow = Math.round(alpha * MAX_CONNECTIONS);

    // ── Connection line calculation ──
    const lAttr = lineRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const lArr  = lAttr.array as Float32Array;
    let   connN = 0;

    if (maxNow > 0) {
      // Sample a fraction of particles — selective, not exhaustive (avoids O(n²))
      // This keeps connections sparse and intentional, not a full mesh
      const step = Math.ceil(PARTICLE_COUNT / 48);

      outer: for (let i = 0; i < PARTICLE_COUNT; i += step) {
        const ax = pArr[i*3], ay = pArr[i*3+1], az = pArr[i*3+2];

        for (let j = i + step; j < PARTICLE_COUNT; j += step) {
          if (connN >= maxNow) break outer;

          const dx = pArr[j*3]-ax, dy = pArr[j*3+1]-ay, dz = pArr[j*3+2]-az;
          // Squared distance — cheaper than sqrt, compare against squared threshold
          if (dx*dx + dy*dy + dz*dz < CONNECT_DIST_SQ) {
            const c = connN * 6;
            lArr[c]   = ax;           lArr[c+1] = ay;           lArr[c+2] = az;
            lArr[c+3] = pArr[j*3];   lArr[c+4] = pArr[j*3+1]; lArr[c+5] = pArr[j*3+2];
            connN++;
          }
        }
      }
    }

    // Zero out any slots beyond current count to prevent ghost lines
    for (let i = connN; i < MAX_CONNECTIONS; i++) {
      const c = i * 6;
      lArr[c]=lArr[c+1]=lArr[c+2]=lArr[c+3]=lArr[c+4]=lArr[c+5]=0;
    }

    lAttr.needsUpdate = true;
    lineRef.current.geometry.setDrawRange(0, connN * 2);

    // Line opacity: low ceiling (0.28 max) — tension, not decoration
    const lMat = lineRef.current.material as THREE.LineBasicMaterial;
    lMat.opacity = alpha * 0.28;
  });

  return (
    <>
      {/* Particles — warm forest tone, depth-attenuated via fog */}
      <points ref={ptRef} geometry={pointGeo}>
        <pointsMaterial
          color="#1A3828"       // Slightly lighter than accent for depth contrast
          size={0.022}
          sizeAttenuation       // Particles farther from camera appear smaller
          transparent
          opacity={0.48}
          depthWrite={false}   // Prevent z-fighting between overlapping particles
        />
      </points>

      {/* Sparse connection lines — architectural tension, not a network */}
      <lineSegments ref={lineRef} geometry={lineGeo}>
        <lineBasicMaterial
          color="#122A1E"
          transparent
          opacity={0}           // Driven dynamically in useFrame
          depthWrite={false}
        />
      </lineSegments>
    </>
  );
}
