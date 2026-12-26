import { useState } from 'react';
import { TEAM, SKILLS } from '../data/team.js';
import { go } from '../utils/navigation.js';
import { Btn, Eyebrow, Wrap, SectionHeader } from '../components/ui.jsx';
import { Aurora } from '../components/reactbits/Aurora.jsx';
import { SplitText } from '../components/reactbits/SplitText.jsx';
import { TeamGrid, CeoCard, Journey } from '../components/Team.jsx';
import { FinalCTA } from '../components/FinalCTA.jsx';

export function Team() {
  const [group, setGroup] = useState('All');
  const list = TEAM.filter((m) => group === 'All' || (SKILLS[m.role] || [])[0] === group);

  return (
    <main>
      <section className="relative bg-[#17152b] text-[#f3efe6] px-5 sm:px-8 py-20 sm:py-24 ix-grid-dark overflow-hidden">
        <Aurora intensity="subtle" />
        <div className="max-w-6xl mx-auto relative z-10">
          <Eyebrow dark className="mb-5">Our People</Eyebrow>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.035em] leading-[1.03]">
            <SplitText text="The team behind your project." />
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#c9c6da] max-w-xl">
            Select any card to flip it and explore what each lead looks after. Replace placeholder names and photos inside <code className="text-[#a8e10c] font-mono text-sm">src/data/team.js</code>.
          </p>
        </div>
      </section>

      <CeoCard />

      <Wrap className="ix-grid-light">
        <SectionHeader eyebrow="Directory" title="Meet the team" />
        <div className="flex flex-wrap gap-2.5 mb-9">
          {['All', 'Build', 'Design', 'Grow'].map((x) => (
            <button
              key={x}
              type="button"
              aria-pressed={group === x}
              onClick={() => setGroup(x)}
              className={`rounded-full border px-5 py-2 text-sm font-bold transition-all ${
                group === x
                  ? 'bg-[#a8e10c] text-[#17152b] border-[#5c8209] shadow-[0_3px_0_#5c8209]'
                  : 'bg-[var(--card)] border-[var(--border)] hover:border-[#a8e10c]'
              }`}
            >
              {x}
            </button>
          ))}
        </div>
        <TeamGrid list={list} />
        <div className="mt-12">
          <Btn dark icon onClick={() => go('contact')}>Talk to us</Btn>
        </div>
      </Wrap>

      <Journey />
      <FinalCTA />
    </main>
  );
}
