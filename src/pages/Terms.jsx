import { CONTACT } from '../data/content.js';
import { go } from '../utils/navigation.js';
import { Eyebrow, Wrap } from '../components/ui.jsx';
import { Aurora } from '../components/reactbits/Aurora.jsx';

const SECTIONS = [
  {
    title: '1. Project Scope & Quotes',
    body: 'Starting prices listed on our website are indicative ranges only. Exact deliverables, timelines, revision rounds, and fees are confirmed in writing before work begins.',
  },
  {
    title: '2. Third-Party Costs',
    body: 'Unless explicitly stated in your written agreement, external costs such as domain registration, hosting, paid software licenses, stock assets, and Meta/Google advertising budgets are paid separately by the client.',
  },
  {
    title: '3. Ownership & Handover',
    body: 'Final deliverables, source files, and account access are handed over according to the terms agreed in your written project scope upon completion of agreed payments.',
  },
  {
    title: '4. Results & Platform Policies',
    body: 'Digital marketing, SEO, machine learning, YouTube automation, and Facebook automation involve external algorithms, market demand, and dataset quality. Intellixsoft does not guarantee specific revenue, search rankings, ad ROI, model perfection, or platform monetization approvals.',
  },
  {
    title: '5. Revisions & Support',
    body: 'Changes outside the agreed scope are quoted transparently as additions. Optional post-launch maintenance and support periods are defined inside your proposal.',
  },
  {
    title: '6. Contact',
    body: `Questions about these terms can be directed to Intellixsoft (${CONTACT.address}) via ${CONTACT.email} or WhatsApp.`,
  },
];

export function Terms() {
  return (
    <main>
      <section className="relative bg-[#17152b] text-[#f3efe6] px-5 sm:px-8 py-16 sm:py-20 ix-grid-dark overflow-hidden">
        <Aurora intensity="subtle" />
        <div className="max-w-4xl mx-auto relative z-10">
          <Eyebrow dark className="mb-4">Legal</Eyebrow>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Terms &amp; Conditions</h1>
          <p className="mt-3 text-sm text-[#c9c6da]">Last updated: {new Date().getFullYear()} · Intellixsoft, Bahawalpur, Pakistan</p>
        </div>
      </section>

      <Wrap innerClassName="max-w-4xl">
        <div className="space-y-8">
          {SECTIONS.map((s) => (
            <section key={s.title} className="rounded-2xl bg-[var(--card)] border border-[var(--border)] p-6 sm:p-8">
              <h2 className="text-xl font-extrabold tracking-tight">{s.title}</h2>
              <p className="mt-3 text-sm sm:text-base opacity-80 leading-relaxed">{s.body}</p>
            </section>
          ))}
        </div>
        <button type="button" onClick={() => go('contact')} className="mt-8 text-sm font-bold text-[#5c8209] dark:text-[#a8e10c] hover:underline">
          ← Contact Intellixsoft
        </button>
      </Wrap>
    </main>
  );
}
