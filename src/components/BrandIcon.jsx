import {
  Code2,
  BrainCircuit,
  TrendingUp,
  Palette,
  PlaySquare,
  BotMessageSquare,
  GraduationCap,
  Stethoscope,
  ShoppingBag,
  Building2,
  UtensilsCrossed,
  Video,
  Target,
  Cpu,
  Sparkles,
  ShieldCheck,
  MessageSquareText,
  Layers,
  Compass,
  PenTool,
  Rocket,
} from 'lucide-react';

const ICON_MAP = {
  Code2,
  BrainCircuit,
  TrendingUp,
  Palette,
  PlaySquare,
  BotMessageSquare,
  GraduationCap,
  Stethoscope,
  ShoppingBag,
  Building2,
  UtensilsCrossed,
  Video,
  Target,
  Cpu,
  Sparkles,
  ShieldCheck,
  MessageSquareText,
  Layers,
  Compass,
  PenTool,
  Rocket,
};

export function BrandIcon({ name, className = 'w-6 h-6', strokeWidth = 1.9 }) {
  const Icon = ICON_MAP[name] || Sparkles;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}

/**
 * Preserved Intellixsoft IS logo emblem matching the existing dark rounded-xl + lime offset shadow motif.
 */
export function BrandLogo({ dark = false, size = 'md' }) {
  const box = size === 'sm' ? 'w-8 h-8 text-xs rounded-lg' : 'w-10 h-10 text-sm rounded-xl';
  const text = size === 'sm' ? 'text-lg' : 'text-xl';
  return (
    <span className="inline-flex items-center gap-3 font-extrabold tracking-tight select-none">
      <span
        aria-hidden="true"
        className={`grid place-items-center shrink-0 font-extrabold transition-transform duration-300 group-hover:-translate-y-0.5 ${box} ${
          dark
            ? 'bg-[#a8e10c] text-[#17152b] shadow-[-3px_3px_0_rgba(243,239,230,0.85)]'
            : 'bg-[#17152b] text-[#a8e10c] shadow-[-4px_4px_0_#a8e10c]'
        }`}
      >
        IS
      </span>
      <span className={`${text} ${dark ? 'text-[#f3efe6]' : 'text-[var(--tx)]'}`}>
        Intellix<span className={dark ? 'text-[#a8e10c]' : 'text-[#5c8209] dark:text-[#a8e10c]'}>soft</span>
      </span>
    </span>
  );
}
