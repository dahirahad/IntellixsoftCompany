import { useRef, useState } from 'react';

/**
 * React Bits-inspired SpotlightCard tracking pointer position with a subtle brand-lime sheen.
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(168, 225, 12, 0.14)',
  ...rest
}) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMove = (e) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOpacity(1)}
      onPointerLeave={() => setOpacity(0)}
      className={`relative overflow-hidden ${className}`}
      {...rest}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(360px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
