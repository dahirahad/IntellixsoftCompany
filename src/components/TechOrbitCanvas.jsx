import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { TECH_DIVISIONS } from '../data/techEcosystem.js';
import { TechLogo } from './TechLogo.jsx';

const OrbitSphere3D = lazy(() =>
  import('./OrbitSphere3D.jsx').then((m) => ({ default: m.OrbitSphere3D }))
);

/**
 * Interactive Technology Ecosystem Orbit:
 * - Lazy-loaded Three.js wireframe sphere core on desktop (lightweight CSS sphere on mobile / reduced motion).
 * - Intellixsoft identity badge anchored at the center.
 * - 8 official technology nodes arranged in an orbital ring with animated connecting lines.
 * - Pointer parallax & interactive click/hover sync with the category explorer below.
 */
export function TechOrbitCanvas({ activeId, onSelect }) {
  const [hoveredId, setHoveredId] = useState(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [useWebGL, setUseWebGL] = useState(false);

  const focusedDivision =
    TECH_DIVISIONS.find((d) => d.id === (hoveredId || activeId)) || TECH_DIVISIONS[0];

  useEffect(() => {
    const isSmall = window.innerWidth < 768;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setUseWebGL(!isSmall && !prefersReduced);
  }, []);

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    setParallax({
      x: ((e.clientX - r.left) / r.width - 0.5) * 14,
      y: ((e.clientY - r.top) / r.height - 0.5) * 14,
    });
  };

  const radius = 178;
  const cx = 250;
  const cy = 250;

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative mx-auto w-full max-w-[490px] aspect-square select-none"
    >
      {/* Background radial halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[12%] rounded-full blur-[64px] opacity-35"
        style={{ background: 'radial-gradient(circle, #a8e10c 0%, #2e2a58 45%, transparent 72%)' }}
      />

      {/* SVG Orbital Rings & Animated Connecting Lines */}
      <svg
        viewBox="0 0 500 500"
        className="absolute inset-0 h-full w-full pointer-events-none"
        aria-hidden="true"
      >
        <circle cx={cx} cy={cy} r={radius} fill="none" stroke="rgba(243,239,230,0.12)" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx={cx} cy={cy} r={120} fill="none" stroke="rgba(168,225,12,0.18)" strokeWidth="1" />
        <circle cx={cx} cy={cy} r={218} fill="none" stroke="rgba(243,239,230,0.06)" strokeWidth="1" />

        {TECH_DIVISIONS.map((div, i) => {
          const angle = (i / TECH_DIVISIONS.length) * Math.PI * 2 - Math.PI / 2;
          const x = cx + Math.cos(angle) * radius;
          const y = cy + Math.sin(angle) * radius;
          const isFocus = div.id === (hoveredId || activeId);
          return (
            <line
              key={div.id}
              x1={cx}
              y1={cy}
              x2={x}
              y2={y}
              stroke={isFocus ? '#a8e10c' : 'rgba(243,239,230,0.14)'}
              strokeWidth={isFocus ? 2 : 1}
              strokeDasharray={isFocus ? undefined : '3 5'}
              className="transition-all duration-300"
            />
          );
        })}
      </svg>

      {/* Central Three.js Digital Sphere (desktop) or crisp fallback halo (mobile) */}
      <div
        className="pointer-events-none absolute inset-0 grid place-items-center transition-transform duration-300 ease-out"
        style={{ transform: `translate3d(${parallax.x * 0.45}px, ${parallax.y * 0.45}px, 0)` }}
      >
        {useWebGL ? (
          <Suspense
            fallback={
              <div className="h-36 w-36 rounded-full border border-[#a8e10c]/40 bg-gradient-to-br from-[#2e2a58] to-[#17152b]" />
            }
          >
            <OrbitSphere3D />
          </Suspense>
        ) : (
          <div className="h-36 w-36 rounded-full border border-[#a8e10c]/40 bg-gradient-to-br from-[#2e2a58] to-[#17152b] shadow-[0_0_50px_rgba(168,225,12,0.18)]" />
        )}
      </div>

      {/* Central Intellixsoft Core Identity */}
      <div
        className="pointer-events-none absolute inset-0 grid place-items-center transition-transform duration-300 ease-out"
        style={{ transform: `translate3d(${parallax.x * 0.2}px, ${parallax.y * 0.2}px, 0)` }}
      >
        <div className="rounded-2xl bg-[#17152b]/90 border border-[#a8e10c]/50 backdrop-blur-md px-4 py-3 text-center shadow-[0_12px_36px_rgba(0,0,0,0.55)]">
          <span className="inline-grid h-8 w-8 place-items-center rounded-lg bg-[#a8e10c] text-[#17152b] text-xs font-extrabold shadow-[-2px_2px_0_rgba(243,239,230,0.85)]">
            IS
          </span>
          <p className="mt-1.5 text-[11px] font-extrabold tracking-tight text-[#f3efe6] leading-none">Intellixsoft</p>
          <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[#a8e10c] max-w-[110px] truncate">
            {focusedDivision.shortLabel}
          </p>
        </div>
      </div>

      {/* 8 Interactive Orbital Division Nodes */}
      {TECH_DIVISIONS.map((div, i) => {
        const angle = (i / TECH_DIVISIONS.length) * Math.PI * 2 - Math.PI / 2;
        const leftPct = 50 + (Math.cos(angle) * radius / 500) * 100;
        const topPct = 50 + (Math.sin(angle) * radius / 500) * 100;
        const isActive = div.id === activeId;
        const isHover = div.id === hoveredId;

        return (
          <motion.button
            key={div.id}
            type="button"
            onClick={() => onSelect(div.id)}
            onMouseEnter={() => setHoveredId(div.id)}
            onMouseLeave={() => setHoveredId(null)}
            onFocus={() => setHoveredId(div.id)}
            onBlur={() => setHoveredId(null)}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`Explore ${div.title}`}
            aria-pressed={isActive}
            className="absolute -translate-x-1/2 -translate-y-1/2 group/node focus-visible:outline-none"
            style={{
              left: `${leftPct}%`,
              top: `${topPct}%`,
              marginLeft: `${parallax.x * (i % 2 === 0 ? 0.5 : -0.35)}px`,
              marginTop: `${parallax.y * (i % 2 === 0 ? 0.5 : -0.35)}px`,
            }}
          >
            <span
              className={`grid h-11 w-11 sm:h-12 sm:w-12 md:h-14 md:w-14 place-items-center rounded-2xl border backdrop-blur-md transition-all duration-300 ${
                isActive || isHover
                  ? 'bg-[#2e2a58] border-[#a8e10c] shadow-[0_0_24px_rgba(168,225,12,0.35),0_6px_0_#0d0c1b]'
                  : 'bg-[#232039]/90 border-white/15 shadow-[0_5px_0_#0d0c1b] hover:border-[#a8e10c]/70'
              }`}
            >
              <TechLogo icon={div.orbitIcon} name={div.shortLabel} size={22} darkSurface />
            </span>
            <span
              className={`hidden sm:block mt-1.5 text-[10px] font-bold tracking-wide whitespace-nowrap transition-colors ${
                isActive || isHover ? 'text-[#a8e10c]' : 'text-[#c9c6da]/80'
              }`}
            >
              {div.shortLabel}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
