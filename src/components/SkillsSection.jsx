
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layout,
  Server,
  Database,
  Code2,
  Palette,
  PenTool,
  Sparkles,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICON_MAP = {
  Layout,
  Server,
  Database,
  Code2,
  Palette,
  PenTool,
  Sparkles,
};

const CORE_MARQUEE_STACK = [
  'MongoDB',
  'Express.js',
  'React.js',
  'Node.js',
  'Tailwind CSS',
  'TypeScript',
  'Framer Motion',
  'Figma',
  'Adobe Illustrator',
  'Socket.io',
  'MySQL',
  'AI Integration',
];

export default function SkillsSection() {
  const [selectedId, setSelectedId] = useState('all');

  const visibleCategories =
    selectedId === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section
      id="skills"
      className="relative w-full overflow-hidden border-t border-white/[0.05] px-6 py-24 sm:px-10 lg:px-20 lg:py-32"
    >
      {/* Background radial accent */}
      <div
        className="pointer-events-none absolute -left-32 bottom-10 h-[420px] w-[420px] rounded-full bg-[#0d9488]/14 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1300px]">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="inline-block text-xs font-medium uppercase tracking-[0.42em] text-[#2dd4bf]">
            Capabilities &amp; Tools
          </span>

          <h2 className="heading-gradient mt-4 text-4xl font-medium uppercase tracking-tight sm:text-6xl lg:text-[4.5rem]">
            My Techstack
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            A balanced blend of full-stack MERN engineering, relational databases,
            visual branding, UI/UX prototyping, and emerging AI workflows.
          </p>
        </motion.div>

        {/* Interactive Category Filter Pills */}
        <div
          className="mt-12 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Filter skills by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === 'all'}
            onClick={() => setSelectedId('all')}
            className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300 ${
              selectedId === 'all'
                ? 'border-[#2dd4bf]/60 bg-[#14b8a6] text-[#041016] shadow-[0_0_24px_rgba(20,184,166,0.35)]'
                : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-[#2dd4bf]/40 hover:text-white'
            }`}
          >
            All Areas
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const isSelected = selectedId === category.id;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(category.id)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300 ${
                  isSelected
                    ? 'border-[#2dd4bf]/60 bg-[#14b8a6] text-[#041016] shadow-[0_0_24px_rgba(20,184,166,0.35)]'
                    : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-[#2dd4bf]/40 hover:text-white'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Skill Cards Grid */}
        <motion.div
          layout
          className={`mt-12 grid grid-cols-1 gap-5 ${
            visibleCategories.length === 1
              ? 'mx-auto max-w-2xl'
              : 'md:grid-cols-2 xl:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => {
              const Icon = ICON_MAP[category.icon] || Code2;

              return (
                <motion.article
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="glass-panel glass-panel-hover group flex h-full flex-col rounded-2xl p-6 sm:p-7"
                >
                  {/* Category Icon */}
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#2dd4bf]/25 bg-[#14b8a6]/10 text-[#2dd4bf] transition-transform duration-300 group-hover:scale-105">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>

                  {/* Category Title */}
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
                    {category.title}
                  </h3>

                  {/* Category Description */}
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {category.description}
                  </p>

                  {/* Skill Tags */}
                  <div className="mt-5 flex flex-wrap gap-2 pt-1">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/10 bg-[#0a0e17]/70 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-[#2dd4bf]/40 hover:text-[#5eead4]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Technology Marquee */}
      <div className="relative mt-20 overflow-hidden border-y border-white/[0.06] py-5">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0a0e17] to-transparent"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0a0e17] to-transparent"
          aria-hidden="true"
        />

        <div className="animate-marquee items-center whitespace-nowrap">
          {[...CORE_MARQUEE_STACK, ...CORE_MARQUEE_STACK].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="mx-7 inline-flex items-center gap-7 text-sm font-medium uppercase tracking-[0.22em] text-slate-400"
            >
              <span>{item}</span>
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#2dd4bf]/60"
                aria-hidden="true"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
