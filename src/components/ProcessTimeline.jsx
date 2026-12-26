import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { PROCESS_STEPS } from '../data/content.js';
import { Wrap, SectionHeader } from './ui.jsx';
import { BrandIcon } from './BrandIcon.jsx';

export function ProcessTimeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 78%', 'end 45%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  return (
    <Wrap id="process" className="bg-[#17152b] text-[#f3efe6] ix-grid-dark overflow-hidden">
      <SectionHeader
        eyebrow="Our Process"
        title="From Vision to Reality."
        description="A calm, structured four-step workflow that keeps every decision clear from first call to post-launch support."
        dark
      />

      <div ref={ref} className="relative">
        {/* Desktop connected progress line */}
        <div aria-hidden="true" className="hidden lg:block absolute top-[44px] left-8 right-8 h-[2px] bg-white/15">
          <motion.div
            className="h-full origin-left bg-[#a8e10c]"
            style={{ scaleX: lineScale }}
          />
        </div>

        {/* Mobile vertical connected line */}
        <div aria-hidden="true" className="lg:hidden absolute top-6 bottom-6 left-[27px] w-[2px] bg-white/15">
          <motion.div
            className="w-full h-full origin-top bg-[#a8e10c]"
            style={{ scaleY: lineScale }}
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-4 relative z-10">
          {PROCESS_STEPS.map((step, i) => (
            <motion.article
              key={step.num}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative pl-16 lg:pl-0"
            >
              <div className="absolute left-0 top-0 lg:relative lg:mb-6 flex items-center gap-3">
                <span className="grid h-14 w-14 lg:h-[88px] lg:w-[88px] place-items-center rounded-2xl bg-[#25213f] border border-[#a8e10c]/50 text-[#a8e10c] shadow-[0_10px_28px_rgba(0,0,0,0.35)]">
                  <BrandIcon name={step.icon} className="w-6 h-6 lg:w-7 lg:h-7" />
                </span>
              </div>

              <div className="rounded-2xl bg-[#232039]/90 border border-white/10 p-6 h-full hover:border-[#a8e10c]/50 transition-colors">
                <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#a8e10c]">
                  Step {step.num}
                </span>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#f3efe6]">{step.title}</h3>
                <p className="mt-3 text-sm sm:text-base text-[#c9c6da] leading-relaxed">{step.desc}</p>
                <p className="mt-4 pt-3 border-t border-white/10 text-xs text-[#c9c6da]/80">
                  <strong className="text-[#f3efe6]">Outcome:</strong> {step.output}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </Wrap>
  );
}
