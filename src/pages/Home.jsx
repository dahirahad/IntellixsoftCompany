import { lazy, Suspense, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ArrowRight, Check, MapPin, MessageSquareQuote, Sparkles, ChevronDown } from 'lucide-react';
import {
  SERVICES,
  WHY_CHOOSE,
  STANDARDS,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  TESTIMONIALS,
  HOME_FAQS,
  store,
} from '../data/content.js';
import { go, jump } from '../utils/navigation.js';
import { Btn, Eyebrow, Wrap, SectionHeader, Reveal, Faq } from '../components/ui.jsx';
import { BrandIcon } from '../components/BrandIcon.jsx';
import { Aurora } from '../components/reactbits/Aurora.jsx';
import { SplitText } from '../components/reactbits/SplitText.jsx';
import { BlurText } from '../components/reactbits/BlurText.jsx';
import { SpotlightCard } from '../components/reactbits/SpotlightCard.jsx';
import { TiltedCard } from '../components/reactbits/TiltedCard.jsx';
import { Magnet } from '../components/reactbits/Magnet.jsx';
import { ServiceStack3D } from '../components/ServiceStack3D.jsx';
import { ProcessTimeline } from '../components/ProcessTimeline.jsx';
import { TechEcosystem } from '../components/TechEcosystem.jsx';
import { PortfolioPreview } from '../components/PortfolioPreview.jsx';
import { PortfolioModal } from '../components/PortfolioModal.jsx';
import { FinalCTA } from '../components/FinalCTA.jsx';

const HeroCanvas3D = lazy(() =>
  import('../components/HeroCanvas3D.jsx').then((m) => ({ default: m.HeroCanvas3D }))
);

