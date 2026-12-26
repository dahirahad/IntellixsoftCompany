/**
 * Renders an official Simple Icons SVG vector logo (preserving exact proportions & recognizable
 * brand identity, with automatic light contrast on dark indigo backgrounds for black marks)
 * OR a crisp geometric monogram badge for trademarks not distributed in simple-icons.
 */
function hexLuminance(hex = 'ffffff') {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function TechLogo({ icon, name, size = 20, darkSurface = true }) {
  if (!icon) return null;

  if (icon.badge) {
    return (
      <span
        role="img"
        aria-label={name}
        className="inline-grid place-items-center shrink-0 rounded-md font-extrabold tracking-tight leading-none select-none border border-white/15"
        style={{
          width: Math.max(size + 4, 24),
          height: Math.max(size + 4, 24),
          fontSize: icon.text.length >= 3 ? Math.max(8, Math.round(size * 0.36)) : Math.max(9, Math.round(size * 0.44)),
          backgroundColor: icon.bg,
          color: icon.fg,
        }}
      >
        {icon.text}
      </span>
    );
  }

  // Protect visibility of very dark brand marks (e.g., Next.js, Express, GitHub, Three.js, Vercel)
  // on dark indigo surfaces without distorting the icon shape.
  const lum = hexLuminance(icon.hex);
  const fill = darkSurface && lum < 0.16 ? '#f3efe6' : `#${icon.hex}`;

  return (
    <svg
      role="img"
      aria-label={name}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className="shrink-0 transition-transform duration-200 group-hover/chip:scale-110"
      style={{ fill }}
    >
      <path d={icon.path} />
    </svg>
  );
}
