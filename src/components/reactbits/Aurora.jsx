/**
 * Aurora ambient background tuned strictly to Intellixsoft's existing palette:
 * deep indigo (#17152b / #25213f / #2e2a58) with subtle lime (#a8e10c) highlights.
 */
export function Aurora({ intensity = 'hero', className = '' }) {
  const limeOpacity = intensity === 'cta' ? 'opacity-[0.18]' : intensity === 'subtle' ? 'opacity-[0.10]' : 'opacity-[0.15]';
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {/* Indigo-elevated fluid bloom */}
      <div
        className="ix-aurora-blob-1 absolute -top-[28%] -left-[16%] h-[68%] w-[62%] rounded-full blur-[110px] opacity-80"
        style={{ background: 'radial-gradient(circle, #2e2a58 0%, rgba(46,42,88,0) 70%)' }}
      />
      {/* Lime signature accent bloom */}
      <div
        className={`ix-aurora-blob-2 absolute -top-[18%] right-[-10%] h-[58%] w-[52%] rounded-full blur-[120px] ${limeOpacity}`}
        style={{ background: 'radial-gradient(circle, #a8e10c 0%, rgba(168,225,12,0) 68%)' }}
      />
      {/* Lower depth bloom */}
      <div
        className="ix-aurora-blob-3 absolute -bottom-[30%] left-[20%] h-[60%] w-[60%] rounded-full blur-[130px] opacity-70"
        style={{ background: 'radial-gradient(circle, #25213f 0%, rgba(37,33,63,0) 70%)' }}
      />
    </div>
  );
}
