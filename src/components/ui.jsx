import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import { TiltedCard } from './reactbits/TiltedCard.jsx';
import { ShinyText } from './reactbits/ShinyText.jsx';
import { BrandIcon } from './BrandIcon.jsx';

export function Btn({ children, variant = 'primary', dark = false, icon = false, className = '', ...p }) {
  const mode = dark ? 'dark' : variant;
  const styles =
    mode === 'dark'
      ? 'bg-[#17152b] text-[#f3efe6] border border-[#17152b] hover:bg-[#25213f] shadow-[0_4px_0_#0d0c1b] hover:shadow-[0_6px_0_#0d0c1b]'
      : mode === 'ghost-dark'
        ? 'bg-white/5 text-[#f3efe6] border border-white/20 hover:bg-white/10 hover:border-[#a8e10c]/70 backdrop-blur-md'
        : mode === 'ghost-light'
          ? 'bg-transparent text-[var(--tx)] border border-current/25 hover:border-[#a8e10c] hover:bg-[#a8e10c]/15'
          : 'bg-[#a8e10c] text-[#17152b] border border-[#d6ff5c] hover:bg-[#b8f01a] shadow-[0_4px_0_#5c8209] hover:shadow-[0_6px_0_#5c8209]';

  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ y: 2 }}
      transition={{ type: 'spring', stiffness: 450, damping: 24 }}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm sm:text-base font-bold tracking-tight transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8e10c] ${styles} ${className}`}
      {...p}
    >
      <span>{children}</span>
      {icon && <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />}
    </motion.button>
  );
}

export function Eyebrow({ children, dark = false, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] border ${
        dark
          ? 'bg-[#25213f]/80 border-white/15 text-[#c9c6da]'
          : 'bg-[#17152b]/5 border-[#17152b]/15 text-[#17152b] dark:bg-white/5 dark:border-white/15 dark:text-[#c9c6da]'
      } ${className}`}
    >
      <span className="h-2 w-2 rounded-full bg-[#a8e10c]" aria-hidden="true" />
      <ShinyText dark={dark}>{children}</ShinyText>
    </span>
  );
}

export function Wrap({ children, className = '', innerClassName = '', id, ...p }) {
  return (
    <section id={id} {...p} className={`relative px-5 sm:px-8 py-20 sm:py-24 ${className}`}>
      <div className={`max-w-6xl mx-auto relative z-10 ${innerClassName}`}>{children}</div>
    </section>
  );
}

export function H({ children, className = '' }) {
  return <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.06] ${className}`}>{children}</h2>;
}

export function SectionHeader({ eyebrow, title, description, dark = false, center = false, action = null }) {
  return (
    <div className={`flex flex-col ${center ? 'items-center text-center mx-auto max-w-2xl' : 'md:flex-row md:items-end md:justify-between'} gap-6 mb-12 sm:mb-14`}>
      <div className={center ? '' : 'max-w-2xl'}>
        {eyebrow && <Eyebrow dark={dark} className="mb-4">{eyebrow}</Eyebrow>}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <H className={dark ? 'text-[#f3efe6]' : 'text-[var(--tx)]'}>{title}</H>
          {description && (
            <p className={`mt-4 text-base sm:text-lg leading-relaxed ${dark ? 'text-[#c9c6da]' : 'opacity-75'}`}>
              {description}
            </p>
          )}
        </motion.div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.42, delay: Math.min(delay, 0.12), ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export const Tilt = TiltedCard;

export function Cards({ items, dark = false }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([t, d, iconName], i) => (
        <Reveal key={t} delay={i * 0.05}>
          <TiltedCard
            maxTilt={7}
            className={`h-full rounded-2xl p-6 border transition-colors ${
              dark
                ? 'bg-[#25213f] border-white/10 text-[#f3efe6] hover:border-[#a8e10c]/60'
                : 'bg-[var(--card)] border-black/10 dark:border-white/10 shadow-[0_14px_30px_rgba(23,21,43,0.08)] hover:border-[#a8e10c]'
            }`}
          >
            {iconName && (
              <div className={`mb-4 grid h-11 w-11 place-items-center rounded-xl ${dark ? 'bg-[#a8e10c]/15 text-[#a8e10c]' : 'bg-[#17152b] text-[#a8e10c]'}`}>
                <BrandIcon name={iconName} className="w-5 h-5" />
              </div>
            )}
            <h3 className="pop text-xl font-bold tracking-tight">{t}</h3>
            <p className={`mt-2 text-sm sm:text-base leading-relaxed ${dark ? 'text-[#c9c6da]' : 'opacity-75'}`}>{d}</p>
          </TiltedCard>
        </Reveal>
      ))}
    </div>
  );
}

export function Faq({ title = 'Frequently Asked Questions', eyebrow = 'FAQ', description, items, dark = false }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <Wrap className={dark ? 'bg-[#17152b] text-[#f3efe6]' : ''}>
      <SectionHeader eyebrow={eyebrow} title={title} description={description} dark={dark} />
      <div className={`divide-y border-y ${dark ? 'divide-white/15 border-white/15' : 'divide-[var(--border)] border-[var(--border)]'}`}>
        {items.map(([q, a], idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={q} className="py-1">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="w-full flex items-center justify-between gap-5 py-5 text-left group"
              >
                <span className={`text-lg sm:text-xl font-bold tracking-tight transition-colors ${isOpen ? (dark ? 'text-[#a8e10c]' : 'text-[#5c8209] dark:text-[#a8e10c]') : 'group-hover:text-[#5c8209] dark:group-hover:text-[#a8e10c]'}`}>
                  {q}
                </span>
                <span
                  aria-hidden="true"
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors ${
                    isOpen
                      ? 'bg-[#a8e10c] border-[#a8e10c] text-[#17152b]'
                      : dark
                        ? 'border-white/20 text-[#f3efe6]'
                        : 'border-current/25'
                  }`}
                >
                  {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className={`pb-6 pr-12 text-base leading-relaxed max-w-3xl ${dark ? 'text-[#c9c6da]' : 'opacity-75'}`}>
                      {a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </Wrap>
  );
}
