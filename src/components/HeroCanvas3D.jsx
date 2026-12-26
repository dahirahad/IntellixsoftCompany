import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Lightweight, genuine Three.js 3D centerpiece tailored strictly to Intellixsoft's
 * indigo (#17152b / #2e2a58), cream (#f3efe6), and lime (#a8e10c) brand palette.
 * Gracefully falls back if WebGL is unavailable or reduced-motion is preferred.
 */
export function HeroCanvas3D({ variant = 'hero', className = '' }) {
  const mountRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallScreen = window.innerWidth < 768;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isSmallScreen, powerPreference: 'high-performance' });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 460;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1.25 : 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, variant === 'cta' ? 6.4 : 5.9);

    // Brand-aligned lighting
    const ambient = new THREE.AmbientLight(0xf3efe6, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xa8e10c, 2.2);
    keyLight.position.set(5, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x8e89c4, 1.8);
    rimLight.position.set(-5, -3, 3);
    scene.add(rimLight);

    const group = new THREE.Group();
    scene.add(group);

    // Core sculpted torus-knot in deep glossy indigo
    const knotGeo = new THREE.TorusKnotGeometry(variant === 'cta' ? 1.05 : 1.15, 0.34, isSmallScreen ? 64 : 112, 18);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0x2e2a58,
      emissive: 0x17152b,
      emissiveIntensity: 0.4,
      roughness: 0.24,
      metalness: 0.62,
      clearcoat: 0.8,
      clearcoatRoughness: 0.18,
    });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    group.add(knot);

    // Outer crystalline lime wireframe icosahedron
    const shellGeo = new THREE.IcosahedronGeometry(variant === 'cta' ? 1.9 : 2.15, 1);
    const wireGeo = new THREE.WireframeGeometry(shellGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xa8e10c,
      transparent: true,
      opacity: variant === 'cta' ? 0.28 : 0.34,
    });
    const wireShell = new THREE.LineSegments(wireGeo, wireMat);
    group.add(wireShell);

    // Orbiting tilted precision ring
    const ringGeo = new THREE.TorusGeometry(variant === 'cta' ? 2.2 : 2.45, 0.018, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf3efe6,
      transparent: true,
      opacity: 0.25,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.38;
    ring.rotation.y = Math.PI * 0.15;
    group.add(ring);

    // Orbiting lime accent nodes
    const nodeGeo = new THREE.OctahedronGeometry(0.11, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xa8e10c,
      emissive: 0xa8e10c,
      emissiveIntensity: 0.75,
      roughness: 0.2,
    });
    const nodes = [];
    const nodeCount = isSmallScreen ? 4 : 6;
    for (let i = 0; i < nodeCount; i++) {
      const m = new THREE.Mesh(nodeGeo, nodeMat);
      const angle = (i / nodeCount) * Math.PI * 2;
      m.userData = { angle, radius: 2.38 + (i % 2) * 0.22, speed: 0.35 + (i % 3) * 0.12, yAmp: 0.65 };
      nodes.push(m);
      group.add(m);
    }

    // Subtle depth particle field
    const particleCount = isSmallScreen ? 50 : 110;
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 9.5;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 8.0;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 5.5 - 1.5;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xf3efe6,
      size: 0.04,
      transparent: true,
      opacity: 0.42,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Interactive pointer parallax
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 0.65;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 0.45;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || width;
      const h = container.clientHeight || height;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Pause rendering when scrolled off-screen to preserve GPU
    let visible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const drawFrame = () => {
      const t = clock.getElapsedTime();
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      knot.rotation.x = t * 0.22 + pointer.y * 0.9;
      knot.rotation.y = t * 0.34 + pointer.x * 0.9;

      wireShell.rotation.y = -t * 0.14 + pointer.x * 0.4;
      wireShell.rotation.z = t * 0.09;

      ring.rotation.z = t * 0.18;
      group.rotation.x = pointer.y * 0.35;
      group.rotation.y = pointer.x * 0.45;
      group.position.y = Math.sin(t * 0.9) * 0.12;

      nodes.forEach((n, idx) => {
        const a = n.userData.angle + t * n.userData.speed;
        n.position.set(
          Math.cos(a) * n.userData.radius,
          Math.sin(a * 1.4 + idx) * n.userData.yAmp,
          Math.sin(a) * n.userData.radius * 0.65
        );
        n.rotation.y = t * 1.1;
      });

      particles.rotation.y = t * 0.025;
      renderer.render(scene, camera);
    };

    if (prefersReduced) {
      drawFrame();
    } else {
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        if (visible) drawFrame();
      };
      animate();
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      knotGeo.dispose();
      knotMat.dispose();
      shellGeo.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  if (fallback) {
    return (
      <div className={`grid place-items-center ${className}`} aria-hidden="true">
        <div className="relative h-64 w-64 rounded-[2.5rem] border border-[#a8e10c]/40 bg-[#25213f]/60 shadow-[-14px_14px_0_#a8e10c] rotate-12 ix-float grid place-items-center">
          <div className="h-36 w-36 rounded-full border border-[#f3efe6]/30 bg-gradient-to-br from-[#2e2a58] to-[#17152b] shadow-2xl" />
        </div>
      </div>
    );
  }

  return <div ref={mountRef} className={`w-full h-full ${className}`} aria-hidden="true" />;
}
