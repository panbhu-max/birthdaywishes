/**
 * lib/three-utils.ts
 *
 * Three.js scene bootstrapper + reusable geometry/material helpers.
 * Used by Chapter3_ChemistryLab, Chapter4_Manifestation, Chapter12_HerWorld.
 *
 * Usage:
 *   import { createScene, createStarField, createFloatingOrb } from "@/lib/three-utils";
 */

import * as THREE from "three";

// ── Scene bootstrap ─────────────────────────────────────────

export interface SceneContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  /** Call inside requestAnimationFrame to render one frame */
  render: () => void;
  /** Clean up all Three.js resources */
  dispose: () => void;
}

/**
 * createScene
 * Mounts a Three.js renderer onto a canvas element and returns helpers.
 */
export function createScene(
  canvas: HTMLCanvasElement,
  options: {
    fov?: number;
    near?: number;
    far?: number;
    alpha?: boolean;
    antialias?: boolean;
  } = {}
): SceneContext {
  const {
    fov = 60,
    near = 0.1,
    far = 1000,
    alpha = true,
    antialias = true,
  } = options;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    fov,
    canvas.clientWidth / canvas.clientHeight,
    near,
    far
  );
  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha, antialias });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

  // Resize observer keeps camera/renderer in sync
  const ro = new ResizeObserver(() => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  });
  ro.observe(canvas);

  const render = () => renderer.render(scene, camera);

  const dispose = () => {
    ro.disconnect();
    renderer.dispose();
    scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.geometry?.dispose();
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => m.dispose());
        } else {
          (mesh.material as THREE.Material)?.dispose();
        }
      }
    });
  };

  return { scene, camera, renderer, render, dispose };
}

// ── Star field (Chapter 4 — night sky) ─────────────────────

/**
 * createStarField
 * Returns a Points object scattered across a sphere of `radius`.
 */
export function createStarField(
  count = 2000,
  radius = 80,
  color = 0xffffff
): THREE.Points {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi   = Math.acos(2 * Math.random() - 1);
    const r     = radius * (0.5 + Math.random() * 0.5);

    positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);

    sizes[i] = 0.3 + Math.random() * 1.2;
  }

  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("size",     new THREE.BufferAttribute(sizes, 1));

  const material = new THREE.PointsMaterial({
    color,
    size: 0.15,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.85,
  });

  return new THREE.Points(geometry, material);
}

// ── Floating glowing orb (Chapter 12 — Her World) ──────────

/**
 * createFloatingOrb
 * A sphere with emissive glow, ready to be animated.
 */
export function createFloatingOrb(
  radius = 1,
  color = 0xc9a96e,
  emissiveIntensity = 0.4
): THREE.Mesh {
  const geo = new THREE.SphereGeometry(radius, 32, 32);
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity,
    roughness: 0.4,
    metalness: 0.6,
    transparent: true,
    opacity: 0.9,
  });
  return new THREE.Mesh(geo, mat);
}

// ── Chemistry lab molecule (Chapter 3) ─────────────────────

export interface MoleculeGroup extends THREE.Group {
  /** Animate one frame — call in your rAF loop */
  tick: (elapsed: number) => void;
}

/**
 * createMolecule
 * A central atom + orbiting electrons connected by bond lines.
 */
export function createMolecule(
  atomColor = 0xc9a96e,
  electronColor = 0xb76e79,
  bondColor = 0x4a6a8a
): MoleculeGroup {
  const group = new THREE.Group() as MoleculeGroup;

  // Central nucleus
  const nucleusGeo = new THREE.SphereGeometry(0.35, 32, 32);
  const nucleusMat = new THREE.MeshStandardMaterial({
    color: atomColor,
    emissive: atomColor,
    emissiveIntensity: 0.3,
    roughness: 0.3,
    metalness: 0.7,
  });
  const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
  group.add(nucleus);

  // Electrons + orbits
  const orbitRadii  = [1.2, 1.6, 2.0];
  const orbitTilts  = [0, Math.PI / 4, Math.PI / 2.5];
  const electronMeshes: { mesh: THREE.Mesh; orbitR: number; speed: number; tilt: number }[] = [];

  orbitRadii.forEach((orbitR, idx) => {
    // Orbit ring
    const ringGeo = new THREE.TorusGeometry(orbitR, 0.01, 8, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: bondColor,
      transparent: true,
      opacity: 0.25,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = orbitTilts[idx];
    group.add(ring);

    // Electron
    const eGeo  = new THREE.SphereGeometry(0.1, 16, 16);
    const eMat  = new THREE.MeshStandardMaterial({
      color: electronColor,
      emissive: electronColor,
      emissiveIntensity: 0.5,
    });
    const eMesh = new THREE.Mesh(eGeo, eMat);
    group.add(eMesh);

    electronMeshes.push({
      mesh: eMesh,
      orbitR,
      speed: 0.8 + idx * 0.3,
      tilt: orbitTilts[idx],
    });
  });

  group.tick = (elapsed: number) => {
    electronMeshes.forEach(({ mesh, orbitR, speed, tilt }) => {
      const angle = elapsed * speed;
      mesh.position.x = orbitR * Math.cos(angle);
      mesh.position.y = orbitR * Math.sin(angle) * Math.cos(tilt);
      mesh.position.z = orbitR * Math.sin(angle) * Math.sin(tilt);
    });
    group.rotation.y += 0.003;
  };

  return group;
}

// ── Ambient lighting preset ─────────────────────────────────

/**
 * addCinematicLights
 * Warm key light + cool fill light + soft ambient — matches the
 * deep-navy / gold colour palette of the website.
 */
export function addCinematicLights(scene: THREE.Scene) {
  const ambient = new THREE.AmbientLight(0x0a0e1a, 0.6);
  scene.add(ambient);

  const key = new THREE.PointLight(0xc9a96e, 1.5, 50);
  key.position.set(5, 5, 5);
  scene.add(key);

  const fill = new THREE.PointLight(0x4a6a8a, 0.8, 40);
  fill.position.set(-5, -3, 3);
  scene.add(fill);

  return { ambient, key, fill };
}

// ── Constellation (Grand Finale) ────────────────────────────

export interface ConstellationPoint {
  x: number;
  y: number;
  z: number;
  label?: string;
}

/**
 * createConstellation
 * Builds a set of star Points + LineSegments connecting them.
 * Used in GrandFinale for the PANBHU ❤ RANJITHA constellation.
 */
export function createConstellation(
  points: ConstellationPoint[],
  connections: [number, number][],
  starColor = 0xffd700,
  lineColor = 0xc9a96e
): THREE.Group {
  const group = new THREE.Group();

  // Star sprites
  const starGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(points.length * 3);
  points.forEach((p, i) => {
    positions[i * 3]     = p.x;
    positions[i * 3 + 1] = p.y;
    positions[i * 3 + 2] = p.z;
  });
  starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const starMat = new THREE.PointsMaterial({
    color: starColor,
    size: 0.25,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.95,
  });
  group.add(new THREE.Points(starGeo, starMat));

  // Connection lines
  const linePositions: number[] = [];
  connections.forEach(([a, b]) => {
    linePositions.push(
      points[a].x, points[a].y, points[a].z,
      points[b].x, points[b].y, points[b].z
    );
  });
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute(
    "position",
    new THREE.BufferAttribute(new Float32Array(linePositions), 3)
  );
  const lineMat = new THREE.LineBasicMaterial({
    color: lineColor,
    transparent: true,
    opacity: 0.35,
  });
  group.add(new THREE.LineSegments(lineGeo, lineMat));

  return group;
}