export function Home() {
  const [picked, setPicked] = useState(store.pick.length ? store.pick : ['Web Development']);
  const [portfolioFilter, setPortfolioFilter] = useState('All');
  const [activeModal, setActiveModal] = useState(null);

  const toggleService = (name) => {
    setPicked((prev) => (prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]));
  };

  const startProject = () => {
    store.pick = picked;
    go('contact');
  };

  const visiblePortfolio =
    portfolioFilter === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((p) => p.category === portfolioFilter);

  return (
    <main>
      {/* SECTION 2 — HERO */}
      <section className="relative bg-[#17152b] text-[#f3efe6] overflow-hidden ix-grid-dark">
        <Aurora intensity="hero" />

        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 relative z-10">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-center min-h-[calc(100svh-165px)] max-h-[740px]">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Eyebrow dark className="mb-6">
                  Bahawalpur, Pakistan · Local &amp; Global
                </Eyebrow>
              </motion.div>

              <h1 className="text-[2.65rem] sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-[-0.038em] leading-[1.01] text-[#f3efe6]">
                <SplitText text="Transforming Ideas Into" delay={0.05} />{' '}
                <span className="text-[#a8e10c]">
                  <SplitText text="Digital Excellence." delay={0.28} />
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 text-base sm:text-xl text-[#c9c6da] max-w-xl leading-relaxed"
              >
                We help businesses grow through modern web development, machine learning, creative design, digital marketing, and intelligent content automation.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <Magnet>
                  <Btn icon onClick={() => jump('services')}>Explore Our Services</Btn>
                </Magnet>
                <Btn variant="ghost-dark" onClick={() => go('contact')}>Start a Project</Btn>
              </motion.div>

              {/* Floating subtle capability chips */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.78 }}
                className="mt-10 flex flex-wrap gap-2.5"
              >
                {['Web Dev', 'Machine Learning', 'Graphic Design', 'Marketing', 'YouTube & FB Auto'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/[0.06] border border-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#c9c6da]"
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Interactive Three.js 3D Object */}
            <div className="relative h-[320px] sm:h-[420px] lg:h-[480px] w-full">
              <Suspense
                fallback={
                  <div className="h-full w-full grid place-items-center">
                    <div className="h-44 w-44 rounded-3xl border border-[#a8e10c]/40 bg-[#25213f]/60 animate-pulse" />
                  </div>
                }
              >
                <HeroCanvas3D variant="hero" />
              </Suspense>

              {/* Selective Glassmorphic Floating Badges */}
              <div className="hidden sm:flex ix-float absolute top-8 left-0 items-center gap-2.5 rounded-2xl ix-glass px-4 py-2.5 shadow-xl">
                <span className="h-2.5 w-2.5 rounded-full bg-[#a8e10c]" aria-hidden="true" />
                <span className="text-xs font-bold text-[#f3efe6]">6 Integrated Services</span>
              </div>
              <div className="hidden sm:flex ix-float-delay absolute bottom-10 right-0 items-center gap-2.5 rounded-2xl ix-glass px-4 py-2.5 shadow-xl">
                <MapPin className="w-3.5 h-3.5 text-[#a8e10c]" aria-hidden="true" />
                <span className="text-xs font-bold text-[#f3efe6]">Bahawalpur · Worldwide</span>
              </div>
            </div>
          </div>

          {/* Scroll cue */}
          <div className="hidden md:flex justify-center mt-4">
            <button
              type="button"
              onClick={() => jump('intro')}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#c9c6da]/75 hover:text-[#a8e10c] transition-colors"
            >
              Scroll to explore
              <ChevronDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 3 — TRUST & INTRODUCTION */}
      <Wrap id="intro" className="ix-grid-light">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-end mb-14">
          <div>
            <Eyebrow className="mb-4">About Intellixsoft</Eyebrow>
            <BlurText as="h2" className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.06]">
              Your Technology Partner for What&apos;s Next.
            </BlurText>
          </div>
          <Reveal delay={0.1}>
            <p className="text-base sm:text-lg leading-relaxed opacity-80 border-l-2 border-[#a8e10c] pl-5">
              Based in Bahawalpur, Pakistan, Intellixsoft helps startups, growing businesses, and entrepreneurs build, brand, and automate their digital presence—without juggling six disconnected vendors.
            </p>
            <div className="mt-5 pl-5">
              <button
                type="button"
                onClick={() => go('about')}
                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#17152b] dark:text-[#a8e10c] hover:underline"
              >
                Learn more about us
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>

        {/* Highlight Pillars */}
        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          {[
            ['Build', 'Responsive websites, custom web apps, and practical ML models.'],
            ['Design', 'Cohesive logos, brand kits, UI/UX screens, and marketing creatives.'],
            ['Grow & Automate', 'Search, paid ads, YouTube pipelines, and Facebook Messenger flows.'],
          ].map(([title, desc], i) => (
            <Reveal key={title} delay={i * 0.06}>
              <div className="rounded-2xl bg-[var(--card)] border border-[var(--border)] p-6 h-full shadow-sm">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#5c8209] dark:text-[#a8e10c]">0{i + 1} · {title}</p>
                <p className="mt-2.5 text-sm sm:text-base opacity-80 leading-relaxed">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Signature Interactive 3D Stacked Services Builder */}
        <Reveal>
          <ServiceStack3D selected={picked} toggle={toggleService} onStart={startProject} />
        </Reveal>
      </Wrap>

      {/* SECTION 4 — OUR SERVICES */}
      <Wrap id="services" className="bg-[#17152b] text-[#f3efe6] ix-grid-dark">
        <SectionHeader
          eyebrow="Our Services"
          title="Everything You Need to Grow Digitally."
          description="Six specialized capabilities under one roof—hire a single service or combine them into a unified roadmap."
          dark
          action={
            <Btn variant="ghost-dark" icon onClick={() => go('services')}>
              View Packages
            </Btn>
          }
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.05}>
              <TiltedCard maxTilt={6} className="h-full rounded-3xl">
                <SpotlightCard className="h-full rounded-3xl bg-[#232039] border border-white/10 hover:border-[#a8e10c]/60 transition-colors p-7 flex flex-col">
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#a8e10c] text-[#17152b] shadow-[-4px_4px_0_#5c8209]">
                      <BrandIcon name={s.icon} className="w-6 h-6" />
                    </span>
                    <span className="rounded-full bg-white/[0.06] border border-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#c9c6da]">
                      {s.category}
                    </span>
                  </div>

                  <h3 className="text-2xl font-extrabold tracking-tight text-[#f3efe6]">{s.name}</h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#c9c6da] leading-relaxed">{s.summary}</p>

                  <ul className="mt-5 space-y-1.5 flex-1">
                    {s.highlights.slice(0, 4).map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs sm:text-sm text-[#f3efe6]/85">
                        <Check className="w-3.5 h-3.5 text-[#a8e10c] shrink-0" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => go(`service-${s.id}`)}
                    className="mt-7 pt-4 border-t border-white/10 w-full flex items-center justify-between text-sm font-extrabold text-[#a8e10c] group"
                  >
                    <span>Learn More</span>
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-white/5 group-hover:bg-[#a8e10c] group-hover:text-[#17152b] transition-colors">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>
                </SpotlightCard>
              </TiltedCard>
            </Reveal>
          ))}
        </div>
      </Wrap>

      {/* SECTION 5 — WHY CHOOSE INTELLIXSOFT */}
      <Wrap className="ix-grid-light">
        <SectionHeader
          eyebrow="Why Choose Us"
          title="Why Businesses Choose Intellixsoft."
          description="Straightforward collaboration, modern engineering, and clear deliverables—built on honesty rather than hype."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_CHOOSE.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <SpotlightCard
                spotlightColor="rgba(168, 225, 12, 0.16)"
                className="h-full rounded-2xl bg-[var(--card)] border border-[var(--border)] p-6 hover:border-[#a8e10c] transition-colors shadow-[0_12px_28px_rgba(23,21,43,0.06)]"
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#17152b] text-[#a8e10c] mb-5">
                  <BrandIcon name={item.icon} className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-extrabold tracking-tight">{item.title}</h3>
                <p className="mt-2 text-sm sm:text-base opacity-75 leading-relaxed">{item.desc}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        {/* Working Standards Strip */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 rounded-3xl bg-[#17152b] text-[#f3efe6] p-6 sm:p-8 border border-white/10">
          {STANDARDS.map(([title, desc]) => (
            <div key={title} className="border-t-2 border-[#a8e10c] pt-4">
              <h3 className="font-extrabold text-base text-[#f3efe6]">{title}</h3>
              <p className="mt-1.5 text-sm text-[#c9c6da] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </Wrap>

      {/* SECTION 6 — OUR WORK / CONCEPT SHOWCASES */}
      <Wrap id="work" className="bg-[var(--bg)] border-t border-[var(--border)]">
        <SectionHeader
          eyebrow="Our Work"
          title="Turning Ideas Into Real Digital Products."
          description="Explore clearly labeled concept showcases demonstrating how we architect web, ML, design, marketing, and automation solutions. Replace these slots with verified client launches anytime."
          action={
            <Btn dark icon onClick={() => go('work')}>
              Full Showcase
            </Btn>
          }
        />

        {/* Category filter pills */}
        <div className="flex flex-wrap gap-2 mb-9" role="tablist" aria-label="Filter projects by category">
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const active = portfolioFilter === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setPortfolioFilter(cat)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold border transition-all ${
                  active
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
            {visiblePortfolio.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col rounded-3xl bg-[var(--card)] border border-[var(--border)] p-4 shadow-[0_14px_34px_rgba(23,21,43,0.08)] hover:border-[#a8e10c] transition-colors"
              >
                <PortfolioPreview type={item.previewType} />

                <div className="p-2 pt-4 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-wider opacity-65">{item.category}</p>
                    <span className="rounded-full bg-[#17152b] border border-[#a8e10c]/50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#a8e10c]">
                      Concept
                    </span>
                  </div>
                  <h3 className="mt-1 text-xl font-extrabold tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-sm opacity-75 leading-relaxed flex-1">{item.shortDesc}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tech.slice(0, 3).map((t) => (
                      <span key={t} className="rounded-full bg-[#17152b]/5 dark:bg-white/10 px-2.5 py-1 text-[11px] font-semibold">
                        {t}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveModal(item)}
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

      {/* SECTION 7 — DEVELOPMENT PROCESS */}
      <ProcessTimeline />

      {/* SECTION 8 — ADVANCED TECHNOLOGY ECOSYSTEM */}
      <TechEcosystem />

      {/* SECTION 9 — TESTIMONIALS (HONEST / ZERO FAKE REVIEWS) */}
      <Wrap className="border-t border-[var(--border)]">
        <SectionHeader
          eyebrow="Client Voices"
          title="What Our Clients Say."
          description="We publish only real, verified client reviews—never invented quotes."
          center
        />

        {TESTIMONIALS.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-7 shadow-sm">
                <p className="text-base leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-5 font-extrabold">{t.name}</p>
                <p className="text-xs opacity-70">{t.company} · {t.category}</p>
              </div>
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="max-w-3xl mx-auto rounded-[2rem] bg-[#17152b] text-[#f3efe6] p-8 sm:p-12 text-center border border-white/10 shadow-[-10px_10px_0_#a8e10c]">
              <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-[#a8e10c]/15 text-[#a8e10c]">
                <MessageSquareQuote className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Verified client stories will live right here.
              </h3>
              <p className="mt-4 text-sm sm:text-base text-[#c9c6da] max-w-xl mx-auto leading-relaxed">
                We intentionally don&apos;t display fabricated reviews or placeholder quotes. Once completed clients approve public feedback, their name, company, and project category will appear in this carousel.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Btn icon onClick={() => go('contact')}>Start a Project With Us</Btn>
                <Btn variant="ghost-dark" onClick={() => go('about')}>
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#a8e10c]" aria-hidden="true" />
                    Meet Our Team
                  </span>
                </Btn>
              </div>
            </div>
          </Reveal>
        )}
      </Wrap>

      {/* SECTION 10 — FAQ */}
      <Faq
        title="Frequently Asked Questions."
        eyebrow="FAQ"
        description="Straight answers about how we work, pricing, international collaboration, and ongoing support."
        items={HOME_FAQS}
      />

      {/* SECTION 11 — FINAL CTA */}
      <FinalCTA />

      {/* Concept Showcase Detail Modal */}
      <PortfolioModal item={activeModal} onClose={() => setActiveModal(null)} />
    </main>
  );
}
