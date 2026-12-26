import { Mail, Phone, MapPin, ArrowUpRight, MessageCircle } from 'lucide-react';
import { CONTACT, SERVICES, isPlaceholder, getWhatsAppUrl } from '../data/content.js';
import { go } from '../utils/navigation.js';
import { BrandLogo } from './BrandIcon.jsx';

const QUICK_LINKS = [
  ['Home', 'home'],
  ['About Us', 'about'],
  ['Our Work', 'work'],
  ['Packages', 'services'],
  ['Team', 'team'],
  ['Contact', 'contact'],
];

export function Footer() {
  const emailValid = !isPlaceholder(CONTACT.email);
  const phoneDigits = String(CONTACT.phone).replace(/\D/g, '');
  const phoneValid = !isPlaceholder(CONTACT.phone) && phoneDigits.length >= 7;
  const waUrl = getWhatsAppUrl('Assalam-o-Alaikum Intellixsoft! I would like to discuss a project.');
  const activeSocials = Object.entries(CONTACT.socials || {}).filter(([, url]) => Boolean(url));

  const linkBtn = (label, route) => (
    <li key={route}>
      <button
        type="button"
        onClick={() => go(route)}
        className="py-1 text-left text-sm text-[#c9c6da] transition-colors hover:text-[#a8e10c]"
      >
        {label}
      </button>
    </li>
  );

  return (
    <footer className="bg-[#17152b] text-[#f3efe6] px-5 sm:px-8 pt-12 pb-8 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        {/* Top Footer Grid */}
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_0.85fr_1.25fr]">
          <div>
            <button type="button" onClick={() => go('home')} className="group focus-visible:outline-none">
              <BrandLogo dark />
            </button>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#c9c6da]">
              A software development and digital solutions company in Bahawalpur, Pakistan—building websites, machine learning systems, brand design, marketing, and automation pipelines.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-[#c9c6da]">
              <span className="h-2 w-2 rounded-full bg-[#a8e10c]" aria-hidden="true" />
              Local &amp; International Clients
            </p>

            {activeSocials.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {activeSocials.map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold capitalize text-[#c9c6da] hover:border-[#a8e10c] hover:text-[#a8e10c]"
                  >
                    {platform}
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#f3efe6] mb-4">Services</h2>
            <ul className="space-y-1">
              {SERVICES.map((s) => linkBtn(s.name, `service-${s.id}`))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#f3efe6] mb-4">Company</h2>
            <ul className="space-y-1">
              {QUICK_LINKS.map(([label, r]) => linkBtn(label, r))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#f3efe6] mb-4">Contact</h2>
            <div className="space-y-3 text-sm text-[#c9c6da]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#a8e10c] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{CONTACT.address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#a8e10c] shrink-0 mt-0.5" aria-hidden="true" />
                {emailValid ? (
                  <a href={`mailto:${CONTACT.email}`} className="hover:text-[#a8e10c] break-all">{CONTACT.email}</a>
                ) : (
                  <span>{CONTACT.email}</span>
                )}
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#a8e10c] shrink-0 mt-0.5" aria-hidden="true" />
                {phoneValid ? (
                  <a href={`tel:${CONTACT.phone.replace(/[^+\d]/g, '')}`} className="hover:text-[#a8e10c]">{CONTACT.phone}</a>
                ) : (
                  <span>{CONTACT.phone}</span>
                )}
              </div>
              {waUrl ? (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#a8e10c]/15 border border-[#a8e10c]/40 px-4 py-2 text-xs font-bold text-[#a8e10c] hover:bg-[#a8e10c] hover:text-[#17152b] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  Message on WhatsApp
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => go('contact')}
                  className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#a8e10c]/15 border border-[#a8e10c]/40 px-4 py-2 text-xs font-bold text-[#a8e10c] hover:bg-[#a8e10c] hover:text-[#17152b] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  Message on WhatsApp
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Iconic 3D Wordmark */}
        <p className="ft3-word" aria-hidden="true">Intellixsoft</p>

        {/* Bottom Legal Bar */}
        <div className="border-t border-white/15 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs sm:text-sm text-[#c9c6da]">
          <p>© {new Date().getFullYear()} Intellixsoft. All rights reserved. Bahawalpur, Pakistan.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => go('privacy')} className="hover:text-[#a8e10c] transition-colors">
              Privacy Policy
            </button>
            <button type="button" onClick={() => go('terms')} className="hover:text-[#a8e10c] transition-colors">
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
