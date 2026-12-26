import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/content.js';
import { go, jump } from '../utils/navigation.js';
import { BrandIcon, BrandLogo } from './BrandIcon.jsx';
import { Magnet } from './reactbits/Magnet.jsx';

export function Header({ route }) {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setDrop(false);
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const run = (fn) => () => {
    setOpen(false);
    setDrop(false);
    fn();
  };

  const isServiceRoute = route.startsWith('service-') || route === 'services' || route === 'solutions';
  const navItems = [
    { key: 'home', label: 'Home', active: !route || route === 'home', action: () => go('home') },
    { key: 'about', label: 'About', active: route === 'about' || route === 'team', action: () => go('about') },
    { key: 'services', label: 'Services', active: isServiceRoute, isDropdown: true },
    { key: 'work', label: 'Our Work', active: route === 'work', action: () => go('work') },
    { key: 'tech', label: 'Technologies', active: false, action: () => jump('technologies') },
    { key: 'contact', label: 'Contact', active: route === 'contact', action: () => go('contact') },
  ];

  // Dark translucent bar over dark hero at top; crisp frosted bar when scrolled.
  const isHeroTop = !scrolled && (!route || route === 'home');

  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false);
          setDrop(false);
        }
      }}
      className={`sticky top-[env(safe-area-inset-top,0px)] z-40 transition-all duration-300 ${
        isHeroTop
          ? 'bg-[#17152b]/90 text-[#f3efe6] border-b border-white/10 backdrop-blur-md'
          : scrolled
            ? 'bg-[#17152b]/95 text-[#f3efe6] border-b border-white/15 backdrop-blur-xl shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
            : 'bg-[#17152b] text-[#f3efe6] border-b border-white/10'
      }`}
    >
      <nav aria-label="Primary" className="max-w-6xl mx-auto flex items-center justify-between gap-4 px-5 sm:px-8 py-3.5">
        <button type="button" onClick={run(() => go('home'))} className="group focus-visible:outline-none">
          <BrandLogo dark />
        </button>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            if (item.isDropdown) {
              return (
                <div key={item.key} ref={dropRef} className="relative">
                  <button
                    type="button"
                    aria-expanded={drop}
                    aria-haspopup="menu"
                    onClick={() => setDrop((v) => !v)}
                    className={`relative flex items-center gap-1 px-3.5 py-2 text-sm font-semibold rounded-full transition-colors ${
                      item.active || drop ? 'text-[#a8e10c]' : 'text-[#f3efe6]/85 hover:text-[#f3efe6]'
                    }`}
                  >
                    {item.label}
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${drop ? 'rotate-180' : ''}`} aria-hidden="true" />
                    {item.active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute bottom-0 left-3.5 right-3.5 h-[2px] rounded-full bg-[#a8e10c]"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                  </button>

                  <AnimatePresence>
                    {drop && (
                      <motion.div
                        role="menu"
                        initial={{ opacity: 0, y: 12, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[34rem] rounded-2xl bg-[#232039] border border-white/15 p-3 shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
                      >
                        <div className="grid grid-cols-2 gap-1.5">
                          {SERVICES.map((s) => {
                            const active = route === `service-${s.id}`;
                            return (
                              <button
                                key={s.id}
                                role="menuitem"
                                type="button"
                                onClick={run(() => go(`service-${s.id}`))}
                                className={`group flex items-start gap-3 rounded-xl p-3 text-left transition-colors ${
                                  active ? 'bg-[#a8e10c]/15 border border-[#a8e10c]/40' : 'hover:bg-white/5 border border-transparent'
                                }`}
                              >
                                <span className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg transition-colors ${active ? 'bg-[#a8e10c] text-[#17152b]' : 'bg-[#2e2a58] text-[#a8e10c] group-hover:bg-[#a8e10c] group-hover:text-[#17152b]'}`}>
                                  <BrandIcon name={s.icon} className="w-4 h-4" />
                                </span>
                                <span>
                                  <span className="block text-sm font-bold text-[#f3efe6]">{s.name}</span>
                                  <span className="block text-xs text-[#c9c6da] leading-snug mt-0.5">{s.category} · Details</span>
                                </span>
                              </button>
                            );
                          })}
                        </div>
                        <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between px-2">
                          <button
                            type="button"
                            onClick={run(() => go('services'))}
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#a8e10c] hover:underline"
                          >
                            View all services &amp; packages
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={run(() => go('team'))}
                            className="text-xs font-semibold text-[#c9c6da] hover:text-[#f3efe6]"
                          >
                            Meet the team
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <button
                key={item.key}
                type="button"
                aria-current={item.active ? 'page' : undefined}
                onClick={run(item.action)}
                className={`relative px-3.5 py-2 text-sm font-semibold rounded-full transition-colors ${
                  item.active ? 'text-[#a8e10c]' : 'text-[#f3efe6]/85 hover:text-[#f3efe6]'
                }`}
              >
                {item.label}
                {item.active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute bottom-0 left-3.5 right-3.5 h-[2px] rounded-full bg-[#a8e10c]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <Magnet className="hidden sm:inline-block" strength={0.22}>
            <button
              type="button"
              onClick={run(() => go('contact'))}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#a8e10c] text-[#17152b] px-5 py-2.5 text-sm font-extrabold shadow-[0_3px_0_#5c8209] transition-all hover:-translate-y-0.5 hover:bg-[#b8f01a] hover:shadow-[0_5px_0_#5c8209] active:translate-y-0.5 active:shadow-none"
            >
              Let&apos;s Talk
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </Magnet>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden grid h-10 w-10 place-items-center rounded-xl border border-white/20 bg-white/5 text-[#f3efe6]"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#17152b]"
          >
            <div className="px-5 py-4 max-h-[calc(100dvh-76px)] overflow-y-auto flex flex-col gap-0.5 pb-8">
              {navItems.filter((n) => !n.isDropdown).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={run(item.action)}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-base font-bold transition-colors ${
                    item.active ? 'bg-[#a8e10c]/15 text-[#a8e10c]' : 'text-[#f3efe6] hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <div className="mt-2 pt-2.5 border-t border-white/10">
                <p className="px-4 pb-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#c9c6da]/70">Services</p>
                <button
                  type="button"
                  onClick={run(() => go('services'))}
                  className="w-full text-left rounded-xl px-4 py-2 text-sm font-bold text-[#a8e10c] hover:bg-white/5"
                >
                  All Services &amp; Packages →
                </button>
                <div className="grid sm:grid-cols-2 gap-0.5 mt-0.5">
                  {SERVICES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={run(() => go(`service-${s.id}`))}
                      className={`flex items-center gap-3 rounded-xl px-4 py-2 text-left text-sm font-semibold ${
                        route === `service-${s.id}` ? 'bg-[#a8e10c]/15 text-[#a8e10c]' : 'text-[#f3efe6]/90 hover:bg-white/5'
                      }`}
                    >
                      <BrandIcon name={s.icon} className="w-4 h-4 text-[#a8e10c]" />
                      {s.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={run(() => go('contact'))}
                  className="w-full rounded-full bg-[#a8e10c] text-[#17152b] px-5 py-3 text-base font-extrabold shadow-[0_4px_0_#5c8209]"
                >
                  Let&apos;s Talk
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
