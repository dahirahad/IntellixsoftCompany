import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES, INDUSTRIES, PACKAGES } from '../data/content.js';
import { go } from '../utils/navigation.js';
import { Btn, Eyebrow, Wrap, SectionHeader, Cards, Tilt, Reveal } from '../components/ui.jsx';
import { Aurora } from '../components/reactbits/Aurora.jsx';
import { SplitText } from '../components/reactbits/SplitText.jsx';
import { SpotlightCard } from '../components/reactbits/SpotlightCard.jsx';
import { BrandIcon } from '../components/BrandIcon.jsx';
import { FinalCTA } from '../components/FinalCTA.jsx';

export function Solutions() {
  const [groupFilter, setGroupFilter] = useState('All');
  const [cur, setCur] = useState('PKR');
  const [pkgIdx, setPkgIdx] = useState(0);

  const seeGroup = (grp) => {
    setGroupFilter(grp);
    document.getElementById('services-list')?.scrollIntoView({ behavior: 'smooth' });
  };

  const chip = (label, active, onClick) => (
    <button
      key={label}
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-5 py-2 text-sm font-bold transition-all ${
        active
          ? 'bg-[#a8e10c] text-[#17152b] border-[#5c8209] shadow-[0_3px_0_#5c8209]'
          : 'bg-[var(--card)] border-[var(--border)] hover:border-[#a8e10c]'
      }`}
    >
      {label}
    </button>
  );

  const filtered = groupFilter === 'All' ? SERVICES : SERVICES.filter((s) => s.category === groupFilter);

  return (
    <main>
      <section className="relative bg-[#17152b] text-[#f3efe6] px-5 sm:px-8 py-20 sm:py-24 ix-grid-dark overflow-hidden">
        <Aurora intensity="subtle" />
        <div className="max-w-6xl mx-auto relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Eyebrow dark className="mb-5">Services &amp; Packages</Eyebrow>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.035em] leading-[1.03]">
              <SplitText text="Build. Automate." />{' '}
              <span className="text-[#a8e10c]"><SplitText text="Grow." delay={0.22} /></span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#c9c6da] max-w-md leading-relaxed">
              Explore all six Intellixsoft capabilities, industries we support, and indicative starting packages in PKR or USD.
            </p>
          </div>

          <div className="flex items-end gap-3.5 h-72" style={{ perspective: '900px' }}>
            {[
              ['Build', 'h-36'],
              ['Automate', 'h-52'],
              ['Grow', 'h-[17rem]'],
            ].map(([label, h]) => (
              <button
                key={label}
                type="button"
                onClick={() => seeGroup(label)}
                style={{ transform: 'rotateY(-20deg) rotateX(8deg)' }}
                className={`flex-1 min-w-0 rounded-2xl p-4 flex flex-col justify-between items-start font-extrabold text-base sm:text-lg shadow-[10px_10px_0_rgba(0,0,0,0.45)] transition hover:-translate-y-1 ${h} ${
                  label === 'Grow'
                    ? 'bg-[#a8e10c] text-[#17152b] border border-[#e4ff94]'
                    : 'bg-[#25213f] text-[#f3efe6] border border-white/15 hover:border-[#a8e10c]/60'
                }`}
              >
                <span>{label}</span>
                <span className="text-[11px] font-bold opacity-75">Explore →</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Wrap id="services-list" className="ix-grid-light">
        <SectionHeader
          eyebrow="Directory"
          title="Our six core services"
          description="Filter by pillar or jump directly into any service detail page."
        />
        <div className="flex flex-wrap gap-2.5 mb-9">
          {['All', 'Build', 'Automate', 'Grow'].map((x) => chip(x, groupFilter === x, () => setGroupFilter(x)))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.05}>
              <SpotlightCard className="h-full rounded-3xl bg-[var(--card)] border border-[var(--border)] hover:border-[#a8e10c] p-7 shadow-sm flex flex-col transition-colors">
                <div className="flex items-center justify-between mb-5">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#17152b] text-[#a8e10c]">
                    <BrandIcon name={s.icon} className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider opacity-60">{s.category}</span>
                </div>
                <h3 className="text-2xl font-extrabold tracking-tight">{s.name}</h3>
                <p className="mt-2.5 text-sm sm:text-base opacity-75 leading-relaxed">{s.summary}</p>
                <ul className="mt-5 space-y-1.5 flex-1">
                  {s.highlights.slice(0, 4).map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs sm:text-sm opacity-85">
                      <Check className="w-3.5 h-3.5 text-[#5c8209] dark:text-[#a8e10c] shrink-0" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => go(`service-${s.id}`)}
                  className="mt-6 pt-4 border-t border-[var(--border)] inline-flex items-center justify-between text-sm font-extrabold text-[#5c8209] dark:text-[#a8e10c]"
                >
                  View full details
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Wrap>

      <Wrap className="bg-[#17152b] text-[#f3efe6] ix-grid-dark">
        <SectionHeader eyebrow="Industries" title="Industries we support" dark />
        <Cards items={INDUSTRIES} dark />
      </Wrap>

      <Wrap>
        <SectionHeader
          eyebrow="Indicative Pricing"
          title="Starting packages"
          description="Switch currency and service category below to inspect starting estimates. Final pricing always follows your written scope."
        />

        <div className="flex flex-wrap gap-2.5 mb-4">
          {['PKR', 'USD'].map((c) => chip(c, cur === c, () => setCur(c)))}
        </div>
        <div className="flex flex-wrap gap-2.5 mb-9">
          {PACKAGES.map((p, i) => chip(p[0], pkgIdx === i, () => setPkgIdx(i)))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {['Basic', 'Standard', 'Premium'].map((tier, i) => (
            <Tilt
              key={tier}
              maxTilt={6}
              className={`rounded-3xl p-8 border transition-colors ${
                i === 1
                  ? 'bg-[#17152b] text-[#f3efe6] border-[#a8e10c] shadow-[-8px_8px_0_#a8e10c]'
                  : 'bg-[var(--card)] border-[var(--border)] shadow-lg shadow-black/5'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-extrabold">{tier}</h3>
                {i === 1 && (
                  <span className="rounded-full bg-[#a8e10c] text-[#17152b] px-3 py-0.5 text-xs font-extrabold">
                    Popular
                  </span>
                )}
              </div>
              <p className={`mt-5 text-xs font-bold uppercase tracking-wider ${i === 1 ? 'text-[#c9c6da]' : 'opacity-65'}`}>
                Starting from
              </p>
              <p className="pop mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight">
                {cur === 'PKR' ? 'PKR ' : '$'}
                {PACKAGES[pkgIdx][cur === 'PKR' ? 1 : 2][i]}
              </p>
              <p className={`mt-3 text-xs leading-relaxed ${i === 1 ? 'text-[#c9c6da]' : 'opacity-70'}`}>
                Tailored deliverables confirmed inside your written scope.
              </p>
              <div className="mt-7">
                <Btn icon dark={i !== 1} onClick={() => go('contact')} className="w-full">
                  Ask for a quote
                </Btn>
              </div>
            </Tilt>
          ))}
        </div>

        <p className="mt-6 text-xs sm:text-sm opacity-70">
          Final price depends on written scope. Domain, hosting, paid third-party tools, and advertising spend are separate unless agreed otherwise.
        </p>
      </Wrap>

      <FinalCTA />
    </main>
  );
}
