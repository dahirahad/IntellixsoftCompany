import { ImagePlus } from 'lucide-react';

/**
 * Editorial photography frame:
 * Renders a crisp real photo when provided, or an intentional, honest architectural
 * placeholder slot (never disguising random stock images as real company photos).
 */
export function EditorialFrame({
  src,
  alt,
  label,
  slotHint,
  className = '',
  aspectClass = 'aspect-[4/3]',
  dark = true,
  children,
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-3xl border ${
        dark
          ? 'bg-gradient-to-br from-[#2e2a58]/90 via-[#232039] to-[#17152b] border-white/15'
          : 'bg-gradient-to-br from-[#dfe9c4]/70 via-[#f3efe6] to-[#e6e0d2] border-[#17152b]/15'
      } ${aspectClass} ${className}`}
    >
      {src ? (
        <img
          src={src}
          alt={alt || label || 'Intellixsoft'}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 ix-grid-dark flex flex-col items-center justify-center p-6 text-center">
          <span
            className={`grid h-12 w-12 place-items-center rounded-2xl border mb-3 ${
              dark
                ? 'bg-[#a8e10c]/15 border-[#a8e10c]/40 text-[#a8e10c]'
                : 'bg-[#17152b] border-[#17152b] text-[#a8e10c]'
            }`}
          >
            <ImagePlus className="w-5 h-5" aria-hidden="true" />
          </span>
          {label && (
            <p className={`text-sm font-extrabold tracking-tight ${dark ? 'text-[#f3efe6]' : 'text-[#17152b]'}`}>
              {label}
            </p>
          )}
          {slotHint && (
            <p className={`mt-1 text-[11px] font-mono max-w-[240px] leading-snug ${dark ? 'text-[#c9c6da]/75' : 'text-[#4a4763]'}`}>
              {slotHint}
            </p>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
