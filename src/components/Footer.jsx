import { ArrowUp, Github, Linkedin, Globe, Instagram, Mail } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative border-t border-white/[0.06] bg-[#070a12] px-6 py-12 sm:px-10 lg:px-20">
      <div className="mx-auto max-w-[1300px]">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Left Identity */}
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('home');
              }}
              className="inline-flex items-center gap-2 text-base font-bold tracking-[0.2em] text-white transition-colors hover:text-[#5eead4]"
            >
              <span>{PERSONAL_INFO.initials}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#2dd4bf]" />
              <span className="ml-1 text-sm font-medium tracking-normal text-slate-300">
                {PERSONAL_INFO.fullName}
              </span>
            </a>
            <p className="mt-2 text-xs text-slate-400">
              {PERSONAL_INFO.degree} · {PERSONAL_INFO.institution}
            </p>
          </div>

          {/* Center Nav */}
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2" aria-label="Footer Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.id);
                }}
                className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400 transition-colors hover:text-[#5eead4]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Back to Top */}
          <button
            type="button"
            onClick={() => scrollTo('home')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-slate-300 transition-colors hover:border-[#2dd4bf]/50 hover:text-[#5eead4]"
          >
            <span>Top</span>
            <ArrowUp size={13} />
          </button>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            Designed &amp; Developed by{' '}
            <span className="font-medium text-slate-300">{PERSONAL_INFO.fullName}</span> · © {year}
          </p>

          <div className="flex items-center gap-4">
            {[
              { icon: Github, href: PERSONAL_INFO.socials.github, label: 'GitHub' },
              { icon: Linkedin, href: PERSONAL_INFO.socials.linkedin, label: 'LinkedIn' },
              { icon: Globe, href: PERSONAL_INFO.socials.behance, label: 'Behance' },
              { icon: Instagram, href: PERSONAL_INFO.socials.instagram, label: 'Instagram' },
              { icon: Mail, href: `mailto:${PERSONAL_INFO.email}`, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
                aria-label={label}
                className="text-slate-500 transition-colors hover:text-[#5eead4]"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
