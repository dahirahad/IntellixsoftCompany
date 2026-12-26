import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { PortfolioPreview } from './PortfolioPreview.jsx';
import { Btn } from './ui.jsx';
import { go } from '../utils/navigation.js';

export function PortfolioModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#0d0c1b]/80 backdrop-blur-md grid place-items-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[2rem] bg-[#232039] text-[#f3efe6] border border-white/15 p-6 sm:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#a8e10c]/15 border border-[#a8e10c]/40 px-3 py-1 text-xs font-bold text-[#a8e10c]">
                  Concept Showcase · Sample Template
                </span>
                <h3 id="portfolio-modal-title" className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-[#c9c6da] mt-1">{item.category}</p>
              </div>
              <button
                type="button"
                aria-label="Close preview"
                onClick={onClose}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5 text-[#f3efe6] hover:bg-[#a8e10c] hover:text-[#17152b] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <PortfolioPreview type={item.previewType} />

            <p className="mt-6 text-base text-[#c9c6da] leading-relaxed">{item.shortDesc}</p>
            <p className="mt-3 text-xs text-[#c9c6da]/75 rounded-xl bg-white/5 border border-white/10 px-4 py-2.5">
              Note: This is a clearly labeled placeholder concept showing Intellixsoft&apos;s delivery approach—not a fictional completed client project. Replace with verified case studies as they launch.
            </p>

            <div className="mt-6">
              <h4 className="text-sm font-bold uppercase tracking-[0.14em] text-[#a8e10c] mb-3">What this architecture includes</h4>
              <ul className="space-y-2">
                {item.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-[#f3efe6]">
                    <CheckCircle2 className="w-4 h-4 text-[#a8e10c] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {item.tech.map((t) => (
                <span key={t} className="rounded-full bg-[#17152b] border border-white/15 px-3 py-1 text-xs font-semibold text-[#c9c6da]">
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Btn
                icon
                onClick={() => {
                  onClose();
                  go(`service-${item.serviceId}`);
                }}
              >
                Explore {item.category}
              </Btn>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  go('contact');
                }}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-[#f3efe6] hover:border-[#a8e10c]"
              >
                Request similar scope
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
