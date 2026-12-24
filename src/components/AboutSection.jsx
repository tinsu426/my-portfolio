import { motion } from 'framer-motion';
import { GraduationCap, Quote, Compass, Code2 } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, PERSONAL_INFO } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden border-t border-white/[0.05] px-6 py-24 sm:px-10 lg:px-20 lg:py-32"
    >
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-[#0d9488]/12 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1300px]">
        {/* Architectural two-column layout inspired by reference .about-section */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Label + Highlights + Quote */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <span className="inline-block text-sm font-normal uppercase tracking-[0.45em] text-[#2dd4bf]">
              About Me
            </span>
            <h2 className="heading-gradient mt-4 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
              Driven by creativity, powered by code.
            </h2>

            {/* Stat Highlights Grid */}
            <div className="mt-10 grid grid-cols-2 gap-4">
              {ABOUT_HIGHLIGHTS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: idx * 0.07 }}
                  className="glass-panel glass-panel-hover rounded-2xl p-5"
                >
                  <span className="accent-gradient block text-3xl font-bold tracking-tight">
                    {item.value}
                  </span>
                  <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-200">
                    {item.label}
                  </span>
                  <span className="mt-1.5 block text-[11px] leading-snug text-slate-400">
                    {item.detail}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Philosophy Quote */}
            <div className="glass-panel mt-6 rounded-2xl border-l-2 border-l-[#2dd4bf] p-5">
              <Quote size={18} className="mb-2 text-[#2dd4bf]" />
              <p className="text-sm italic leading-relaxed text-slate-300">
                “{PERSONAL_INFO.aboutQuote}”
              </p>
            </div>
          </motion.div>

          {/* Right column: Editorial statement + Journey cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="flex flex-col gap-7 lg:col-span-7 lg:pt-8"
          >
            <p className="text-2xl font-medium leading-[1.42] tracking-tight text-[#eae5ec] sm:text-[1.75rem] lg:text-[2rem]">
              {PERSONAL_INFO.aboutStatement}
            </p>

            <p className="text-[15px] leading-relaxed text-slate-400 sm:text-base">
              {PERSONAL_INFO.aboutStory}
            </p>

            <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="glass-panel glass-panel-hover rounded-2xl p-6">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#2dd4bf]/25 bg-[#14b8a6]/10 text-[#2dd4bf]">
                  <GraduationCap size={19} />
                </div>
                <h3 className="text-base font-semibold text-white">Education</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Pursuing Software Engineering at{' '}
                  <span className="text-slate-200">{PERSONAL_INFO.institution}</span>, building strong foundations in web systems, databases, and software design.
                </p>
              </div>

              <div className="glass-panel glass-panel-hover rounded-2xl p-6">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#2dd4bf]/25 bg-[#14b8a6]/10 text-[#2dd4bf]">
                  <Compass size={19} />
                </div>
                <h3 className="text-base font-semibold text-white">Interests &amp; Goals</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {PERSONAL_INFO.goals}
                </p>
              </div>
            </div>

            {/* MERN Stack quick banner */}
            <div className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-2xl px-6 py-4">
              <div className="flex items-center gap-3">
                <Code2 size={18} className="text-[#2dd4bf]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
                  Primary Stack
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {['MongoDB', 'Express.js', 'React.js', 'Node.js'].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#2dd4bf]/25 bg-[#14b8a6]/10 px-3 py-1 text-xs font-medium text-[#5eead4]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
