import { useRef } from 'react';

/**
 * React Bits-inspired TiltedCard with smooth 3D perspective tilt (mouse only + reduced-motion safe).
 */
export function TiltedCard({ children, className = '', maxTilt = 10, ...rest }) {
  const ref = useRef(null);

  const move = (e) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${-y * maxTilt}deg) rotateY(${x * maxTilt}deg) translateZ(0)`;
  };

  const leave = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      className={`tilt will-change-transform ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
