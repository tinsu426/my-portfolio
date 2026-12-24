import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const sections = ['home', ...NAV_LINKS.map((l) => l.id)];
      let current = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) current = id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/[0.06] bg-[#0a0e17]/80 py-4 backdrop-blur-xl'
            : 'bg-transparent py-6 lg:py-8'
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          {/* Left: Bold Monogram */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group relative flex items-center gap-2.5 text-base font-bold tracking-[0.2em] text-white transition-colors hover:text-[#2dd4bf]"
            aria-label="Tinsae Abebaw Home"
          >
            <span>{PERSONAL_INFO.initials}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#2dd4bf] transition-transform duration-300 group-hover:scale-150" />
          </a>

          {/* Center: Email link (desktop, echoing reference header) */}
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="hidden text-xs font-medium tracking-[0.06em] text-slate-400 transition-colors hover:text-[#5eead4] xl:inline-flex"
          >
            {PERSONAL_INFO.email}
          </a>

          {/* Right: Signature vertical rolling nav links */}
          <nav className="hidden items-center gap-7 md:flex lg:gap-9" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`hover-link text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    isActive ? 'text-[#2dd4bf]' : 'text-[#eae5ec]'
                  }`}
                >
                  <span className="hover-link-inner">
                    <span>{link.label}</span>
                    <span className="hover-link-clone" aria-hidden="true">
                      {link.label}
                    </span>
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white transition-colors hover:border-[#2dd4bf]/50 hover:text-[#2dd4bf] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-20 z-40 rounded-2xl border border-[#2dd4bf]/20 bg-[#0d1320]/95 p-6 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold uppercase tracking-[0.14em] transition-colors ${
                      isActive
                        ? 'bg-[#14b8a6]/15 text-[#5eead4]'
                        : 'text-slate-200 hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#2dd4bf]" />}
                  </a>
                );
              })}
            </nav>
            <div className="mt-5 border-t border-white/10 pt-4 text-xs text-slate-400">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="transition-colors hover:text-[#5eead4]"
              >
                {PERSONAL_INFO.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
