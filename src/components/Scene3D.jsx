import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function createDustTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  gradient.addColorStop(0, 'rgba(250, 236, 206, 1)');
  gradient.addColorStop(0.32, 'rgba(216, 185, 130, 0.7)');
  gradient.addColorStop(0.7, 'rgba(156, 123, 72, 0.14)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

const KEYFRAMES = [
  { p: 0.0, x: 2.35, y: 0.12, z: 0.0, s: 1.05, ry: 0.0 },
  { p: 0.22, x: -2.45, y: 0.35, z: -0.9, s: 0.88, ry: 1.45 },
  { p: 0.45, x: 2.15, y: -0.25, z: -1.45, s: 0.78, ry: 2.8 },
  { p: 0.68, x: -2.05, y: 0.1, z: -1.15, s: 0.84, ry: 4.1 },
  { p: 0.86, x: 1.6, y: 0.45, z: -1.35, s: 0.82, ry: 5.2 },
  { p: 1.0, x: 0.0, y: 0.3, z: -1.1, s: 0.96, ry: 6.2 },
];

function sampleKeyframes(progress) {
  const t = Math.max(0, Math.min(1, progress));
  let a = KEYFRAMES[0];
  let b = KEYFRAMES[KEYFRAMES.length - 1];
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    if (t >= KEYFRAMES[i].p && t <= KEYFRAMES[i + 1].p) {
      a = KEYFRAMES[i];
      b = KEYFRAMES[i + 1];
      break;
    }
  }
  const span = Math.max(0.0001, b.p - a.p);
  const raw = (t - a.p) / span;
  const e = raw * raw * (3 - 2 * raw);
  return {
    x: a.x + (b.x - a.x) * e,
    y: a.y + (b.y - a.y) * e,
    z: a.z + (b.z - a.z) * e,
    s: a.s + (b.s - a.s) * e,
    ry: a.ry + (b.ry - a.ry) * e,
  };
}

