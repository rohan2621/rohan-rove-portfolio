import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, Github, X, Check } from 'lucide-react';
import { Project, PROJECTS } from '../data/portfolio';
import { ProjectMockup } from './ProjectMockup';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onSelect: (project: Project) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onSelect,
}) => {
  useEffect(() => {
    if (!project) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const idx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject = idx >= 0 ? PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextProject = idx >= 0 ? PROJECTS[(idx + 1) % PROJECTS.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[140] bg-[#05040A]/90 backdrop-blur-md overflow-y-auto overscroll-contain"
          style={{ WebkitOverflowScrolling: 'touch' }}
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 36, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative mx-auto my-4 sm:my-10 max-w-5xl rounded-3xl bg-[#0D0A16] border border-white/15 shadow-2xl overflow-hidden text-white"
          >
            {/* Subtle brand gradient progress accent */}
            <div className="h-[3px] w-full bg-gradient-to-r from-[#5B21FF] via-[#8B5CF6] to-[#F5B700]" />

            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#0D0A16]/90 backdrop-blur-md border-b border-white/10">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
                Case Study · {project.year}
              </span>
              <button
                type="button"
                onClick={onClose}
                data-cursor="CLOSE"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 hover:bg-white hover:text-[#0A0812] px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors"
              >
                <X className="h-3.5 w-3.5" /> Close
              </button>
            </div>

            <div className="p-5 sm:p-10">
              <div className="rounded-2xl overflow-hidden border border-white/12 aspect-[16/9]">
                <ProjectMockup artwork={project.artwork} />
              </div>

              <div className="mt-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#F5B700]">
                    {project.badge.replace(/^[^\w]+/, '').trim()}
                  </span>
                  <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-none">
                    {project.title}
                  </h2>
                  <p className="mt-3 text-base sm:text-lg text-white/70 max-w-2xl leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 shrink-0">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white text-[#0A0812] hover:bg-[#F5B700] px-5 py-2.5 text-sm font-semibold transition-colors"
                  >
                    <Github className="h-4 w-4" /> View Source
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#5B21FF] hover:bg-[#703BFF] text-white px-5 py-2.5 text-sm font-semibold transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" /> Live Site
                    </a>
                  )}
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {project.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                      {m.label}
                    </div>
                    <div className="mt-1 font-display text-xl sm:text-2xl font-semibold text-white">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-6">
                  <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#A78BFA] mb-3">
                    The Problem
                  </h3>
                  <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                    {project.challenge}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-6">
                  <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#2DD4BF] mb-3">
                    The Solution
                  </h3>
                  <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#F5B700] mb-4">
                  Key Highlights
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3 text-sm text-white/85"
                    >
                      <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#2DD4BF]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-white/50 mb-3">
                  Stack &amp; Tools
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-white/85"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                {prevProject && (
                  <button
                    type="button"
                    onClick={() => onSelect(prevProject)}
                    className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4" /> {prevProject.title}
                  </button>
                )}
                {nextProject && (
                  <button
                    type="button"
                    onClick={() => onSelect(nextProject)}
                    className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {nextProject.title} <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
