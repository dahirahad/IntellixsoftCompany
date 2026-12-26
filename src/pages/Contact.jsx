import { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { CONTACT, SERVICES, BUDGET_OPTIONS, isPlaceholder, getWhatsAppDigits, getWhatsAppUrl, store } from '../data/content.js';
import { Btn, Eyebrow, Wrap } from '../components/ui.jsx';
import { Aurora } from '../components/reactbits/Aurora.jsx';
import { SplitText } from '../components/reactbits/SplitText.jsx';

export function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: store.pick[0] || SERVICES[0].name,
    budget: BUDGET_OPTIONS[0],
    details: store.pick.length ? `I'm interested in: ${store.pick.join(', ')}.\n\nProject summary: ` : '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });

  const set = (k) => (e) => {
    setForm((prev) => ({ ...prev, [k]: e.target.value }));
    if (status.message) setStatus({ type: '', message: '' });
  };

  const phoneDigits = getWhatsAppDigits();
  const phoneReady = phoneDigits.length >= 7;
  const emailReady = !isPlaceholder(CONTACT.email);
  const quickWaUrl = getWhatsAppUrl('Assalam-o-Alaikum Intellixsoft! I would like to discuss a project.');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedDetails = form.details.trim();

    if (!trimmedName || !trimmedEmail || !trimmedDetails) {
      setStatus({ type: 'error', message: 'Please fill in your full name, email address, and project description.' });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    if (!phoneReady) {
      setStatus({
        type: 'warning',
        message: 'Our WhatsApp business number has not been configured yet in src/data/content.js (CONTACT.phone), so nothing was sent.',
      });
      return;
    }

    const lines = [
      `New Project Inquiry — Intellixsoft`,
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      form.phone.trim() ? `Phone: ${form.phone.trim()}` : null,
      form.company.trim() ? `Company: ${form.company.trim()}` : null,
      `Service: ${form.service}`,
      `Budget: ${form.budget}`,
      `Details:\n${trimmedDetails}`,
    ].filter(Boolean);

    const url = getWhatsAppUrl(lines.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');

    store.pick = [];
    setForm({
      name: '',
      email: '',
      phone: '',
      company: '',
      service: SERVICES[0].name,
      budget: BUDGET_OPTIONS[0],
      details: '',
    });

    setStatus({
      type: 'success',
      message: 'WhatsApp opened with your project brief ready. Press Send in WhatsApp to finish delivering your inquiry.',
    });
  };

  const fieldCls =
    'w-full mt-1.5 rounded-xl px-4 py-3 text-sm sm:text-base bg-white text-[#17152b] border border-[#17152b]/20 placeholder:text-[#4a4763]/60 focus:border-[#5c8209] focus:outline-none focus:ring-2 focus:ring-[#a8e10c]/50';

  return (
    <main>
      <section className="relative bg-[#17152b] text-[#f3efe6] px-5 sm:px-8 pt-16 pb-20 sm:pt-20 sm:pb-24 ix-grid-dark overflow-hidden">
        <Aurora intensity="hero" />
        <div className="max-w-6xl mx-auto relative z-10">
          <Eyebrow dark className="mb-5">Contact Us</Eyebrow>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.035em] leading-[1.03] max-w-3xl">
            <SplitText text="Let's discuss your next project." />
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#c9c6da] max-w-2xl leading-relaxed">
            Share your goals, timeline, and required service. Inquiries currently go directly to our team via WhatsApp so you get a fast, human reply.
          </p>
        </div>
      </section>

      <Wrap className="ix-grid-light">
        <div className="grid lg:grid-cols-[0.9fr_1.3fr] gap-10 items-start">
          {/* Contact Cards */}
          <div className="space-y-5">
            <div className="rounded-3xl bg-[#17152b] text-[#f3efe6] p-7 border border-white/10 shadow-[-8px_8px_0_#a8e10c]">
              <h2 className="text-2xl font-extrabold tracking-tight">Direct channels</h2>
              <p className="mt-2 text-sm text-[#c9c6da]">{CONTACT.availability}</p>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#a8e10c]/15 text-[#a8e10c]">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-bold text-[#f3efe6]">Location</p>
                    <p className="text-[#c9c6da] mt-0.5">{CONTACT.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#a8e10c]/15 text-[#a8e10c]">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-bold text-[#f3efe6]">Email</p>
                    {emailReady ? (
                      <a href={`mailto:${CONTACT.email}`} className="text-[#c9c6da] hover:text-[#a8e10c] break-all mt-0.5 block">
                        {CONTACT.email}
                      </a>
                    ) : (
                      <p className="text-[#c9c6da] mt-0.5">{CONTACT.email} <span className="text-xs opacity-65">(set in content.js)</span></p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#a8e10c]/15 text-[#a8e10c]">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-bold text-[#f3efe6]">WhatsApp / Phone</p>
                    {phoneReady ? (
                      <a href={`https://wa.me/${phoneDigits}`} target="_blank" rel="noreferrer" className="text-[#c9c6da] hover:text-[#a8e10c] mt-0.5 block">
                        {CONTACT.phone}
                      </a>
                    ) : (
                      <p className="text-[#c9c6da] mt-0.5">{CONTACT.phone} <span className="text-xs opacity-65">(set in content.js)</span></p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-3 border-t border-white/10">
                  <Clock className="w-4 h-4 text-[#a8e10c] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-xs text-[#c9c6da] leading-relaxed">{CONTACT.responseNote}</p>
                </div>

                {quickWaUrl && (
                  <a
                    href={quickWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#a8e10c] text-[#17152b] px-5 py-3 text-sm font-extrabold shadow-[0_4px_0_#5c8209] hover:bg-[#b8f01a] hover:-translate-y-0.5 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    Chat on WhatsApp Now
                  </a>
                )}
              </div>
            </div>

            {!phoneReady && (
              <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs sm:text-sm flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="opacity-90 leading-relaxed">
                  <strong>Setup reminder:</strong> Add your real WhatsApp number and email in <code className="font-mono text-xs">src/data/content.js</code> so form submissions open your live chat directly.
                </p>
              </div>
            )}
          </div>

          {/* WhatsApp Inquiry Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[2rem] bg-[#f3efe6] text-[#17152b] border border-[#17152b]/15 p-6 sm:p-9 shadow-[0_20px_50px_rgba(23,21,43,0.12)]"
          >
            <div className="mb-6">
              <h2 className="text-2xl font-extrabold tracking-tight">Project inquiry brief</h2>
              <p className="mt-1 text-sm text-[#4a4763]">
                Your brief is formatted neatly and opened in WhatsApp—no hidden backend or fake submission.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block text-sm font-bold">
                Full Name <span className="text-[#5c8209]">*</span>
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  className={fieldCls}
                  value={form.name}
                  onChange={set('name')}
                />
              </label>

              <label className="block text-sm font-bold">
                Email Address <span className="text-[#5c8209]">*</span>
                <input
                  type="email"
                  required
                  placeholder="you@company.com"
                  className={fieldCls}
                  value={form.email}
                  onChange={set('email')}
                />
              </label>

              <label className="block text-sm font-bold">
                Phone Number
                <input
                  type="tel"
                  placeholder="+92 3XX XXXXXXX"
                  className={fieldCls}
                  value={form.phone}
                  onChange={set('phone')}
                />
              </label>

              <label className="block text-sm font-bold">
                Company Name
                <input
                  type="text"
                  placeholder="Optional"
                  className={fieldCls}
                  value={form.company}
                  onChange={set('company')}
                />
              </label>

              <label className="block text-sm font-bold">
                Required Service
                <select className={fieldCls} value={form.service} onChange={set('service')}>
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.name}>{s.name}</option>
                  ))}
                  <option value="Multiple services">Multiple services</option>
                </select>
              </label>

              <label className="block text-sm font-bold">
                Project Budget
                <select className={fieldCls} value={form.budget} onChange={set('budget')}>
                  {BUDGET_OPTIONS.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block text-sm font-bold mt-4">
              Project Description <span className="text-[#5c8209]">*</span>
              <textarea
                required
                rows="5"
                placeholder="Tell us about your business, goals, desired timeline, and any reference links..."
                className={fieldCls}
                value={form.details}
                onChange={set('details')}
              />
            </label>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Btn type="submit" className="gap-2.5">
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Send via WhatsApp
                </span>
              </Btn>
              {emailReady && (
                <a
                  href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`Project Inquiry: ${form.service}`)}`}
                  className="text-sm font-bold underline underline-offset-4 hover:text-[#5c8209]"
                >
                  Or email us directly
                </a>
              )}
            </div>

            {status.message && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-5 rounded-xl p-4 text-sm font-semibold flex items-start gap-2.5 border ${
                  status.type === 'success'
                    ? 'bg-[#dfe9c4] border-[#5c8209]/40 text-[#17152b]'
                    : status.type === 'warning'
                      ? 'bg-amber-100 border-amber-500/40 text-amber-950'
                      : 'bg-red-50 border-red-400/50 text-red-900'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-[#5c8209] shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span>{status.message}</span>
              </div>
            )}
          </form>
        </div>
      </Wrap>
    </main>
  );
}
