import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Info } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '../data/content.js';
import { Eyebrow, Wrap } from '../components/ui.jsx';
import { Aurora } from '../components/reactbits/Aurora.jsx';
import { SplitText } from '../components/reactbits/SplitText.jsx';
import { PortfolioPreview } from '../components/PortfolioPreview.jsx';
import { PortfolioModal } from '../components/PortfolioModal.jsx';
import { FinalCTA } from '../components/FinalCTA.jsx';

export function Work() {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);

  const list = filter === 'All' ? PORTFOLIO_ITEMS : PORTFOLIO_ITEMS.filter((p) => p.category === filter);

  return (
    <main>
      <section className="relative bg-[#17152b] text-[#f3efe6] px-5 sm:px-8 py-20 sm:py-24 ix-grid-dark overflow-hidden">
        <Aurora intensity="subtle" />
        <div className="max-w-6xl mx-auto relative z-10">
          <Eyebrow dark className="mb-5">Our Work</Eyebrow>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.035em] leading-[1.03] max-w-3xl">
            <SplitText text="Turning Ideas Into Real Digital Products." />
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#c9c6da] max-w-2xl leading-relaxed">
            Below are clearly labeled sample concepts illustrating how Intellixsoft plans and structures projects across web, machine learning, design, marketing, and automation.
          </p>
        </div>
      </section>

      <Wrap className="ix-grid-light">
        <div className="mb-8 rounded-2xl bg-[var(--card)] border border-[var(--border)] p-4 flex items-start gap-3 text-sm">
          <Info className="w-5 h-5 text-[#5c8209] dark:text-[#a8e10c] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="opacity-80">
            <strong>Transparency note:</strong> Items below are placeholder concept showcases designed to be replaced with verified client projects—we never present fictional work as completed client case studies.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-9" role="tablist" aria-label="Filter showcase by category">
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const on = filter === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={on}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-5 py-2 text-sm font-bold border transition-all ${
                  on
                    ? 'bg-[#17152b] text-[#a8e10c] border-[#17152b] shadow-[0_3px_0_#a8e10c]'
                    : 'bg-[var(--card)] border-[var(--border)] hover:border-[#a8e10c]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {list.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.28 }}
                className="flex flex-col rounded-3xl bg-[var(--card)] border border-[var(--border)] p-4 shadow-sm hover:border-[#a8e10c] transition-colors"
              >
                <PortfolioPreview type={item.previewType} />
                <div className="p-2 pt-4 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider opacity-65">{item.category}</span>
                    <span className="rounded-full bg-[#17152b] border border-[#a8e10c]/50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#a8e10c]">
                      Concept
                    </span>
                  </div>
                  <h2 className="mt-1 text-xl font-extrabold tracking-tight">{item.title}</h2>
                  <p className="mt-2 text-sm opacity-75 leading-relaxed flex-1">{item.shortDesc}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tech.map((t) => (
                      <span key={t} className="rounded-full bg-[#17152b]/5 dark:bg-white/10 px-2.5 py-1 text-[11px] font-semibold">
                        {t}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActive(item)}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold text-[#5c8209] dark:text-[#a8e10c] hover:underline"
                  >
                    View Project Concept
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </Wrap>

      <FinalCTA />
      <PortfolioModal item={active} onClose={() => setActive(null)} />
    </main>
  );
}
