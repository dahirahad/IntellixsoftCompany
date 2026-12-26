import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown,
  ArrowUpRight,
  ArrowRight,
  Monitor,
  Server,
  Database,
  BrainCircuit,
  Palette,
  TrendingUp,
  Cloud,
  Box,
  Lightbulb,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
  Layers,
} from 'lucide-react';
import { TECH_DIVISIONS, TECH_APPLICATIONS, TECH_WORKFLOW } from '../data/techEcosystem.js';
import { go } from '../utils/navigation.js';
import { Aurora } from './reactbits/Aurora.jsx';
import { BlurText } from './reactbits/BlurText.jsx';
import { SpotlightCard } from './reactbits/SpotlightCard.jsx';
import { TiltedCard } from './reactbits/TiltedCard.jsx';
import { Magnet } from './reactbits/Magnet.jsx';
import { Btn, Eyebrow, Reveal } from './ui.jsx';
import { TechLogo } from './TechLogo.jsx';
import { TechOrbitCanvas } from './TechOrbitCanvas.jsx';

const UI_ICON_MAP = {
  MonitorCode: Monitor,
  Server,
  Database,
  BrainCircuit,
  Palette,
  TrendingUp,
  Cloud,
  Box,
  Lightbulb,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
};

function DivisionIcon({ name, className = 'w-5 h-5' }) {
  const Icon = UI_ICON_MAP[name] || Layers;
  return <Icon className={className} strokeWidth={1.9} aria-hidden="true" />;
}

