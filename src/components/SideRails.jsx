import { useState } from 'react';
import { Github, Linkedin, Instagram, Mail, FileText, Globe } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function SideRails() {
  const [resumeToast, setResumeToast] = useState(false);

  const socialItems = [
    { icon: Github, label: 'GitHub', href: PERSONAL_INFO.socials.github },
    { icon: Linkedin, label: 'LinkedIn', href: PERSONAL_INFO.socials.linkedin },
    { icon: Globe, label: 'Behance', href: PERSONAL_INFO.socials.behance },
    { icon: Instagram, label: 'Instagram', href: PERSONAL_INFO.socials.instagram },
    { icon: Mail, label: 'Email', href: `mailto:${PERSONAL_INFO.email}` },
  ];

  const handleResumeClick = (e) => {
    if (!PERSONAL_INFO.resumeUrl) {
      e.preventDefault();
      setResumeToast(true);
      setTimeout(() => setResumeToast(false), 3200);
    }
  };

  return (
    <>
      {/* Left Fixed Vertical Social Rail */}
      <aside
        aria-label="Social Media Links"
        className="fixed bottom-10 left-6 z-30 hidden flex-col items-center gap-5 lg:flex xl:left-10"
      >
        <div className="h-14 w-[1px] bg-gradient-to-b from-transparent to-[#2dd4bf]/40" aria-hidden="true" />
        {socialItems.map(({ icon: Icon, label, href }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
            aria-label={label}
            title={label}
            className="text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:text-[#2dd4bf]"
          >
            <Icon size={17} strokeWidth={1.8} />
          </a>
        ))}
        <div className="h-14 w-[1px] bg-gradient-to-t from-transparent to-[#2dd4bf]/40" aria-hidden="true" />
      </aside>

      {/* Right Fixed Vertical Resume Rail (matching reference signature UI) */}
      <aside className="fixed bottom-10 right-6 z-30 hidden flex-col items-center gap-4 lg:flex xl:right-10">
        <a
          href={PERSONAL_INFO.resumeUrl || '#contact'}
          target={PERSONAL_INFO.resumeUrl ? '_blank' : undefined}
          rel={PERSONAL_INFO.resumeUrl ? 'noreferrer' : undefined}
          onClick={handleResumeClick}
          className="group flex flex-col items-center gap-3 text-slate-400 transition-colors hover:text-[#2dd4bf]"
          title={PERSONAL_INFO.resumeUrl ? 'View Resume' : 'Resume link placeholder'}
        >
          <span className="writing-vertical text-[11px] font-semibold uppercase tracking-[0.26em]">
            Resume
          </span>
          <FileText size={16} strokeWidth={1.8} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
        </a>
        <div className="h-12 w-[1px] bg-gradient-to-t from-transparent to-[#2dd4bf]/40" aria-hidden="true" />
      </aside>

      {/* Subtle toast if resumeUrl is not yet set */}
      {resumeToast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 max-w-xs rounded-xl border border-[#2dd4bf]/30 bg-[#0d1320]/95 px-4 py-3 text-xs text-slate-200 shadow-2xl backdrop-blur-xl"
        >
          Resume PDF not linked yet. Add your link to{' '}
          <code className="text-[#5eead4]">resumeUrl</code> in{' '}
          <code className="text-[#5eead4]">portfolioData.js</code>.
        </div>
      )}
    </>
  );
}
