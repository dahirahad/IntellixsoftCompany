import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { PORTFOLIO_ITEMS, store } from '../data/content.js';
import { go } from '../utils/navigation.js';
import { Btn, Eyebrow, Wrap, SectionHeader, Faq, Reveal } from '../components/ui.jsx';
import { Aurora } from '../components/reactbits/Aurora.jsx';
import { SplitText } from '../components/reactbits/SplitText.jsx';
import { SpotlightCard } from '../components/reactbits/SpotlightCard.jsx';
import { BrandIcon } from '../components/BrandIcon.jsx';
import { ProcessTimeline } from '../components/ProcessTimeline.jsx';
import { PortfolioPreview } from '../components/PortfolioPreview.jsx';
import { PortfolioModal } from '../components/PortfolioModal.jsx';
import { FinalCTA } from '../components/FinalCTA.jsx';

export function Service({ s }) {
  const [modalItem, setModalItem] = useState(null);
  const related = PORTFOLIO_ITEMS.filter((p) => p.serviceId === s.id);

  const askAboutService = () => {
    store.pick = [s.name];
    go('contact');
  };

  return (
    <main>
      {/* Hero */}
      <section className="relative bg-[#17152b] text-[#f3efe6] px-5 sm:px-8 py-20 sm:py-24 ix-grid-dark overflow-hidden">
        <Aurora intensity="hero" />
        <div className="max-w-6xl mx-auto relative z-10">
          <button
            type="button"
            onClick={() => go('services')}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#c9c6da] hover:text-[#a8e10c] mb-8 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            All Services
          </button>

          <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-10 items-center">
            <div>
              <Eyebrow dark className="mb-5">{s.category} · Service Details</Eyebrow>
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.035em] leading-[1.03]">
                <SplitText text={s.name} />
              </h1>
              <p className="mt-5 text-lg sm:text-xl text-[#c9c6da] max-w-2xl leading-relaxed">
                {s.tagline}
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Btn icon onClick={askAboutService}>Request {s.shortName} Quote</Btn>
                <Btn variant="ghost-dark" onClick={() => go('services')}>View Starting Packages</Btn>
              </div>
            </div>

            <div className="rounded-3xl bg-[#232039]/90 border border-white/15 p-7 shadow-[-10px_10px_0_#a8e10c]">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#a8e10c] text-[#17152b] mb-5">
                <BrandIcon name={s.icon} className="w-7 h-7" />
              </div>
              <h2 className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#a8e10c] mb-3">Core Scope</h2>
              <ul className="space-y-2">
                {s.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm text-[#f3efe6]">
                    <CheckCircle2 className="w-4 h-4 text-[#a8e10c] shrink-0" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Problems & Solutions */}
      <Wrap className="ix-grid-light">
        <SectionHeader
          eyebrow="Problems We Solve"
          title="Built to remove real bottlenecks."
        />
        <div className="grid md:grid-cols-2 gap-6">
          <Reveal>
            <div className="h-full rounded-3xl bg-[var(--card)] border border-[var(--border)] p-7 sm:p-8 shadow-sm">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#17152b]/5 dark:bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider mb-5">
                <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                Common Challenges
              </div>
              <ul className="space-y-4">
                {s.problems.map((p) => (
                  <li key={p} className="border-l-2 border-current/25 pl-4 text-sm sm:text-base opacity-85 leading-relaxed">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-3xl bg-[#17152b] text-[#f3efe6] border border-white/10 p-7 sm:p-8 shadow-[-8px_8px_0_#a8e10c]">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#a8e10c]/15 border border-[#a8e10c]/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#a8e10c] mb-5">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                How Intellixsoft Solves It
              </div>
              <ul className="space-y-4">
                {s.solutions.map((sol) => (
                  <li key={sol} className="flex items-start gap-3 text-sm sm:text-base text-[#f3efe6] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#a8e10c] shrink-0 mt-1" aria-hidden="true" />
                    <span>{sol}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Wrap>

      {/* Deliverables & Benefits */}
      <Wrap className="border-t border-[var(--border)]">
        <SectionHeader eyebrow="Deliverables" title="What you get" />
        <div className="grid sm:grid-cols-3 gap-6">
          {s.deliverables.map((d, i) => (
            <Reveal key={d.title} delay={i * 0.06}>
              <SpotlightCard className="h-full rounded-3xl bg-[var(--card)] border border-[var(--border)] border-t-4 border-t-[#a8e10c] p-7 shadow-sm">
                <span className="text-xs font-extrabold text-[#5c8209] dark:text-[#a8e10c]">0{i + 1}</span>
                <h3 className="mt-2 text-xl font-extrabold tracking-tight">{d.title}</h3>
                <p className="mt-2.5 text-sm sm:text-base opacity-75 leading-relaxed">{d.desc}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[var(--card)] border border-[var(--border)] p-6">
            <h3 className="text-lg font-extrabold mb-3">Key benefits</h3>
            <ul className="space-y-2.5">
              {s.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm opacity-85">
                  <CheckCircle2 className="w-4 h-4 text-[#5c8209] dark:text-[#a8e10c] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[var(--card)] border border-[var(--border)] p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-extrabold mb-3">Tools we use</h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {s.tools.map((t) => (
                  <span key={t} className="rounded-full bg-[#17152b] text-[#f3efe6] px-3 py-1 text-xs font-bold">
                    {t}
                  </span>
                ))}
              </div>
              <h3 className="text-lg font-extrabold mb-2">What to share to get started</h3>
              <p className="text-sm opacity-75 leading-relaxed">{s.needs}</p>
            </div>
            <div className="mt-6">
              <Btn icon onClick={askAboutService}>Ask about {s.name}</Btn>
            </div>
          </div>
        </div>
      </Wrap>

      {/* Related Concept Showcase */}
      {related.length > 0 && (
        <Wrap className="bg-[var(--bg)] border-t border-[var(--border)]">
          <SectionHeader
            eyebrow="Concept Showcase"
            title="How this looks in practice"
            description="Sample blueprint illustrating our delivery structure for this service."
          />
          <div className="grid md:grid-cols-2 gap-6">
            {related.map((item) => (
              <div key={item.id} className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-5 shadow-sm">
                <PortfolioPreview type={item.previewType} />
                <span className="mt-4 inline-block rounded-full bg-[#17152b] text-[#a8e10c] px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                  Concept Showcase · Replace with client project
                </span>
                <h3 className="mt-3 text-2xl font-extrabold">{item.title}</h3>
                <p className="mt-2 text-sm opacity-75 leading-relaxed">{item.shortDesc}</p>
                <button
                  type="button"
                  onClick={() => setModalItem(item)}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-[#5c8209] dark:text-[#a8e10c] hover:underline"
                >
                  Inspect concept details
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </Wrap>
      )}

      <ProcessTimeline />

      <Faq
        title={`${s.name} — Common Questions`}
        eyebrow="FAQ"
        items={[
          ...s.faqs,
          ['What happens after delivery?', 'We agree on a support period covering fixes, updates, and optional ongoing improvements.'],
        ]}
      />

      <FinalCTA />
      <PortfolioModal item={modalItem} onClose={() => setModalItem(null)} />
    </main>
  );
}
