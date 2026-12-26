import { lazy, Suspense } from 'react';
import { motion } from 'motion/react';
import { go } from '../utils/navigation.js';
import { Btn, Eyebrow } from './ui.jsx';
import { Aurora } from './reactbits/Aurora.jsx';
import { Magnet } from './reactbits/Magnet.jsx';

const HeroCanvas3D = lazy(() => import('./HeroCanvas3D.jsx').then((m) => ({ default: m.HeroCanvas3D })));

export function FinalCTA() {
  return (
    <section className="relative bg-[#17152b] text-[#f3efe6] px-5 sm:px-8 pt-20 pb-10 overflow-hidden ix-grid-dark">
      <Aurora intensity="cta" />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="relative rounded-[2.25rem] border border-white/15 bg-gradient-to-br from-[#2e2a58]/90 via-[#232039]/90 to-[#17152b]/95 p-8 sm:p-14 shadow-[0_24px_70px_rgba(0,0,0,0.45)] overflow-hidden">
          <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <Eyebrow dark className="mb-5">Let&apos;s collaborate</Eyebrow>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] leading-[1.03]">
                Have an Idea? <span className="text-[#a8e10c]">Let&apos;s Build Something Great.</span>
              </h2>
              <p className="mt-5 text-lg text-[#c9c6da] max-w-xl leading-relaxed">
                Let&apos;s turn your vision into a powerful digital solution—starting with an honest conversation about your goals, timeline, and scope.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Magnet>
                  <Btn icon onClick={() => go('contact')}>Start Your Project</Btn>
                </Magnet>
                <Btn variant="ghost-dark" onClick={() => go('contact')}>Contact Our Team</Btn>
              </div>
            </motion.div>

            <div className="hidden lg:block h-64 w-full relative">
              <Suspense fallback={null}>
                <HeroCanvas3D variant="cta" />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
