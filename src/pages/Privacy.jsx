import { CONTACT } from '../data/content.js';
import { go } from '../utils/navigation.js';
import { Eyebrow, Wrap } from '../components/ui.jsx';
import { Aurora } from '../components/reactbits/Aurora.jsx';

const SECTIONS = [
  {
    title: '1. Information You Share',
    body: 'When you fill out the inquiry form on Intellixsoft, your message is prepared locally in your browser so you can send it directly via WhatsApp. We do not silently store form entries in a third-party database on this static website.',
  },
  {
    title: '2. How We Use Inquiry Details',
    body: 'Details you intentionally send us—such as your name, email address, phone number, company name, service interest, and project description—are used solely to reply to your inquiry, prepare a project scope or quote, and communicate about your engagement.',
  },
  {
    title: '3. Third-Party Services',
    body: 'This website links out to WhatsApp when you choose to send a message, and loads web fonts from Google Fonts. Your interactions on external platforms (such as WhatsApp, Meta, or YouTube) are governed by their respective privacy policies.',
  },
  {
    title: '4. Client Data & Confidentiality',
    body: 'For machine learning, web development, or automation projects where clients share datasets or account access, confidentiality terms, storage duration, and access removal are agreed clearly in writing inside your project scope.',
  },
  {
    title: '5. Updates & Contact',
    body: `This policy may be updated as our services and website tools evolve. For privacy questions, contact Intellixsoft at ${CONTACT.email} or visit our Contact page.`,
  },
];

export function Privacy() {
  return (
    <main>
      <section className="relative bg-[#17152b] text-[#f3efe6] px-5 sm:px-8 py-16 sm:py-20 ix-grid-dark overflow-hidden">
        <Aurora intensity="subtle" />
        <div className="max-w-4xl mx-auto relative z-10">
          <Eyebrow dark className="mb-4">Legal</Eyebrow>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Privacy Policy</h1>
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
