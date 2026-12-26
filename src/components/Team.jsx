import { useState } from 'react';
import { UserRound, RotateCw } from 'lucide-react';
import { CONTACT, PROCESS_STEPS } from '../data/content.js';
import { TEAM, SKILLS, CEO_PHOTO } from '../data/team.js';
import { Wrap, SectionHeader, Reveal, Tilt } from './ui.jsx';

export function Member({ m }) {
  const [flip, setFlip] = useState(false);
  const side = { backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' };
  const skills = (SKILLS[m.role] || []).slice(1);

  return (
    <button
      type="button"
      onClick={() => setFlip((v) => !v)}
      aria-pressed={flip}
      className="h-[23rem] w-full text-left focus-visible:outline-none group"
      style={{ perspective: '1000px' }}
    >
      <span
        className="relative block h-full w-full transition-transform duration-700"
        style={{ transformStyle: 'preserve-3d', transform: flip ? 'rotateY(180deg)' : 'none' }}
      >
        <span
          style={side}
          aria-hidden={flip}
          className="absolute inset-0 flex flex-col rounded-t-[6rem] rounded-b-2xl overflow-hidden bg-[var(--card)] border border-black/10 dark:border-white/10 shadow-xl"
        >
          <span className="flex-1 min-h-0 grid place-items-center bg-[#dfe9c4] text-[#17152b] relative">
            {m.photo ? (
              <img src={m.photo} alt={m.name} className="h-full w-full object-cover" loading="lazy" />
            ) : (
              <div className="flex flex-col items-center gap-2 opacity-65">
                <UserRound className="w-14 h-14 stroke-[1.4]" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-[0.14em]">Photo Slot</span>
              </div>
            )}
            <span className="absolute top-4 right-5 grid h-8 w-8 place-items-center rounded-full bg-[#17152b]/85 text-[#a8e10c]">
              <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </span>
          <span className="block p-5 text-center">
            <b className="block text-lg font-extrabold tracking-tight">{m.name}</b>
            <span className="block text-sm opacity-75 mt-0.5">{m.role}</span>
          </span>
        </span>

        <span
          style={{ ...side, transform: 'rotateY(180deg)' }}
          aria-hidden={!flip}
          className="absolute inset-0 grid place-items-center rounded-t-[6rem] rounded-b-2xl bg-[#a8e10c] text-[#17152b] p-7 text-center"
        >
          <span>
            <b className="block text-xl font-extrabold mb-3">{m.role}</b>
            <p className="text-sm sm:text-base leading-relaxed font-medium">{m.about}</p>
            <span className="flex flex-wrap justify-center gap-2 mt-5">
              {skills.map((k) => (
                <span key={k} className="rounded-full bg-[#17152b] text-[#f3efe6] px-3 py-1 text-xs font-bold">
                  {k}
                </span>
              ))}
            </span>
          </span>
        </span>
      </span>
    </button>
  );
}

export const TeamGrid = ({ list = TEAM }) => (
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
    {list.map((m, i) => (
      <Reveal key={m.role} delay={i * 0.05}>
        <Tilt maxTilt={7} className="rounded-t-[6rem] rounded-b-2xl shadow-[-8px_10px_0_rgba(168,225,12,0.55)]">
          <Member m={m} />
        </Tilt>
      </Reveal>
    ))}
  </div>
);

export const CeoCard = () => (
  <Wrap>
    <SectionHeader eyebrow="Leadership" title="A message from our CEO" />
    <Reveal>
      <Tilt
        maxTilt={5}
        className="relative rounded-[2rem] bg-[#17152b] text-[#f3efe6] p-7 sm:p-11 grid sm:grid-cols-[230px_1fr] gap-9 items-center shadow-[-12px_12px_0_#a8e10c] ml-2 sm:ml-3 border border-white/10"
      >
        <div
          className="pop h-64 sm:h-72 rounded-t-full rounded-b-2xl overflow-hidden bg-[#dfe9c4] text-[#17152b] grid place-items-center shadow-2xl"
          style={{ transform: 'translateZ(36px)' }}
        >
          {CEO_PHOTO ? (
            <img src={CEO_PHOTO} alt={CONTACT.ceo} className="h-full w-full object-cover" loading="lazy" />
          ) : (
            <div className="flex flex-col items-center gap-2 opacity-65">
              <UserRound className="w-16 h-16 stroke-[1.3]" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.14em]">CEO Photo</span>
            </div>
          )}
        </div>
        <blockquote className="pop text-xl sm:text-2xl leading-snug font-medium">
          &ldquo;We built Intellixsoft to make reliable technology and thoughtful design accessible to ambitious businesses. Our promise is simple: listen carefully, communicate honestly, and deliver work we are proud to stand behind.&rdquo;
          <footer className="mt-7">
            <b className="block text-2xl font-extrabold text-[#a8e10c]">{CONTACT.ceo}</b>
            <span className="text-sm sm:text-base text-[#c9c6da]">Chief Executive Officer · Intellixsoft</span>
          </footer>
        </blockquote>
      </Tilt>
    </Reveal>
  </Wrap>
);

export function Journey() {
  const [n, setN] = useState(0);
  const step = PROCESS_STEPS[n];
  return (
    <Wrap className="bg-[#17152b] text-[#f3efe6] ix-grid-dark">
      <SectionHeader eyebrow="Workflow" title="How your project moves through the team" dark />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4" style={{ perspective: '800px' }}>
        {PROCESS_STEPS.map((s, i) => (
          <button
            type="button"
            key={s.title}
            aria-pressed={i === n}
            onClick={() => setN(i)}
            className={`rounded-2xl py-7 px-3 text-lg sm:text-xl font-extrabold transition duration-500 ${
              i === n
                ? 'bg-[#a8e10c] text-[#17152b] -translate-y-2 shadow-[0_12px_0_#4f6b00]'
                : 'bg-[#25213f] text-[#f3efe6] border border-white/10 shadow-[0_8px_0_#0d0c1b] hover:border-[#a8e10c]/50'
            }`}
            style={{ transform: i === n ? 'rotateX(0deg)' : 'rotateX(18deg)' }}
          >
            <span className="block text-xs font-bold opacity-70 mb-1">{s.num}</span>
            {s.title}
          </button>
        ))}
      </div>
      <div role="status" className="mt-10 grid sm:grid-cols-3 gap-6">
        {[
          ['Led by', step.lead],
          [`${step.title} stage`, step.desc],
          ['You receive', step.output],
        ].map(([k, v]) => (
          <div key={k} className="rounded-2xl bg-[#25213f]/80 border border-white/10 p-5 border-t-2 border-t-[#a8e10c]">
            <h3 className="font-extrabold text-base text-[#a8e10c]">{k}</h3>
            <p className="mt-2 text-sm sm:text-base text-[#c9c6da] leading-relaxed">{v}</p>
          </div>
        ))}
      </div>
    </Wrap>
  );
}
