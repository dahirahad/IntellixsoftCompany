import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Lazy-loaded Three.js wireframe sphere core for the Technology Ecosystem Orbit.
 */
export function OrbitSphere3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const size = Math.min(container.clientWidth || 280, 300);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(size, size);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    const coreGeo = new THREE.IcosahedronGeometry(1.08, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x2e2a58,
      emissive: 0x17152b,
      roughness: 0.35,
      metalness: 0.55,
      transparent: true,
      opacity: 0.85,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    scene.add(core);

    const wireGeo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.42, 2));
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xa8e10c,
      transparent: true,
      opacity: 0.28,
    });
    const wire = new THREE.LineSegments(wireGeo, wireMat);
    scene.add(wire);

    const ringGeo = new THREE.TorusGeometry(1.75, 0.014, 10, 80);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xf3efe6, transparent: true, opacity: 0.22 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.42;
    scene.add(ring);

    const ambient = new THREE.AmbientLight(0xf3efe6, 0.9);
    const dir = new THREE.DirectionalLight(0xa8e10c, 2.0);
    dir.position.set(4, 3, 5);
    scene.add(ambient, dir);

    let visible = true;
    const observer = new IntersectionObserver(
      (entries) => { visible = entries[0]?.isIntersecting ?? true; },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!visible) return;
      const t = clock.getElapsedTime();
      core.rotation.y = t * 0.28;
      core.rotation.x = t * 0.14;
      wire.rotation.y = -t * 0.16;
      wire.rotation.z = t * 0.08;
      ring.rotation.z = t * 0.22;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="grid place-items-center w-[260px] h-[260px] lg:w-[300px] lg:h-[300px]" aria-hidden="true" />;
}
