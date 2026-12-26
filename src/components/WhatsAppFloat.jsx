import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/content.js';

/**
 * Floating WhatsApp chat button tuned strictly to Intellixsoft's palette.
 */
export function WhatsAppFloat() {
  const href = getWhatsAppUrl('Assalam-o-Alaikum Intellixsoft! I would like to discuss a project.');
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Intellixsoft on WhatsApp (+92 302 7815371)"
      className="group fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#a8e10c] text-[#17152b] px-4 py-3 sm:px-5 sm:py-3.5 font-extrabold text-sm border border-[#d6ff5c] shadow-[0_5px_0_#5c8209,0_16px_32px_rgba(13,12,27,0.4)] transition-all hover:-translate-y-1 hover:bg-[#b8f01a] hover:shadow-[0_7px_0_#5c8209,0_20px_38px_rgba(13,12,27,0.45)] active:translate-y-0.5 active:shadow-[0_2px_0_#5c8209] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a8e10c]"
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#17152b]/25 motion-reduce:hidden" aria-hidden="true" />
        <MessageCircle className="relative w-5 h-5 stroke-[2.3]" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline tracking-tight">WhatsApp Us</span>
    </a>
  );
}
