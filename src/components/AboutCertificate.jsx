import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, ZoomIn, Download, X, ShieldCheck } from 'lucide-react';
import { CERTIFICATE } from '../data/aboutStory.js';
import { TiltedCard } from './reactbits/TiltedCard.jsx';

/**
 * Interactive 3D Certificate Showcase with animated light-reflection sheen,
 * perspective hover effect, click-to-zoom modal, and optional download button.
 * Only displays verified metadata fields when supplied in src/data/aboutStory.js.
 */
export function AboutCertificate() {
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e) => { if (e.key === 'Escape') setZoom(false); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [zoom]);

  const hasDetails =
    CERTIFICATE.issuingAuthority || CERTIFICATE.issueDate || CERTIFICATE.verificationInfo;

  return (
    <>
      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
        <TiltedCard maxTilt={8} className="rounded-[2rem]">
          <button
            type="button"
            onClick={() => setZoom(true)}
            aria-label="Inspect certificate preview"
            className="group relative block w-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2e2a58] via-[#232039] to-[#17152b] border border-[#a8e10c]/40 p-5 sm:p-7 shadow-[-12px_12px_0_#a8e10c,0_26px_70px_rgba(0,0,0,0.45)] text-left focus-visible:outline-none"
          >
            {/* Animated subtle diagonal light sheen */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-y-12 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-22deg] transition-transform duration-1000 ease-out group-hover:translate-x-[380%]"
            />

            <div className="relative rounded-2xl border border-white/15 bg-[#17152b]/90 aspect-[16/11] grid place-items-center overflow-hidden">
              {CERTIFICATE.image ? (
                <img
                  src={CERTIFICATE.image}
                  alt={CERTIFICATE.title}
                  loading="lazy"
                  className="h-full w-full object-contain p-3"
                />
              ) : (
                <div className="ix-grid-dark absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-2xl bg-[#a8e10c]/15 border border-[#a8e10c]/40 text-[#a8e10c] mb-4">
                    <Award className="w-8 h-8" aria-hidden="true" />
                  </span>
                  <p className="text-lg sm:text-xl font-extrabold tracking-tight text-[#f3efe6]">
                    {CERTIFICATE.title}
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-[#c9c6da] max-w-sm">
                    Place your original verified certificate image at{' '}
                    <code className="font-mono text-[#a8e10c]">public/images/certificate.png</code>{' '}
                    and link it inside <code className="font-mono text-[#a8e10c]">src/data/aboutStory.js</code>.
                  </p>
                </div>
              )}

              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#17152b]/90 border border-white/20 px-3 py-1.5 text-[11px] font-bold text-[#f3efe6] group-hover:border-[#a8e10c] group-hover:text-[#a8e10c] transition-colors">
                <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                Click to zoom
              </span>
            </div>
          </button>
        </TiltedCard>

        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#a8e10c]/15 border border-[#a8e10c]/40 px-3.5 py-1.5 text-xs font-bold text-[#a8e10c]">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            Verified Credentials Only
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#f3efe6]">
            {CERTIFICATE.title}
          </h3>

          {hasDetails ? (
            <dl className="space-y-3 rounded-2xl bg-[#232039] border border-white/10 p-5 text-sm">
              {CERTIFICATE.issuingAuthority && (
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#a8e10c]">Issuing Authority</dt>
                  <dd className="mt-0.5 text-[#f3efe6]">{CERTIFICATE.issuingAuthority}</dd>
                </div>
              )}
              {CERTIFICATE.issueDate && (
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#a8e10c]">Issue Date</dt>
                  <dd className="mt-0.5 text-[#f3efe6]">{CERTIFICATE.issueDate}</dd>
                </div>
              )}
              {CERTIFICATE.verificationInfo && (
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#a8e10c]">Verification</dt>
                  <dd className="mt-0.5 text-[#f3efe6]">{CERTIFICATE.verificationInfo}</dd>
                </div>
              )}
            </dl>
          ) : (
            <p className="text-sm sm:text-base text-[#c9c6da] leading-relaxed">
              We never display invented awards, fake badges, or placeholder accreditation numbers. Once your original Intellixsoft certificate file is added, its verified issuing authority, date, and reference details will appear right here.
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setZoom(true)}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-bold text-[#f3efe6] hover:border-[#a8e10c] hover:text-[#a8e10c] transition-colors"
            >
              <ZoomIn className="w-4 h-4" aria-hidden="true" />
              Open Full Preview
            </button>
            {CERTIFICATE.downloadUrl && (
              <a
                href={CERTIFICATE.downloadUrl}
                download
                className="inline-flex items-center gap-2 rounded-full bg-[#a8e10c] text-[#17152b] px-5 py-2.5 text-sm font-extrabold shadow-[0_3px_0_#5c8209] hover:bg-[#b8f01a]"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Download Certificate
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Click-to-zoom Modal */}
      <AnimatePresence>
        {zoom && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Certificate full preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoom(false)}
            className="fixed inset-0 z-50 bg-[#0d0c1b]/85 backdrop-blur-md grid place-items-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-[2rem] bg-[#232039] border border-white/15 p-5 sm:p-7 shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <p className="text-lg font-extrabold text-[#f3efe6]">{CERTIFICATE.title}</p>
                <button
                  type="button"
                  aria-label="Close certificate preview"
                  onClick={() => setZoom(false)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-[#f3efe6] hover:bg-[#a8e10c] hover:text-[#17152b] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="rounded-2xl bg-[#17152b] border border-white/10 min-h-[300px] sm:min-h-[420px] grid place-items-center p-6 text-center">
                {CERTIFICATE.image ? (
                  <img src={CERTIFICATE.image} alt={CERTIFICATE.title} className="max-h-[70vh] w-auto object-contain" />
                ) : (
                  <div>
                    <Award className="w-12 h-12 text-[#a8e10c] mx-auto mb-3" aria-hidden="true" />
                    <p className="text-base font-bold text-[#f3efe6]">Original certificate image not uploaded yet.</p>
                    <p className="mt-1 text-xs text-[#c9c6da]">
                      Add it at <code className="font-mono text-[#a8e10c]">public/images/certificate.png</code> and set <code className="font-mono text-[#a8e10c]">CERTIFICATE.image</code> in <code className="font-mono text-[#a8e10c]">src/data/aboutStory.js</code>.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
