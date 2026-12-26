import { lazy, Suspense, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import {
  ArrowUpRight,
  ChevronDown,
  MapPin,
  Navigation,
  MessageCircle,
  Quote,
  Globe,
  Check,
  UserRound,
} from 'lucide-react';
import { SERVICES, getWhatsAppUrl } from '../data/content.js';
import { TEAM, SKILLS } from '../data/team.js';
import {
  STORY_TIMELINE,
  CEO_PROFILE,
  CULTURE_ITEMS,
  CULTURE_VALUES,
  BELIEFS,
  OFFICE,
} from '../data/aboutStory.js';
import { go } from '../utils/navigation.js';
import { Btn, Eyebrow, Wrap, Reveal } from '../components/ui.jsx';
import { Aurora } from '../components/reactbits/Aurora.jsx';
import { SplitText } from '../components/reactbits/SplitText.jsx';
import { BlurText } from '../components/reactbits/BlurText.jsx';
import { SpotlightCard } from '../components/reactbits/SpotlightCard.jsx';
import { TiltedCard } from '../components/reactbits/TiltedCard.jsx';
import { Magnet } from '../components/reactbits/Magnet.jsx';
import { BrandIcon } from '../components/BrandIcon.jsx';
import { EditorialFrame } from '../components/EditorialFrame.jsx';
import { AboutCertificate } from '../components/AboutCertificate.jsx';

const HeroCanvas3D = lazy(() =>
  import('../components/HeroCanvas3D.jsx').then((m) => ({ default: m.HeroCanvas3D }))
);

// Asymmetric editorial tile layout patterns for Chapter 04 (6+ team members)
const TEAM_LAYOUT = [
  'md:col-span-7 md:aspect-[16/11]',
  'md:col-span-5 md:aspect-[4/5]',
  'md:col-span-4 md:aspect-[3/4]',
  'md:col-span-4 md:aspect-[4/4]',
  'md:col-span-4 md:aspect-[3/4]',
  'md:col-span-12 md:aspect-[21/8]',
];

export function About() {
  const [activeYearIdx, setActiveYearIdx] = useState(0);
  const [activeMember, setActiveMember] = useState(null);
  const cultureRef = useRef(null);
  const { scrollYProgress: cultureScroll } = useScroll({
    target: cultureRef,
    offset: ['start end', 'end start'],
  });
  const collageY = useTransform(cultureScroll, [0, 1], [24, -24]);

  const activeYear = STORY_TIMELINE[activeYearIdx];
  const waHref = getWhatsAppUrl('Assalam-o-Alaikum Intellixsoft! I would like to connect with your team.');

  return (
    <main>
      {/* ══════════════════════════════════════════════════
          CHAPTER 01 — THE INTRODUCTION (FULL-SCREEN HERO)
          ══════════════════════════════════════════════════ */}
      <section className="relative bg-[#17152b] text-[#f3efe6] px-5 sm:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 min-h-[calc(100svh-76px)] flex flex-col justify-center overflow-hidden ix-grid-dark">
        <Aurora intensity="hero" />

        <div className="max-w-6xl mx-auto w-full relative z-10 grid lg:grid-cols-[1.25fr_0.75fr] gap-10 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Eyebrow dark className="mb-6">
                Bahawalpur, Pakistan — Three Years of Innovation
              </Eyebrow>
            </motion.div>

            <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#a8e10c] mb-3">
              Chapter 01 — The Introduction
            </p>

            <h1 className="text-4xl sm:text-6xl lg:text-[4.3rem] font-extrabold tracking-[-0.04em] leading-[0.98] text-[#f3efe6]">
              <SplitText text="WE DON'T JUST BUILD SOFTWARE." delay={0.04} />{' '}
              <span className="text-[#a8e10c]">
                <SplitText text="WE BUILD POSSIBILITIES." delay={0.28} />
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-6 text-base sm:text-xl text-[#c9c6da] max-w-xl leading-relaxed"
            >
              Three years of creativity, technology, collaboration, and a vision to build something meaningful.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.64 }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <Magnet>
                <Btn
                  icon
                  onClick={() => document.getElementById('chapter-02')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Begin the Story
                </Btn>
              </Magnet>
              <Btn variant="ghost-dark" onClick={() => go('contact')}>Talk to Our Team</Btn>
            </motion.div>
          </div>

          <div className="relative h-[280px] sm:h-[390px] lg:h-[460px] w-full">
            <Suspense
              fallback={
                <div className="h-full w-full grid place-items-center">
                  <div className="h-44 w-44 rounded-3xl border border-[#a8e10c]/40 bg-[#25213f]/60 animate-pulse" />
                </div>
              }
            >
              <HeroCanvas3D variant="hero" />
            </Suspense>
            <div className="hidden sm:flex ix-float absolute bottom-8 left-2 items-center gap-2 rounded-2xl ix-glass px-4 py-2.5 shadow-xl">
              <MapPin className="w-3.5 h-3.5 text-[#a8e10c]" aria-hidden="true" />
              <span className="text-xs font-bold text-[#f3efe6]">Ruhul Plaza · Bahawalpur</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => document.getElementById('chapter-02')?.scrollIntoView({ behavior: 'smooth' })}
          className="relative z-10 mt-10 mx-auto hidden md:inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#c9c6da]/75 hover:text-[#a8e10c] transition-colors"
        >
          Scroll the documentary
          <ChevronDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
        </button>
      </section>

      {/* ══════════════════════════════════════════════════
          CHAPTER 02 — OUR STORY, OUR EVOLUTION (3-YEAR TIMELINE)
          ══════════════════════════════════════════════════ */}
      <Wrap id="chapter-02" className="bg-[var(--bg)] ix-grid-light overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#5c8209] dark:text-[#a8e10c] mb-3">
              Chapter 02 — Our Story, Our Evolution
            </p>
            <BlurText as="h2" className="text-3xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.04]">
              Every Great Journey Has a Beginning.
            </BlurText>
          </div>
          <p className="text-sm sm:text-base opacity-75 max-w-md border-l-2 border-[#a8e10c] pl-4">
            A three-year documentary timeline of how Intellixsoft laid its foundation, evolved its craft, and expanded its digital ecosystem.
          </p>
        </div>

        {/* Horizontal Interactive Documentary Chapter Selector */}
        <div className="grid grid-cols-3 gap-3 sm:gap-5 mb-8" role="tablist" aria-label="Three year company timeline">
          {STORY_TIMELINE.map((yr, i) => {
            const active = activeYearIdx === i;
            return (
              <button
                key={yr.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveYearIdx(i)}
                className={`relative rounded-2xl p-4 sm:p-6 text-left border transition-all overflow-hidden ${
                  active
                    ? 'bg-[#17152b] text-[#f3efe6] border-[#a8e10c] shadow-[-6px_6px_0_#a8e10c]'
                    : 'bg-[var(--card)] border-[var(--border)] hover:border-[#a8e10c]'
                }`}
              >
                <span className={`block text-[11px] font-mono font-bold uppercase tracking-[0.16em] ${active ? 'text-[#a8e10c]' : 'opacity-60'}`}>
                  {yr.label}
                </span>
                <span className="mt-1 block text-base sm:text-xl font-extrabold tracking-tight leading-snug">
                  {yr.title}
                </span>
                <span className={`hidden sm:block mt-1 text-xs ${active ? 'text-[#c9c6da]' : 'opacity-65'}`}>
                  {yr.subtitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Documentary Chapter Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeYear.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-[2.25rem] bg-[#17152b] text-[#f3efe6] border border-white/10 p-6 sm:p-10 lg:p-12 overflow-hidden shadow-[0_24px_60px_rgba(23,21,43,0.22)]"
          >
            {/* Oversized documentary numeral watermark */}
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute -top-8 -right-4 text-[10rem] sm:text-[15rem] font-extrabold leading-none text-white/[0.04]"
            >
              {activeYear.num}
            </span>

            <div className="relative z-10 grid lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-12 items-center">
              <div>
                <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#a8e10c]">
                  {activeYear.label} — {activeYear.title}
                </p>
                <h3 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">
                  {activeYear.subtitle}
                </h3>
                <p className="mt-4 text-base sm:text-lg text-[#c9c6da] leading-relaxed">
                  {activeYear.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {activeYear.pillars.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm sm:text-base text-[#f3efe6]">
                      <Check className="w-4 h-4 text-[#a8e10c] shrink-0" aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <EditorialFrame
                src={activeYear.photo}
                alt={`${activeYear.label} — ${activeYear.title}`}
                label={`${activeYear.label} · ${activeYear.title}`}
                slotHint={activeYear.photoCaption}
                aspectClass="aspect-[16/11]"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </Wrap>

      {/* ══════════════════════════════════════════════════
          CHAPTER 03 — THE PEOPLE BEHIND THE VISION (CEO)
          ══════════════════════════════════════════════════ */}
      <Wrap className="bg-[#17152b] text-[#f3efe6] ix-grid-dark overflow-hidden">
        <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#a8e10c] mb-3">
          Chapter 03 — The People Behind the Vision
        </p>
        <BlurText as="h2" className="text-3xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.04] mb-12">
          Every Vision Needs a Leader.
        </BlurText>

        {/* Magazine-inspired Editorial CEO Showcase */}
        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-14 items-stretch">
          <Reveal>
            <div className="relative h-full">
              <div aria-hidden="true" className="hidden sm:block absolute -inset-4 rounded-[2.5rem] bg-[#a8e10c]/10 blur-2xl" />
              <EditorialFrame
                src={CEO_PROFILE.photo}
                alt={CEO_PROFILE.name}
                label="CEO Editorial Portrait"
                slotHint="Add verified CEO portrait (/images/ceo.jpg)"
                aspectClass="aspect-[3/4] lg:aspect-auto lg:h-full lg:min-h-[500px]"
                className="relative shadow-[-12px_12px_0_#a8e10c]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col justify-center">
            <Eyebrow dark className="mb-5 w-fit">{CEO_PROFILE.title}</Eyebrow>
            <h3 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] text-[#f3efe6]">
              {CEO_PROFILE.name}
            </h3>

            <p className="mt-5 text-base sm:text-lg text-[#c9c6da] leading-relaxed">
              {CEO_PROFILE.biography}
            </p>

            <div className="mt-7 rounded-2xl bg-[#232039] border border-white/10 border-l-4 border-l-[#a8e10c] p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#a8e10c]">Leadership Philosophy</p>
              <p className="mt-2 text-sm sm:text-base text-[#f3efe6] leading-relaxed">
                &ldquo;{CEO_PROFILE.philosophy}&rdquo;
              </p>
            </div>

            <div className="mt-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c9c6da]/75 mb-3">Focus Areas</p>
              <div className="flex flex-wrap gap-2">
                {CEO_PROFILE.expertise.map((item) => (
                  <span key={item} className="rounded-full bg-[#25213f] border border-white/15 px-4 py-1.5 text-xs font-bold text-[#f3efe6]">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {CEO_PROFILE.linkedin && (
              <a
                href={CEO_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-[#a8e10c] hover:underline w-fit"
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
                Connect on LinkedIn
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </Reveal>
        </div>

        {/* Separate Cinematic Leadership Note */}
        <Reveal className="mt-20">
          <div className="relative rounded-[2.5rem] bg-gradient-to-br from-[#2e2a58]/80 via-[#232039] to-[#17152b] border border-white/15 p-8 sm:p-14 overflow-hidden">
            <Quote className="w-14 h-14 text-[#a8e10c]/25 mb-6" aria-hidden="true" />
            <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#a8e10c] mb-4">
              A Note From Our Leadership
            </p>
            <blockquote className="text-2xl sm:text-3xl lg:text-[2.2rem] font-semibold tracking-[-0.02em] leading-[1.28] text-[#f3efe6] max-w-4xl">
              &ldquo;{CEO_PROFILE.leadershipNote}&rdquo;
            </blockquote>
            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-full overflow-hidden bg-[#dfe9c4] text-[#17152b] shrink-0">
                  {CEO_PROFILE.photo ? (
                    <img src={CEO_PROFILE.photo} alt={CEO_PROFILE.name} className="h-full w-full object-cover" />
                  ) : (
                    <UserRound className="w-6 h-6 opacity-70" aria-hidden="true" />
                  )}
                </span>
                <div>
                  <p className="font-extrabold text-[#a8e10c]">{CEO_PROFILE.name}</p>
                  <p className="text-xs text-[#c9c6da]">{CEO_PROFILE.title} · Intellixsoft</p>
                </div>
              </div>
              {CEO_PROFILE.signature ? (
                <img src={CEO_PROFILE.signature} alt="CEO Signature" className="h-10 w-auto opacity-90" />
              ) : (
                <span className="text-xs font-mono italic text-[#c9c6da]/60 border-b border-white/20 pb-1">
                  Approved signature slot
                </span>
              )}
            </div>
          </div>
        </Reveal>
      </Wrap>

      {/* ══════════════════════════════════════════════════
          CHAPTER 04 — THE CREATIVE MINDS (ASYMMETRIC GALLERY)
          ══════════════════════════════════════════════════ */}
      <Wrap className="bg-[var(--bg)] ix-grid-light">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#5c8209] dark:text-[#a8e10c] mb-3">
              Chapter 04 — The Creative Minds
            </p>
            <BlurText as="h2" className="text-3xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.04]">
              Different Minds. One Shared Vision.
            </BlurText>
          </div>
          <p className="text-sm sm:text-base opacity-75 max-w-sm">
            Hover or tap any portrait tile to reveal role details and expertise. Update verified names &amp; portraits inside <code className="font-mono text-xs">src/data/team.js</code>.
          </p>
        </div>

        {/* Asymmetric Editorial Team Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {TEAM.map((m, i) => {
            const layoutCls = TEAM_LAYOUT[i % TEAM_LAYOUT.length];
            const skills = (SKILLS[m.role] || []).slice(1);
            const isOpen = activeMember === m.role;

            return (
              <Reveal key={m.role} delay={i * 0.04} className={layoutCls.split(' ')[0]}>
                <TiltedCard maxTilt={4} className="h-full rounded-[2rem]">
                  <button
                    type="button"
                    onClick={() => setActiveMember(isOpen ? null : m.role)}
                    aria-expanded={isOpen}
                    className={`group relative w-full h-full min-h-[280px] overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#2e2a58] via-[#232039] to-[#17152b] text-left shadow-[0_16px_40px_rgba(23,21,43,0.16)] focus-visible:outline-none ${layoutCls.split(' ').slice(1).join(' ')}`}
                  >
                    {m.photo ? (
                      <img
                        src={m.photo}
                        alt={m.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 ix-grid-dark flex flex-col items-center justify-center p-6 text-center">
                        <span className="grid h-16 w-16 place-items-center rounded-full bg-[#a8e10c]/15 border border-[#a8e10c]/40 text-[#a8e10c] mb-3">
                          <UserRound className="w-8 h-8 stroke-[1.4]" aria-hidden="true" />
                        </span>
                        <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#c9c6da]/70">
                          Authentic Portrait Slot
                        </span>
                      </div>
                    )}

                    {/* Gradient Scrim */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0d0c1b] via-[#17152b]/50 to-transparent"
                    />

                    {/* Floating Name + Hover/Tap Biography Reveal */}
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <span className="inline-block rounded-full bg-[#a8e10c] text-[#17152b] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider mb-2">
                        {m.role}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#f3efe6]">
                        {m.name}
                      </h3>

                      <div
                        className={`overflow-hidden transition-all duration-300 ${
                          isOpen
                            ? 'max-h-40 opacity-100 mt-2.5'
                            : 'max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100 group-hover:mt-2.5'
                        }`}
                      >
                        <p className="text-xs sm:text-sm text-[#c9c6da] leading-relaxed">{m.about}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {skills.map((k) => (
                            <span key={k} className="rounded-full bg-white/10 border border-white/15 px-2.5 py-0.5 text-[10px] font-bold text-[#f3efe6]">
                              {k}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </button>
                </TiltedCard>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Btn dark icon onClick={() => go('team')}>Explore Interactive Team View</Btn>
        </div>
      </Wrap>

      {/* ══════════════════════════════════════════════════
          CHAPTER 05 — THE INTELLIXSOFT CULTURE
          ══════════════════════════════════════════════════ */}
      <section ref={cultureRef} className="relative bg-[#17152b] text-[#f3efe6] px-5 sm:px-8 py-20 sm:py-28 ix-grid-dark overflow-hidden">
        <Aurora intensity="subtle" />
        <div className="max-w-6xl mx-auto relative z-10">
          <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#a8e10c] mb-3">
            Chapter 05 — The Intellixsoft Culture
          </p>
          <BlurText as="h2" className="text-3xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.04] mb-12">
            Not Just a Workplace. A Place to Create.
          </BlurText>

          {/* Interactive Parallax Image Collage */}
          <motion.div
            style={{ y: collageY }}
            className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-16"
          >
            {CULTURE_ITEMS.map((item) => (
              <EditorialFrame
                key={item.id}
                src={item.photo}
                alt={item.label}
                label={item.label}
                slotHint={`Upload real photo at ${item.slot}`}
                aspectClass=""
                className={`${item.span} ${item.height}`}
              />
            ))}
          </motion.div>

          {/* 5 Core Values */}
          <div className="divide-y divide-white/15 border-y border-white/15">
            {CULTURE_VALUES.map((v, i) => (
              <Reveal key={v.word} delay={i * 0.04}>
                <div className="py-6 sm:py-7 grid sm:grid-cols-[4rem_16rem_1fr] gap-2 sm:gap-6 items-baseline group">
                  <span className="text-xs font-mono font-bold text-[#a8e10c]">0{i + 1}</span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#f3efe6] group-hover:text-[#a8e10c] transition-colors">
                    {v.word}
                  </h3>
                  <p className="text-base text-[#c9c6da]">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CHAPTER 06 — WHAT WE BELIEVE (EDITORIAL PHILOSOPHY)
          ══════════════════════════════════════════════════ */}
      <Wrap className="bg-[var(--bg)] ix-grid-light">
        <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#5c8209] dark:text-[#a8e10c] mb-3">
          Chapter 06 — What We Believe
        </p>
        <BlurText as="h2" className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.04em] leading-[1.02] max-w-4xl mb-16">
          Technology Is Our Tool. <span className="text-[#5c8209] dark:text-[#a8e10c]">Impact Is Our Purpose.</span>
        </BlurText>

        <div className="grid md:grid-cols-3 gap-10 border-t-2 border-current pt-10">
          {BELIEFS.map((b, i) => (
            <Reveal key={b.num} delay={i * 0.07}>
              <span className="text-5xl sm:text-6xl font-extrabold text-[#a8e10c] leading-none block">
                {b.num}
              </span>
              <h3 className="mt-5 text-2xl sm:text-3xl font-extrabold tracking-tight">
                {b.title}
              </h3>
              <p className="mt-3 text-base opacity-75 leading-relaxed">{b.desc}</p>
            </Reveal>
          ))}
        </div>
      </Wrap>

      {/* ══════════════════════════════════════════════════
          CHAPTER 07 — OUR RECOGNITION (3D CERTIFICATE)
          ══════════════════════════════════════════════════ */}
      <Wrap className="bg-[#17152b] text-[#f3efe6] ix-grid-dark">
        <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#a8e10c] mb-3">
          Chapter 07 — Our Recognition
        </p>
        <BlurText as="h2" className="text-3xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.04] mb-12">
          Built With Commitment. Recognized With Credibility.
        </BlurText>
        <AboutCertificate />
      </Wrap>

      {/* ══════════════════════════════════════════════════
          CHAPTER 08 — OUR HOME IN BAHAWALPUR
          ══════════════════════════════════════════════════ */}
      <Wrap className="bg-[var(--bg)] ix-grid-light">
        <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#5c8209] dark:text-[#a8e10c] mb-3">
          Chapter 08 — Our Home in Bahawalpur
        </p>
        <BlurText as="h2" className="text-3xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.04] mb-5">
          Rooted Here. Connected Everywhere.
        </BlurText>
        <p className="text-lg sm:text-xl opacity-80 max-w-2xl leading-relaxed mb-12">
          &ldquo;{OFFICE.statement}&rdquo;
        </p>

        {/* Office Photo Slots */}
        <div className="grid md:grid-cols-3 gap-5 mb-8">
          {OFFICE.photos.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05}>
              <EditorialFrame
                src={p.photo}
                alt={p.label}
                label={p.label}
                slotHint={`Upload real office photo (${p.slot})`}
                aspectClass="aspect-[4/3]"
              />
            </Reveal>
          ))}
        </div>

        {/* Stylized Architectural Location Card with Animated Marker */}
        <div className="rounded-[2rem] bg-[#17152b] text-[#f3efe6] border border-white/10 p-7 sm:p-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center shadow-[0_20px_50px_rgba(23,21,43,0.18)]">
          <div>
            <p className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#a8e10c]">Visit Our Studio</p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight">{OFFICE.plaza}</h3>
            <p className="mt-1 text-base text-[#c9c6da]">{OFFICE.city}</p>
            <p className="mt-4 text-sm text-[#c9c6da] leading-relaxed max-w-md">
              Meet us in Bahawalpur or collaborate remotely from anywhere in the world. Message us on WhatsApp to schedule an in-person or online discovery session.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={OFFICE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#a8e10c] text-[#17152b] px-5 py-3 text-sm font-extrabold shadow-[0_4px_0_#5c8209] hover:bg-[#b8f01a] transition-colors"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                Get Directions
              </a>
              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-[#f3efe6] hover:border-[#a8e10c] hover:text-[#a8e10c] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp Studio
                </a>
              )}
            </div>
          </div>

          <div className="relative h-56 rounded-2xl bg-[#232039] border border-white/10 overflow-hidden ix-grid-dark grid place-items-center">
            {/* Decorative concentric location radar */}
            <div aria-hidden="true" className="h-40 w-40 rounded-full border border-[#a8e10c]/20 grid place-items-center">
              <div className="h-24 w-24 rounded-full border border-[#a8e10c]/40 grid place-items-center">
                <div className="relative grid h-11 w-11 place-items-center rounded-full bg-[#a8e10c] text-[#17152b] shadow-[0_0_28px_rgba(168,225,12,0.5)]">
                  <span className="absolute inset-0 rounded-full bg-[#a8e10c]/40 animate-ping motion-reduce:hidden" />
                  <MapPin className="relative w-5 h-5" aria-hidden="true" />
                </div>
              </div>
            </div>
            <span className="absolute bottom-3 left-3 rounded-full bg-[#17152b]/90 border border-white/15 px-3 py-1 text-[11px] font-bold text-[#f3efe6]">
              Ruhul Plaza · Bahawalpur, PK
            </span>
          </div>
        </div>
      </Wrap>

      {/* ══════════════════════════════════════════════════
          CHAPTER 09 — OUR DIGITAL CAPABILITIES
          ══════════════════════════════════════════════════ */}
      <Wrap className="bg-[#17152b] text-[#f3efe6] ix-grid-dark">
        <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#a8e10c] mb-3">
          Chapter 09 — Our Digital Capabilities
        </p>
        <BlurText as="h2" className="text-3xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.04] mb-12">
          Many Disciplines. One Creative Ecosystem.
        </BlurText>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.04}>
              <SpotlightCard className="h-full rounded-3xl bg-[#232039] border border-white/10 hover:border-[#a8e10c]/60 transition-colors p-6 flex flex-col">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#a8e10c] text-[#17152b] mb-4 shadow-[-3px_3px_0_#5c8209]">
                  <BrandIcon name={s.icon} className="w-5 h-5" />
                </span>
                <h3 className="text-xl font-extrabold tracking-tight text-[#f3efe6]">{s.name}</h3>
                <p className="mt-2 text-sm text-[#c9c6da] leading-relaxed flex-1">{s.summary}</p>
                <button
                  type="button"
                  onClick={() => go(`service-${s.id}`)}
                  className="mt-5 pt-3 border-t border-white/10 inline-flex items-center justify-between text-xs font-extrabold text-[#a8e10c] hover:underline"
                >
                  Explore Service
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Wrap>

      {/* ══════════════════════════════════════════════════
          CHAPTER 10 — THE NEXT CHAPTER (FULL-SCREEN FINALE)
          ══════════════════════════════════════════════════ */}
      <section className="relative bg-[#17152b] text-[#f3efe6] px-5 sm:px-8 py-28 sm:py-36 min-h-[75svh] flex items-center overflow-hidden ix-grid-dark border-t border-white/10">
        <Aurora intensity="cta" />

        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <p className="text-xs font-mono font-bold uppercase tracking-[0.22em] text-[#a8e10c] mb-5">
            Chapter 10 — The Next Chapter
          </p>
          <h2 className="text-4xl sm:text-6xl lg:text-[4.6rem] font-extrabold tracking-[-0.04em] leading-[0.98]">
            THE STORY <span className="text-[#a8e10c]">DOESN&apos;T END HERE.</span>
          </h2>
          <p className="mt-6 text-lg sm:text-xl text-[#c9c6da] max-w-2xl mx-auto leading-relaxed">
            We&apos;ve spent three years building our foundation. Now we&apos;re focused on creating what&apos;s next.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Magnet>
              <Btn icon onClick={() => go('contact')}>Let&apos;s Build the Future Together.</Btn>
            </Magnet>
            <Btn variant="ghost-dark" onClick={() => go('contact')}>Talk to Our Team</Btn>
          </div>
        </div>
      </section>
    </main>
  );
}