function ApplicationVisual({ type }) {
  if (type === 'web') {
    return (
      <div className="h-32 rounded-xl bg-[#17152b] border border-white/10 p-3.5 flex flex-col justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#a8e10c]" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="ml-auto h-1.5 w-16 rounded-full bg-white/10" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="h-14 rounded-lg bg-[#25213f] border border-white/10" />
          <div className="h-14 rounded-lg bg-[#a8e10c]/90" />
          <div className="h-14 rounded-lg bg-[#2e2a58] border border-white/10" />
        </div>
      </div>
    );
  }
  if (type === 'ai') {
    return (
      <div className="h-32 rounded-xl bg-[#17152b] border border-white/10 p-3.5 flex items-center justify-center">
        <svg viewBox="0 0 220 80" className="w-full h-full" aria-hidden="true">
          <line x1="30" y1="20" x2="110" y2="40" stroke="rgba(243,239,230,0.22)" strokeWidth="1.5" />
          <line x1="30" y1="60" x2="110" y2="40" stroke="rgba(243,239,230,0.22)" strokeWidth="1.5" />
          <line x1="110" y1="40" x2="190" y2="20" stroke="#a8e10c" strokeWidth="1.8" />
          <line x1="110" y1="40" x2="190" y2="60" stroke="rgba(168,225,12,0.45)" strokeWidth="1.5" />
          <circle cx="30" cy="20" r="8" fill="#2e2a58" stroke="#c9c6da" strokeWidth="1.5" />
          <circle cx="30" cy="60" r="8" fill="#2e2a58" stroke="#c9c6da" strokeWidth="1.5" />
          <circle cx="110" cy="40" r="14" fill="#a8e10c" />
          <circle cx="190" cy="20" r="8" fill="#25213f" stroke="#a8e10c" strokeWidth="1.8" />
          <circle cx="190" cy="60" r="8" fill="#25213f" stroke="#c9c6da" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }
  if (type === 'data') {
    const heights = [36, 52, 44, 70, 62, 86, 78];
    return (
      <div className="h-32 rounded-xl bg-[#17152b] border border-white/10 p-3.5 flex items-end gap-2">
        {heights.map((h, i) => (
          <div
            key={i}
            className={`flex-1 rounded-t-md ${i >= 5 ? 'bg-[#a8e10c]' : 'bg-[#2e2a58] border border-white/10'}`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    );
  }
  return (
    <div className="h-32 rounded-xl bg-[#17152b] border border-white/10 p-3.5 grid place-items-center relative overflow-hidden">
      <div className="h-16 w-16 rounded-2xl border border-[#a8e10c]/70 bg-[#2e2a58] rotate-12 shadow-[-6px_6px_0_#a8e10c]" />
      <div className="absolute h-24 w-24 rounded-full border border-white/15 border-dashed" />
    </div>
  );
}

export function TechEcosystem() {
  const [filterId, setFilterId] = useState('all');
  const [expandedId, setExpandedId] = useState('frontend');
  const [orbitActiveId, setOrbitActiveId] = useState('frontend');
  const [hoveredTech, setHoveredTech] = useState(null);

  const visibleDivisions =
    filterId === 'all'
      ? TECH_DIVISIONS
      : TECH_DIVISIONS.filter((d) => d.id === filterId);

  const handleOrbitSelect = (id) => {
    setOrbitActiveId(id);
    setExpandedId(id);
    setFilterId(id);
    document.getElementById('ecosystem-cards')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const activeOrbitDivision =
    TECH_DIVISIONS.find((d) => d.id === orbitActiveId) || TECH_DIVISIONS[0];

  return (
    <section
      id="technologies"
      className="relative bg-[#17152b] text-[#f3efe6] px-5 sm:px-8 py-20 sm:py-28 overflow-hidden ix-grid-dark border-y border-white/10"
    >
      <Aurora intensity="hero" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* A & B — TWO-PART ECOSYSTEM HERO */}
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center mb-16">
          <div>
            <Eyebrow dark className="mb-5">Our Technology Ecosystem</Eyebrow>
            <BlurText
              as="h2"
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.035em] leading-[1.03] text-[#f3efe6]"
            >
              Technology That Powers <span className="text-[#a8e10c]">Tomorrow.</span>
            </BlurText>
            <p className="mt-5 text-base sm:text-lg text-[#c9c6da] max-w-xl leading-relaxed">
              We combine modern technologies, intelligent systems, and creative tools to build scalable digital experiences that help businesses innovate, compete, and grow.
            </p>

            {/* Quick Capability Summary Strip */}
            <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-lg">
              {[
                ['08', 'Specializations'],
                ['40+', 'Tools & Libraries'],
                ['End-to-End', 'Web · AI · Growth'],
              ].map(([val, label]) => (
                <div key={label} className="rounded-2xl bg-[#232039]/90 border border-white/10 px-4 py-3">
                  <span className="block text-lg font-extrabold text-[#a8e10c] tracking-tight">{val}</span>
                  <span className="block text-[11px] font-semibold text-[#c9c6da]">{label}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Magnet>
                <Btn
                  icon
                  onClick={() => document.getElementById('ecosystem-cards')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Explore Our Capabilities
                </Btn>
              </Magnet>
              <button
                type="button"
                onClick={() => go('services')}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#c9c6da] hover:text-[#a8e10c] transition-colors"
              >
                See Services &amp; Packages
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Side — Interactive 3D Technology Orbit */}
          <div className="flex flex-col items-center">
            <TechOrbitCanvas activeId={orbitActiveId} onSelect={handleOrbitSelect} />
            <div className="mt-4 rounded-2xl bg-[#232039]/80 border border-white/10 px-4 py-2.5 text-center max-w-sm">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#a8e10c]">
                Orbit Node · {activeOrbitDivision.num} {activeOrbitDivision.shortLabel}
              </p>
              <p className="mt-0.5 text-xs text-[#c9c6da]">
                Click any orbiting technology icon to inspect that division below.
              </p>
            </div>
          </div>
        </div>

        {/* F — INTERACTIVE CATEGORY FILTER BAR */}
        <div id="ecosystem-cards" className="scroll-mt-24 pt-4">
          <div className="flex flex-wrap items-center gap-2 mb-8" role="tablist" aria-label="Filter technology ecosystem divisions">
            <button
              role="tab"
              aria-selected={filterId === 'all'}
              type="button"
              onClick={() => setFilterId('all')}
              className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-bold border transition-colors ${
                filterId === 'all'
                  ? 'bg-[#a8e10c] text-[#17152b] border-[#d6ff5c] shadow-[0_3px_0_#5c8209]'
                  : 'bg-[#232039] text-[#c9c6da] border-white/15 hover:border-[#a8e10c]'
              }`}
            >
              All Divisions (8)
            </button>
            {TECH_DIVISIONS.map((div) => {
              const active = filterId === div.id;
              return (
                <button
                  key={div.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => {
                    setFilterId(div.id);
                    setOrbitActiveId(div.id);
                    setExpandedId(div.id);
                  }}
                  className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-bold border transition-colors ${
                    active
                      ? 'bg-[#a8e10c] text-[#17152b] border-[#d6ff5c] shadow-[0_3px_0_#5c8209]'
                      : 'bg-[#232039] text-[#c9c6da] border-white/15 hover:border-[#a8e10c] hover:text-[#f3efe6]'
                  }`}
                >
                  <span className="opacity-70 mr-1.5 font-mono text-[11px]">{div.num}</span>
                  {div.shortLabel}
                </button>
              );
            })}
          </div>

          {/* C, D & E — 8 INTERACTIVE TECHNOLOGY DIVISION CARDS */}
          <motion.div
            layout
            className={`grid gap-5 ${
              visibleDivisions.length === 1 ? 'grid-cols-1 max-w-4xl' : 'sm:grid-cols-2 lg:grid-cols-2'
            }`}
          >
            <AnimatePresence mode="popLayout">
              {visibleDivisions.map((div) => {
                const isExpanded = expandedId === div.id || visibleDivisions.length === 1;
                const activeTip = hoveredTech?.divId === div.id ? hoveredTech : null;

                return (
                  <motion.article
                    key={div.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <TiltedCard maxTilt={4} className="h-full rounded-3xl">
                      <SpotlightCard
                        spotlightColor="rgba(168, 225, 12, 0.14)"
                        className={`h-full rounded-3xl border p-6 sm:p-7 transition-colors flex flex-col ${
                          orbitActiveId === div.id
                            ? 'bg-[#25213f] border-[#a8e10c]/50 shadow-[0_14px_40px_rgba(0,0,0,0.35)]'
                            : 'bg-[#232039] border-white/10 hover:border-[#a8e10c]/50'
                        }`}
                      >
                        {/* Card Top Row */}
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-3.5">
                            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#a8e10c]/15 border border-[#a8e10c]/40 text-[#a8e10c]">
                              <DivisionIcon name={div.icon} className="w-5 h-5" />
                            </span>
                            <div>
                              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#a8e10c]">
                                Category {div.num}
                              </span>
                              <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#f3efe6] leading-snug">
                                {div.title}
                              </h3>
                            </div>
                          </div>
                        </div>

                        <p className="mt-3.5 text-sm text-[#c9c6da] leading-relaxed">{div.description}</p>

                        {/* Official Technology Logos Grid (horizontal scroll on very narrow mobile if needed) */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          {div.technologies.map((tech) => {
                            const isTechHover = hoveredTech?.divId === div.id && hoveredTech?.name === tech.name;
                            return (
                              <button
                                key={tech.name}
                                type="button"
                                onMouseEnter={() => setHoveredTech({ divId: div.id, ...tech })}
                                onMouseLeave={() => setHoveredTech(null)}
                                onFocus={() => setHoveredTech({ divId: div.id, ...tech })}
                                onBlur={() => setHoveredTech(null)}
                                title={tech.role}
                                className={`group/chip inline-flex items-center gap-2 rounded-xl px-3 py-2 border text-xs font-semibold transition-all ${
                                  isTechHover
                                    ? 'bg-[#17152b] border-[#a8e10c] text-[#f3efe6] -translate-y-0.5'
                                    : 'bg-[#17152b]/75 border-white/10 text-[#f3efe6]/90 hover:border-[#a8e10c]/60'
                                }`}
                              >
                                <TechLogo icon={tech.icon} name={tech.name} size={16} darkSurface />
                                <span>{tech.name}</span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Accessible Live Hover/Focus Info Tooltip Bar */}
                        <div className="mt-3 min-h-[2.25rem] flex items-center">
                          <AnimatePresence mode="wait">
                            {activeTip ? (
                              <motion.p
                                key={activeTip.name}
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.16 }}
                                className="text-xs text-[#a8e10c] bg-[#17152b]/70 border border-[#a8e10c]/30 rounded-lg px-3 py-1.5 leading-snug"
                              >
                                <strong className="text-[#f3efe6]">{activeTip.name}:</strong> {activeTip.role}
                              </motion.p>
                            ) : (
                              <p className="text-[11px] text-[#c9c6da]/55">
                                Hover or focus any technology above to see its role.
                              </p>
                            )}
                          </AnimatePresence>
                        </div>

                        {/* Expandable Category Details */}
                        <div className="mt-auto pt-4 border-t border-white/10">
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() => {
                              setOrbitActiveId(div.id);
                              setExpandedId(isExpanded && visibleDivisions.length > 1 ? null : div.id);
                            }}
                            className="w-full flex items-center justify-between text-xs sm:text-sm font-extrabold text-[#a8e10c] group"
                          >
                            <span>{isExpanded ? 'Hide Details' : 'Explore Category'}</span>
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                              aria-hidden="true"
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25 }}
                                className="overflow-hidden"
                              >
                                <div className="pt-4 space-y-3">
                                  <p className="text-xs sm:text-sm text-[#c9c6da] leading-relaxed">
                                    <strong className="text-[#f3efe6]">Engineering focus:</strong> {div.focus}
                                  </p>
                                  <button
                                    type="button"
                                    onClick={() => go(`service-${div.relatedService}`)}
                                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f3efe6] underline decoration-[#a8e10c] underline-offset-4 hover:text-[#a8e10c]"
                                  >
                                    Related Intellixsoft service
                                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                  </button>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </SpotlightCard>
                    </TiltedCard>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* G — TECHNOLOGY IN ACTION (4 APPLICATION CARDS) */}
        <div className="mt-24 pt-16 border-t border-white/10">
          <div className="max-w-2xl mb-10">
            <Eyebrow dark className="mb-4">Applied Engineering</Eyebrow>
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#f3efe6]">
              Technology in Action.
            </h3>
            <p className="mt-3 text-base text-[#c9c6da] leading-relaxed">
              Explore how our technology expertise comes together to build real-world digital solutions.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TECH_APPLICATIONS.map((app, i) => (
              <Reveal key={app.id} delay={i * 0.05}>
                <SpotlightCard className="h-full rounded-3xl bg-[#232039] border border-white/10 hover:border-[#a8e10c]/50 transition-colors p-5 flex flex-col">
                  <ApplicationVisual type={app.visual} />
                  <h4 className="mt-4 text-lg font-extrabold tracking-tight text-[#f3efe6]">{app.title}</h4>
                  <p className="mt-2 text-xs sm:text-sm text-[#c9c6da] leading-relaxed flex-1">{app.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {app.tech.map((t) => (
                      <span key={t} className="rounded-full bg-[#17152b] border border-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#c9c6da]">
                        {t}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => go(`service-${app.serviceId}`)}
                    className="mt-5 pt-3 border-t border-white/10 inline-flex items-center justify-between text-xs font-extrabold text-[#a8e10c] hover:underline"
                  >
                    Explore Solution
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* H — HORIZONTAL DEVELOPMENT WORKFLOW STRIP */}
        <div className="mt-20 rounded-3xl bg-[#232039]/90 border border-white/10 p-6 sm:p-9">
          <p className="text-center text-xs font-extrabold uppercase tracking-[0.18em] text-[#a8e10c] mb-7">
            End-to-End Technology Workflow
          </p>
          <div className="relative">
            {/* Animated connecting line on desktop */}
            <div aria-hidden="true" className="hidden lg:block absolute top-6 left-10 right-10 h-[2px] bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="h-full origin-left bg-[#a8e10c]"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 relative z-10">
              {TECH_WORKFLOW.map((step, i) => (
                <motion.div
                  key={step.key}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="flex flex-col items-center text-center"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#17152b] border border-[#a8e10c]/50 text-[#a8e10c] shadow-[0_6px_0_#0d0c1b]">
                    <DivisionIcon name={step.icon} className="w-5 h-5" />
                  </span>
                  <span className="mt-3 text-xs font-extrabold tracking-[0.14em] text-[#f3efe6]">
                    {step.label}
                  </span>
                  <span className="mt-1 text-[11px] text-[#c9c6da] leading-snug">
                    {step.desc}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
