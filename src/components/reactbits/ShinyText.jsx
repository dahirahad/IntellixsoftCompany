/**
 * React Bits-inspired ShinyText sheen sweep calibrated to dark/light brand colors.
 */
export function ShinyText({ children, dark = true, className = '' }) {
  const gradient = dark
    ? 'linear-gradient(120deg, #dcd9eb 0%, #dcd9eb 35%, #a8e10c 50%, #dcd9eb 65%, #dcd9eb 100%)'
    : 'linear-gradient(120deg, var(--shine-base) 0%, var(--shine-base) 35%, var(--shine-hi) 50%, var(--shine-base) 65%, var(--shine-base) 100%)';
  return (
    <span className={`ix-shiny-text inline-block ${className}`} style={{ backgroundImage: gradient }}>
      {children}
    </span>
  );
}
