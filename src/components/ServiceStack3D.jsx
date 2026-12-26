import { useRef } from 'react';
import { Check } from 'lucide-react';
import { SERVICES } from '../data/content.js';
import { Btn } from './ui.jsx';

/**
 * Elevated version of Intellixsoft's signature interactive 3D stacked slab builder.
 */
export function ServiceStack3D({ selected, toggle, onStart }) {
  const sceneRef = useRef(null);

  const tilt = (x, y) => {
    if (!sceneRef.current) return;
    sceneRef.current.style.setProperty('--rx', `${-y * 14}deg`);
    sceneRef.current.style.setProperty('--rz', `${x * 20}deg`);
  };

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    tilt((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={() => tilt(0, 0)}
      className="grid lg:grid-cols-2 gap-10 items-center rounded-[2rem] bg-[#17152b] text-[#f3efe6] p-7 sm:p-11 border border-white/10 shadow-[0_24px_60px_rgba(23,21,43,0.22)] ix-grid-dark overflow-hidden"
    >
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a8e10c]">Interactive Scope Preview</p>
        <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
          Switch on the services your project needs.
        </h3>
        <p className="mt-3 text-sm sm:text-base text-[#c9c6da]">
          Select one or more layers to highlight your custom stack and pre-fill your project inquiry.
        </p>

        <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
          {SERVICES.map((s) => {
            const active = selected.includes(s.name);
            return (
              <button
                key={s.id}
                type="button"
                role="switch"
                aria-checked={active}
                onClick={() => toggle(s.name)}
                className="w-full flex items-center justify-between gap-4 py-3 text-left group"
              >
                <span className={`font-semibold text-sm sm:text-base transition-colors ${active ? 'text-[#a8e10c]' : 'text-[#f3efe6]/90 group-hover:text-[#f3efe6]'}`}>
                  {s.name}
                </span>
                <span
                  className={`relative w-12 h-6 shrink-0 rounded-full p-1 transition-colors duration-300 ${
                    active ? 'bg-[#a8e10c]' : 'bg-white/15'
                  }`}
                >
                  <span
                    className={`grid place-items-center w-4 h-4 rounded-full bg-[#17152b] text-[#a8e10c] transition-transform duration-300 ${
                      active ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  >
                    {active && <Check className="w-2.5 h-2.5 stroke-[3.5]" aria-hidden="true" />}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <Btn icon onClick={onStart}>
            {selected.length ? `Start a project (${selected.length} selected)` : 'Tell us your idea'}
          </Btn>
          <span className="text-xs text-[#c9c6da]/80">Opens our WhatsApp inquiry form</span>
        </div>
      </div>

      <div ref={sceneRef} className="h3d-scene" aria-hidden="true">
        <div className="h3d-stack">
          {SERVICES.map((s, i) => {
            const active = selected.includes(s.name);
            const z = (i - (SERVICES.length - 1) / 2) * 48 + (active ? 14 : 0);
            const yOffset = active ? -6 : 0;
            return (
              <div
                key={s.id}
                className={`h3d-slab ${active ? 'on' : ''}`}
                style={{ transform: `translateZ(${z}px) translateY(${yOffset}px)` }}
              >
                <span>{s.name}</span>
                <span className="text-[11px] font-mono opacity-75">0{i + 1}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
