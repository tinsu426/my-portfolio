import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, Mail, Github, Linkedin, Instagram, Globe, ChevronDown } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x, y });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-[#0a0e17] px-6 pb-16 pt-28 sm:px-10 lg:px-20 lg:pb-12"
    >
      {/* Signature ambient radial teal spotlight top-left + behind centerpiece */}
      <div
        className="pointer-events-none absolute -left-32 -top-32 h-[560px] w-[560px] rounded-full bg-[#0d9488]/20 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#14b8a6]/14 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/3 h-[380px] w-[380px] rounded-full bg-[#a855f7]/10 blur-[130px]"
        aria-hidden="true"
      />

      {/* Subtle architectural grid */}
      <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
        {/* Left Column: Greeting + Monumental Name + Short Intro */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex flex-col items-start lg:col-span-4"
        >
          <span className="mb-3 text-lg font-light tracking-wide text-[#5eead4]/75 sm:text-xl">
            {PERSONAL_INFO.greeting}
          </span>
          <h1 className="text-5xl font-bold uppercase leading-[0.96] tracking-tight text-white sm:text-6xl xl:text-[4.4rem]">
            <span className="block">{PERSONAL_INFO.firstName}</span>
            <span className="block heading-gradient">{PERSONAL_INFO.lastName}</span>
          </h1>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-400 sm:text-[15px]">
            {PERSONAL_INFO.heroBio}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollToSection('work')}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#14b8a6] px-6 py-3 text-sm font-semibold text-[#041016] shadow-[0_0_28px_rgba(20,184,166,0.35)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#2dd4bf]"
            >
              <span>View My Work</span>
              <ArrowDownRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-[#2dd4bf]/60 hover:bg-[#14b8a6]/10 hover:text-[#5eead4]"
            >
              <Mail size={15} />
              <span>Contact Me</span>
            </button>
          </div>

          {/* Mobile / Tablet Social Links (visible below lg where side rail hides) */}
          <div className="mt-7 flex items-center gap-4 lg:hidden">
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
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-[#2dd4bf]/50 hover:text-[#2dd4bf]"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Center Column: Signature Stylized 3D Portrait Centerpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="relative order-3 flex items-center justify-center lg:order-2 lg:col-span-4"
        >
          <motion.div
            animate={{ x: pointer.x * 16, y: pointer.y * 12 }}
            transition={{ type: 'spring', stiffness: 120, damping: 18, mass: 0.6 }}
            className="relative flex w-full max-w-[360px] items-center justify-center sm:max-w-[410px]"
          >
            {/* Glowing aura ring behind portrait */}
            <div
              className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#0d9488]/30 via-transparent to-[#e879f9]/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-full border border-[#2dd4bf]/20 bg-[#0a0e17] p-2 shadow-[0_0_70px_rgba(20,184,166,0.16)]">
              <div className="relative aspect-square w-[280px] overflow-hidden rounded-full sm:w-[340px] lg:w-[330px] xl:w-[380px]">
                <img
                  src="/images/hero-avatar.jpg"
                  alt="Tinsae Abebaw stylized 3D portrait"
                  className="h-full w-full object-cover object-center"
                />
                {/* Soft bottom vignette so portrait blends into dark stage */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0a0e17] via-[#0a0e17]/40 to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Subtle floating availability badge */}
            <div className="glass-panel absolute -bottom-3 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-medium tracking-wide text-slate-200 shadow-lg">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#2dd4bf]" />
              <span>Bahir Dar University · SWE</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Animated Professional Titles (mirroring reference right-side stack) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
          className="order-2 flex flex-col items-start lg:order-3 lg:col-span-4 lg:items-end lg:text-right"
        >
          <span className="text-xs font-medium uppercase tracking-[0.28em] text-slate-400">
            I work as a
          </span>

          <div className="relative mt-2 flex h-[4.5rem] w-full items-center justify-start overflow-hidden sm:h-[5.5rem] lg:justify-end">
            <AnimatePresence mode="wait">
              <motion.h2
                key={PERSONAL_INFO.roles[roleIndex]}
                initial={{ y: 36, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -36, opacity: 0 }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                className="accent-gradient text-3xl font-bold uppercase leading-tight tracking-tight sm:text-4xl xl:text-[2.75rem]"
              >
                {PERSONAL_INFO.roles[roleIndex]}
              </motion.h2>
            </AnimatePresence>
          </div>

          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-300">
            {PERSONAL_INFO.degree}
          </p>
          <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-[#5eead4]/80">
            {PERSONAL_INFO.institution}
          </p>

          {/* Compact role indicator pills */}
          <div className="mt-6 flex flex-wrap gap-2 lg:justify-end">
            {PERSONAL_INFO.roles.map((role, idx) => (
              <button
                key={role}
                type="button"
                onClick={() => setRoleIndex(idx)}
                className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-medium transition-all ${
                  idx === roleIndex
                    ? 'border-[#2dd4bf]/60 bg-[#14b8a6]/15 text-[#5eead4]'
                    : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/25 hover:text-slate-200'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Cue */}
      <motion.button
        type="button"
        onClick={() => scrollToSection('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 cursor-pointer flex-col items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.28em] text-slate-500 transition-colors hover:text-[#2dd4bf] lg:flex"
        aria-label="Scroll to About section"
      >
        <span>Scroll</span>
        <ChevronDown size={15} className="animate-bounce" />
      </motion.button>
    </section>
  );
}