export default function Scene3D() {
  const mountRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    let frameId;
    let pmrem;
    let envRT;
    let disposed = false;

    const cleanupList = [];

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        38,
        window.innerWidth / window.innerHeight,
        0.1,
        80
      );
      camera.position.set(0, 0, 7.6);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      container.appendChild(renderer.domElement);

      // Realistic studio reflections bundled inside Three.js
      pmrem = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envRT = pmrem.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;
      roomEnv.dispose();

      // Warm luxury gallery lighting
      const ambient = new THREE.AmbientLight(0xfff4df, 0.35);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xf6e2bc, 2.2);
      keyLight.position.set(5, 6, 5);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0xd8b982, 16, 20, 1.5);
      rimLight.position.set(-4.5, -2.5, 4);
      scene.add(rimLight);

      const softFill = new THREE.PointLight(0xf5f1e8, 8, 18, 2);
      softFill.position.set(3.5, 3.5, -3.5);
      scene.add(softFill);

      // Main sculptural assembly
      const sculpture = new THREE.Group();
      scene.add(sculpture);

      // 1. Inner brushed champagne-gold torus knot
      const knotGeo = new THREE.TorusKnotGeometry(0.68, 0.056, 220, 24, 2, 3);
      const knotMat = new THREE.MeshStandardMaterial({
        color: 0xd8b982,
        metalness: 0.96,
        roughness: 0.18,
        emissive: 0x261b0b,
        emissiveIntensity: 0.35,
      });
      const knotMesh = new THREE.Mesh(knotGeo, knotMat);
      sculpture.add(knotMesh);
      cleanupList.push(knotGeo, knotMat);

      // 2. Outer translucent smoked-pearl crystal shell
      const shellGeo = new THREE.IcosahedronGeometry(1.16, 1);
      const shellMat = new THREE.MeshPhysicalMaterial({
        color: 0x1d1a1f,
        metalness: 0.12,
        roughness: 0.16,
        transmission: 0.72,
        thickness: 1.5,
        ior: 1.48,
        iridescence: 0.48,
        iridescenceIOR: 1.32,
        transparent: true,
        opacity: 0.92,
      });
      const shellMesh = new THREE.Mesh(shellGeo, shellMat);
      sculpture.add(shellMesh);
      cleanupList.push(shellGeo, shellMat);

      // 3. Geodesic gold filigree wireframe
      const wireBase = new THREE.IcosahedronGeometry(1.38, 1);
      const wireGeo = new THREE.EdgesGeometry(wireBase);
      wireBase.dispose();
      const wireMat = new THREE.LineBasicMaterial({
        color: 0xe6c893,
        transparent: true,
        opacity: 0.24,
      });
      const wireMesh = new THREE.LineSegments(wireGeo, wireMat);
      sculpture.add(wireMesh);
      cleanupList.push(wireGeo, wireMat);

      // 4. Precision orbital rings with gliding pearl & gold beads
      const ringSpecs = [
        { radius: 1.72, tube: 0.0085, rx: 1.18, ry: 0.35, rz: 0.15, speed: 0.32, color: 0xf1dec0, beadCount: 2 },
        { radius: 2.04, tube: 0.007, rx: 0.72, ry: -0.62, rz: 0.48, speed: -0.22, color: 0xd8b982, beadCount: 1 },
        { radius: 2.38, tube: 0.0055, rx: 1.42, ry: 0.24, rz: -0.64, speed: 0.16, color: 0x9c7b48, beadCount: 2 },
      ];

      const beadGeo = new THREE.SphereGeometry(0.055, 24, 24);
      const beadGoldMat = new THREE.MeshStandardMaterial({
        color: 0xf4e3c5,
        metalness: 0.94,
        roughness: 0.14,
        emissive: 0x5c431f,
        emissiveIntensity: 0.4,
      });
      const beadPearlMat = new THREE.MeshPhysicalMaterial({
        color: 0xf5f1e8,
        metalness: 0.15,
        roughness: 0.12,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
      });
      cleanupList.push(beadGeo, beadGoldMat, beadPearlMat);

      const orbitalGroups = ringSpecs.map((spec, idx) => {
        const group = new THREE.Group();
        group.rotation.set(spec.rx, spec.ry, spec.rz);

        const ringGeo = new THREE.TorusGeometry(spec.radius, spec.tube, 12, 160);
        const ringMat = new THREE.MeshStandardMaterial({
          color: spec.color,
          metalness: 0.9,
          roughness: 0.26,
          transparent: true,
          opacity: idx === 2 ? 0.45 : 0.68,
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        group.add(ringMesh);
        cleanupList.push(ringGeo, ringMat);

        for (let b = 0; b < spec.beadCount; b++) {
          const angle = (b / spec.beadCount) * Math.PI * 2;
          const bead = new THREE.Mesh(
            beadGeo,
            (b + idx) % 2 === 0 ? beadGoldMat : beadPearlMat
          );
          bead.position.set(
            Math.cos(angle) * spec.radius,
            Math.sin(angle) * spec.radius,
            0
          );
          if (b === 1) bead.scale.setScalar(0.75);
          group.add(bead);
        }

        sculpture.add(group);
        return { group, speed: spec.speed };
      });

      // 5. Central luminous gold core spark
      const coreGeo = new THREE.OctahedronGeometry(0.18, 0);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0xfff0d4,
        metalness: 1,
        roughness: 0.08,
        emissive: 0xd8b982,
        emissiveIntensity: 0.9,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      sculpture.add(coreMesh);
      cleanupList.push(coreGeo, coreMat);

      // 6. Subtle floating champagne stardust field
      const dustCount = 260;
      const positions = new Float32Array(dustCount * 3);
      for (let i = 0; i < dustCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 18;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 13;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1.5;
      }
      const dustGeo = new THREE.BufferGeometry();
      dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const dustTexture = createDustTexture();
      const dustMat = new THREE.PointsMaterial({
        map: dustTexture,
        size: 0.11,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const dust = new THREE.Points(dustGeo, dustMat);
      scene.add(dust);
      cleanupList.push(dustGeo, dustMat, dustTexture);

      // Smooth state for pointer + scroll parallax
      const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
      const state = { scroll: 0, tScroll: 0 };

      const computeScrollTarget = () => {
        const doc = document.documentElement;
        const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
        state.tScroll = window.scrollY / maxScroll;
      };

      const onPointerMove = (e) => {
        pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1);
      };

      const onResize = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      };

      computeScrollTarget();
      window.addEventListener('scroll', computeScrollTarget, { passive: true });
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('resize', onResize, { passive: true });

      const clock = new THREE.Clock();

      const renderFrame = () => {
        if (disposed) return;

        const elapsed = clock.getElapsedTime();
        const isMobile = window.innerWidth < 860;

        pointer.x += (pointer.tx - pointer.x) * 0.04;
        pointer.y += (pointer.ty - pointer.y) * 0.04;
        state.scroll += (state.tScroll - state.scroll) * 0.055;

        const kf = sampleKeyframes(state.scroll);

        const targetX = isMobile ? kf.x * 0.16 : kf.x * (window.innerWidth < 1200 ? 0.78 : 1);
        const targetY = kf.y + Math.sin(elapsed * 0.55) * 0.12 + pointer.y * 0.22;
        const targetZ = kf.z - (isMobile ? 1.15 : 0);
        const targetScale = isMobile ? kf.s * 0.68 : kf.s;

        sculpture.position.set(targetX + pointer.x * 0.26, targetY, targetZ);
        sculpture.scale.setScalar(targetScale);
        sculpture.rotation.y = kf.ry + elapsed * 0.09 + pointer.x * 0.3;
        sculpture.rotation.x = Math.sin(elapsed * 0.32) * 0.12 - pointer.y * 0.18;

        // Inner layers move independently for depth
        knotMesh.rotation.x = elapsed * 0.18;
        knotMesh.rotation.y = -elapsed * 0.24;
        shellMesh.rotation.y = -elapsed * 0.11;
        shellMesh.rotation.z = elapsed * 0.07;
        wireMesh.rotation.y = elapsed * 0.08;
        wireMesh.scale.setScalar(1 + Math.sin(elapsed * 1.1) * 0.025);
        coreMesh.rotation.y = elapsed * 0.65;
        coreMesh.rotation.x = elapsed * 0.4;

        orbitalGroups.forEach((orb, idx) => {
          orb.group.rotation.z += prefersReduced ? 0 : orb.speed * 0.008;
          orb.group.rotation.x += prefersReduced
            ? 0
            : Math.sin(elapsed * 0.25 + idx) * 0.0006;
        });

        dust.rotation.y = elapsed * 0.018 + pointer.x * 0.05;
        dust.rotation.x = pointer.y * 0.04 + state.scroll * 0.25;

        renderer.render(scene, camera);

        if (!prefersReduced) {
          frameId = window.requestAnimationFrame(renderFrame);
        }
      };

      renderFrame();

      return () => {
        disposed = true;
        if (frameId) window.cancelAnimationFrame(frameId);
        window.removeEventListener('scroll', computeScrollTarget);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        cleanupList.forEach((item) => {
          if (item && typeof item.dispose === 'function') item.dispose();
        });
        if (envRT) envRT.dispose();
        if (pmrem) pmrem.dispose();
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement && renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      setFallback(true);
      return () => {
        disposed = true;
      };
    }
  }, []);

  return (
    <div className="scene-canvas-wrap" aria-hidden="true">
      {fallback ? (
        <div className="scene-fallback" />
      ) : (
        <div ref={mountRef} style={{ width: '100%', height: '100%' }} />
      )}
      <div className="scene-vignette" />
    </div>
  );
}
