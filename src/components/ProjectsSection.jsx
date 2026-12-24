import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Github,
  ExternalLink,
  Maximize2,
  X,
  CheckCircle2,
  Layers,
  Info,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export default function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageIndices, setImageIndices] = useState(() =>
    PROJECTS.reduce((acc, p) => ({ ...acc, [p.id]: 0 }), {})
  );
  const [modalProject, setModalProject] = useState(null);
  const [modalImageIdx, setModalImageIdx] = useState(0);

  const currentProject = PROJECTS[activeIndex];
  const currentImgIdx = imageIndices[currentProject.id] || 0;

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? PROJECTS.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === PROJECTS.length - 1 ? 0 : prev + 1));
  };

  const setProjectImage = (projectId, imgIdx) => {
    setImageIndices((prev) => ({ ...prev, [projectId]: imgIdx }));
  };

  const openModal = (project) => {
    setModalProject(project);
    setModalImageIdx(imageIndices[project.id] || 0);
  };

  useEffect(() => {
    if (!modalProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [modalProject]);

  return (
    <section
      id="work"
      className="relative w-full overflow-hidden border-t border-white/[0.05] bg-[#0a0e17] px-6 py-24 sm:px-10 lg:px-20 lg:py-32"
    >
      {/* Ambient spotlight */}
      <div
        className="pointer-events-none absolute right-0 top-1/3 h-[480px] w-[480px] rounded-full bg-[#14b8a6]/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1300px]">
        {/* Reference-styled header: "My Work" */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="inline-block text-xs font-medium uppercase tracking-[0.42em] text-[#2dd4bf]">
              Selected Portfolio
            </span>
            <h2 className="mt-3 text-4xl font-medium tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
              My <span className="text-[#5eead4]">Work</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous project"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#eae5ec] backdrop-blur-md transition-all duration-300 hover:border-[#5eead4] hover:bg-[#5eead4]/15 hover:text-[#5eead4] hover:shadow-[0_0_20px_rgba(94,234,212,0.22)]"
            >
              <ChevronLeft size={20} />
            </button>
            <span className="min-w-[54px] text-center font-mono text-xs text-slate-400">
              {String(activeIndex + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next project"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#eae5ec] backdrop-blur-md transition-all duration-300 hover:border-[#5eead4] hover:bg-[#5eead4]/15 hover:text-[#5eead4] hover:shadow-[0_0_20px_rgba(94,234,212,0.22)]"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>

        {/* Reference signature horizontal carousel with top/bottom #363636 hairline dividers */}
        <div className="relative border-y border-[#363636]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProject.id}
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -32 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 items-center gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16"
            >
              {/* Left Info: Oversized number + title + category + tech stack + actions */}
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8 lg:col-span-6">
                <div className="select-none font-semibold leading-none text-white/20 text-5xl sm:text-6xl lg:text-[4.25rem]">
                  {currentProject.number}
                </div>

                <div className="flex flex-1 flex-col">
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#5eead4]">
                    {currentProject.category}
                  </span>
                  <h3 className="mt-2 text-2xl font-medium tracking-tight text-white sm:text-3xl">
                    {currentProject.title}
                  </h3>
                  <p className="mt-1 text-sm font-light text-slate-400">
                    {currentProject.subtitle}
                  </p>

                  <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                    {currentProject.summary}
                  </p>

                  {/* Tools & Features */}
                  <div className="mt-6">
                    <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400">
                      Tools &amp; Technologies
                    </span>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {currentProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#2dd4bf]/20 bg-[#14b8a6]/10 px-3 py-1 text-xs font-medium text-[#5eead4]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openModal(currentProject)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#14b8a6] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#041016] shadow-[0_0_24px_rgba(20,184,166,0.3)] transition-all duration-300 hover:bg-[#2dd4bf]"
                    >
                      <Maximize2 size={14} />
                      <span>Case Study</span>
                    </button>

                    {currentProject.githubUrl ? (
                      <a
                        href={currentProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:border-[#5eead4]/60 hover:text-[#5eead4]"
                      >
                        <Github size={14} />
                        <span>Source Code</span>
                      </a>
                    ) : (
                      <span
                        title="Repository link not provided yet — edit in src/data/portfolioData.js"
                        className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/15 bg-white/[0.02] px-4 py-2.5 text-xs font-medium text-slate-400"
                      >
                        <Github size={14} />
                        <span>Repo Link Pending</span>
                      </span>
                    )}

                    {currentProject.liveUrl && (
                      <a
                        href={currentProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:border-[#5eead4]/60 hover:text-[#5eead4]"
                      >
                        <ExternalLink size={14} />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>

                  {(!currentProject.githubUrl || !currentProject.liveUrl) && (
                    <p className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
                      <Info size={12} className="shrink-0 text-[#2dd4bf]/70" />
                      <span>{currentProject.statusNote}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Right Preview: Project showcase frame + multi-screenshot switcher */}
              <div className="lg:col-span-6">
                <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1320] p-2.5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]">
                  <button
                    type="button"
                    onClick={() => openModal(currentProject)}
                    className="relative block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-xl bg-[#070b13]"
                    aria-label={`Inspect ${currentProject.title} screenshots`}
                  >
                    <img
                      src={currentProject.images[currentImgIdx]}
                      alt={`${currentProject.title} preview ${currentImgIdx + 1}`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0e17]/70 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80"
                      aria-hidden="true"
                    />
                    <span className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0a0e17]/85 text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:opacity-100 hover:border-[#5eead4] hover:text-[#5eead4]">
                      <Maximize2 size={17} />
                    </span>
                  </button>

                  {/* Multi-screenshot thumbnail bar when project has >1 image */}
                  {currentProject.images.length > 1 && (
                    <div className="mt-2.5 flex items-center gap-2">
                      {currentProject.images.map((src, idx) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setProjectImage(currentProject.id, idx)}
                          aria-label={`View screenshot ${idx + 1} for ${currentProject.title}`}
                          className={`relative h-14 flex-1 cursor-pointer overflow-hidden rounded-lg border transition-all ${
                            idx === currentImgIdx
                              ? 'border-[#5eead4] ring-1 ring-[#5eead4]/40'
                              : 'border-white/10 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={src}
                            alt={`${currentProject.title} thumbnail ${idx + 1}`}
                            className="h-full w-full object-cover object-top"
                            loading="lazy"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Reference Carousel Dots */}
        <div className="mt-8 flex items-center justify-center gap-3">
          {PROJECTS.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to project ${project.title}`}
              className={`h-2.5 cursor-pointer rounded-full border transition-all duration-300 ${
                idx === activeIndex
                  ? 'w-8 border-[#5eead4] bg-[#5eead4] shadow-[0_0_12px_rgba(94,234,212,0.55)]'
                  : 'w-2.5 border-white/30 bg-transparent hover:border-[#5eead4] hover:bg-[#5eead4]/25'
              }`}
            />
          ))}
        </div>

        {/* Compact All-Projects Quick Selector Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.map((project, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group cursor-pointer rounded-2xl border p-4 text-left transition-all duration-300 ${
                  isSelected
                    ? 'border-[#2dd4bf]/50 bg-[#14b8a6]/10 shadow-[0_14px_36px_-18px_rgba(20,184,166,0.35)]'
                    : 'border-white/10 bg-[#0d1320]/60 hover:border-white/25'
                }`}
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#070b13]">
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <h4 className="truncate text-sm font-semibold text-white">
                    {project.title}
                  </h4>
                  <span
                    className={`font-mono text-[11px] ${
                      isSelected ? 'text-[#5eead4]' : 'text-slate-500'
                    }`}
                  >
                    {project.number}
                  </span>
                </div>
                <p className="mt-1 truncate text-xs text-slate-400">
                  {project.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal / Lightbox */}
      <AnimatePresence>
        {modalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#050810]/85 p-4 backdrop-blur-xl sm:p-6"
            onClick={() => setModalProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${modalProject.title} case study`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#2dd4bf]/25 bg-[#0c121f] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setModalProject(null)}
                aria-label="Close modal"
                className="sticky float-right top-0 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0a0e17]/90 text-slate-300 transition-colors hover:border-[#5eead4] hover:text-[#5eead4]"
              >
                <X size={18} />
              </button>

              <span className="text-xs font-medium uppercase tracking-[0.24em] text-[#5eead4]">
                Project {modalProject.number} · {modalProject.category}
              </span>
              <h3 className="mt-2 pr-12 text-2xl font-semibold text-white sm:text-3xl">
                {modalProject.title}
              </h3>
              <p className="mt-1 text-sm text-slate-400">{modalProject.subtitle}</p>

              {/* Main Gallery Preview */}
              <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#070b13]">
                <img
                  src={modalProject.images[modalImageIdx]}
                  alt={`${modalProject.title} full view`}
                  className="max-h-[420px] w-full object-contain"
                />
              </div>

              {modalProject.images.length > 1 && (
                <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
                  {modalProject.images.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setModalImageIdx(idx)}
                      className={`h-16 w-28 shrink-0 cursor-pointer overflow-hidden rounded-lg border transition-all ${
                        idx === modalImageIdx
                          ? 'border-[#5eead4]'
                          : 'border-white/10 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={src} alt="" className="h-full w-full object-cover object-top" />
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5eead4]">
                    Overview
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {modalProject.overview}
                  </p>

                  <h4 className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#5eead4]">
                    <Layers size={13} />
                    <span>My Contribution</span>
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {modalProject.contribution}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5eead4]">
                    Core Features
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {modalProject.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#2dd4bf]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <h4 className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#5eead4]">
                    Tech Stack
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {modalProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#2dd4bf]/25 bg-[#14b8a6]/10 px-3 py-1 text-xs font-medium text-[#5eead4]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Links */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                {modalProject.githubUrl ? (
                  <a
                    href={modalProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#14b8a6] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#041016] transition-colors hover:bg-[#2dd4bf]"
                  >
                    <Github size={15} />
                    <span>View on GitHub</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/20 px-5 py-2.5 text-xs font-medium text-slate-400">
                    <Github size={15} />
                    <span>GitHub Link Editable Placeholder</span>
                  </span>
                )}

                {modalProject.liveUrl && (
                  <a
                    href={modalProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-[#5eead4] hover:text-[#5eead4]"
                  >
                    <ExternalLink size={15} />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
