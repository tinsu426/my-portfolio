import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, GraduationCap, Clock } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export default function ExperienceSection() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="experience"
      className="relative w-full overflow-hidden border-t border-white/[0.05] px-6 py-24 sm:px-10 lg:px-20 lg:py-32"
    >
      {/* Ambient teal glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-24 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-[#0d9488]/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1260px]">
        {/* Reference-styled gradient heading: "My career & experience" */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20 text-center"
        >
          <span className="inline-block text-xs font-medium uppercase tracking-[0.42em] text-[#2dd4bf]">
            Journey &amp; Internships
          </span>
          <h2 className="heading-gradient mx-auto mt-4 max-w-2xl text-4xl font-normal leading-[1.08] tracking-tight sm:text-6xl lg:text-[4.25rem]">
            My career <span className="font-light">&amp;</span>
            <br />
            experience
          </h2>
        </motion.div>

        {/* Central Glowing Timeline Spine echoing reference .career-timeline */}
        <div ref={timelineRef} className="relative mx-auto">
          {/* Static faint rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-[11px] top-0 w-[2px] bg-white/[0.08] lg:left-1/2 lg:-translate-x-1/2"
          />

          {/* Scroll-driven glowing teal spine + orb tip */}
          <motion.div
            aria-hidden="true"
            style={{ height: lineHeight }}
            className="pointer-events-none absolute left-[11px] top-0 w-[3px] rounded-full bg-gradient-to-b from-transparent via-[#5eead4] to-[#14b8a6] lg:left-1/2 lg:-translate-x-1/2"
          >
            <span className="timeline-orb absolute bottom-0 left-1/2 h-3 w-3 -translate-x-1/2 translate-y-1/2 rounded-full" />
          </motion.div>

          {/* Timeline Entries */}
          <div className="flex flex-col gap-12 lg:gap-16">
            {EXPERIENCES.map((item, idx) => {
              const isAcademic = item.type === 'Academic';
              const Icon = isAcademic ? GraduationCap : Briefcase;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid grid-cols-1 items-start gap-5 pl-10 lg:grid-cols-12 lg:gap-12 lg:pl-0"
                >
                  {/* Node marker on spine (mobile) */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[6px] top-2.5 h-3 w-3 rounded-full border border-[#5eead4]/70 bg-[#0a0e17] lg:hidden"
                  />

                  {/* Left Column: Role, Organization & Duration */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between lg:col-span-5 lg:flex-col lg:items-end lg:pr-8 lg:text-right">
                    <div className="flex flex-col lg:items-end">
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#2dd4bf]/25 bg-[#14b8a6]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5eead4]">
                        <Icon size={11} />
                        <span>{item.type}</span>
                      </span>
                      <h3 className="mt-3 text-2xl font-medium leading-tight tracking-tight text-white sm:text-[1.75rem]">
                        {item.role}
                      </h3>
                      <h4 className="mt-1.5 text-base font-normal tracking-wide text-[#5eead4]">
                        {item.organization}
                      </h4>
                    </div>

                    <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-slate-400 lg:mt-4">
                      <Clock size={12} className="text-[#2dd4bf]/80" />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  {/* Center spacing marker (desktop) */}
                  <div className="hidden lg:col-span-2 lg:flex lg:justify-center lg:pt-3" aria-hidden="true">
                    <span className="h-3.5 w-3.5 rounded-full border border-[#5eead4]/60 bg-[#0a0e17] shadow-[0_0_16px_rgba(94,234,212,0.4)]" />
                  </div>

                  {/* Right Column: Reference .career-project teal left-accent card */}
                  <div className="lg:col-span-5">
                    <article className="group rounded-xl border border-[#14b8a6]/20 border-l-[3px] border-l-[#14b8a6] bg-gradient-to-br from-[#14b8a6]/[0.07] to-white/[0.03] p-5 transition-all duration-300 hover:border-[#14b8a6]/50 hover:border-l-[#5eead4] hover:from-[#14b8a6]/[0.12] hover:shadow-[0_18px_40px_-20px_rgba(20,184,166,0.28)] sm:p-6">
                      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold tracking-wide text-slate-100">
                          {item.organization}
                        </span>
                        <span className="font-mono text-xs text-[#5eead4]">
                          {item.duration}
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed text-slate-300/90">
                        {item.description}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {item.highlights.map((point) => (
                          <li
                            key={point}
                            className="relative pl-4 text-xs font-light tracking-wide text-white/75 sm:text-[13px]"
                          >
                            <span
                              aria-hidden="true"
                              className="absolute left-0 top-0 text-[#14b8a6]"
                            >
                              ▸
                            </span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
