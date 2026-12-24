import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, MonitorSmartphone, Palette, PenTool, ArrowDown } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

const ICON_MAP = {
  Layers,
  MonitorSmartphone,
  Palette,
  PenTool,
};

function CornerBrackets() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[2px] -top-[2px] h-3 w-3 border-l-[3px] border-t-[3px] border-white/80 transition-colors duration-300 group-hover:border-[#5eead4]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[2px] -top-[2px] h-3 w-3 border-r-[3px] border-t-[3px] border-white/80 transition-colors duration-300 group-hover:border-[#5eead4]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[2px] -left-[2px] h-3 w-3 border-b-[3px] border-l-[3px] border-white/80 transition-colors duration-300 group-hover:border-[#5eead4]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[2px] -right-[2px] h-3 w-3 border-b-[3px] border-r-[3px] border-white/80 transition-colors duration-300 group-hover:border-[#5eead4]"
      />
    </>
  );
}

export default function ServicesSection() {
  const [activeId, setActiveId] = useState(SERVICES[0].id);

  return (
    <section
      id="services"
      className="relative w-full overflow-hidden border-t border-white/[0.05] px-6 py-24 sm:px-10 lg:px-20 lg:py-32"
    >
      {/* Subtle ambient glow matching reference */}
      <div
        className="pointer-events-none absolute left-1/4 top-1/2 h-[460px] w-[460px] -translate-y-1/2 rounded-full bg-[#14b8a6]/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1300px]">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Monumental reference "WHAT I DO" title */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:sticky lg:top-32 lg:col-span-5"
          >
            <span className="inline-block text-xs font-medium uppercase tracking-[0.42em] text-[#2dd4bf]">
              Services
            </span>
            <h2 className="mt-4 text-5xl font-semibold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl xl:text-[5rem]">
              <span className="block">What</span>
              <span className="mt-1 block italic text-[#5eead4]">
                I <span className="font-light text-white">Do</span>
              </span>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-400 sm:text-[15px]">
              Bridging engineering rigor with design craft — from scalable MERN web
              applications to polished brand visuals and intuitive product interfaces.
            </p>

            {/* Quick desktop switcher dots */}
            <div className="mt-8 hidden flex-wrap gap-2 lg:flex">
              {SERVICES.map((service) => {
                const isActive = activeId === service.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[11px] font-medium tracking-wide transition-all duration-300 ${
                      isActive
                        ? 'border-[#5eead4]/60 bg-[#14b8a6]/15 text-[#5eead4]'
                        : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/25 hover:text-slate-200'
                    }`}
                  >
                    {service.number} · {service.title.split(' ')[0]}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Reference corner-bracket interactive stacked service panels */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            {SERVICES.map((service, idx) => {
              const Icon = ICON_MAP[service.icon] || Layers;
              const isOpen = activeId === service.id;

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  onMouseEnter={() => setActiveId(service.id)}
                  onClick={() => setActiveId(service.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveId(service.id);
                    }
                  }}
                  aria-expanded={isOpen}
                  className={`group relative cursor-pointer border px-6 py-6 transition-all duration-500 sm:px-9 sm:py-8 ${
                    isOpen
                      ? 'border-[#2dd4bf]/35 bg-[#0f1728]/80 shadow-[0_20px_50px_-24px_rgba(20,184,166,0.32)]'
                      : 'border-dashed border-white/15 bg-[#0c111d]/45 hover:border-white/30'
                  }`}
                >
                  <CornerBrackets />

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 sm:gap-5">
                      <div
                        className={`mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
                          isOpen
                            ? 'border-[#5eead4]/40 bg-[#14b8a6]/15 text-[#5eead4]'
                            : 'border-white/10 bg-white/[0.03] text-slate-400 group-hover:text-white'
                        }`}
                      >
                        <Icon size={20} strokeWidth={1.7} />
                      </div>
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#2dd4bf]/80">
                          {service.number}
                        </span>
                        <h3 className="mt-1 text-xl font-medium tracking-tight text-white sm:text-2xl">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    {/* Signature reference square arrow toggle */}
                    <div
                      className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center border transition-all duration-500 ${
                        isOpen
                          ? 'rotate-180 border-[#5eead4] text-[#5eead4]'
                          : 'border-white/40 text-white/70'
                      }`}
                      aria-hidden="true"
                    >
                      <ArrowDown size={14} strokeWidth={1.8} />
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-5 sm:pl-16">
                          <p className="max-w-xl text-sm leading-relaxed text-slate-300/90 sm:text-[15px]">
                            {service.description}
                          </p>

                          <div className="mt-5">
                            <span className="mb-2.5 block text-[10px] font-medium uppercase tracking-[0.28em] text-slate-400">
                              Deliverables &amp; Focus
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {service.deliverables.map((item) => (
                                <span
                                  key={item}
                                  className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#eae5ec] transition-colors hover:border-[#2dd4bf]/45 hover:text-[#5eead4]"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
