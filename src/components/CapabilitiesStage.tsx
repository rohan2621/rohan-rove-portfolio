import React, { useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CAPABILITIES, PROJECTS, Project, ProjectCategory } from '../data/portfolio';
import { ProjectMockup } from './ProjectMockup';

interface CapabilitiesStageProps {
  onJumpToCategory: (cat: ProjectCategory) => void;
  onSelectProject: (project: Project) => void;
}

const CHAPTER_ARTWORKS: Project['artwork'][] = ['fireguard', 'neopaila', 'kyber', 'echo'];
const CHAPTER_PROJECTS: Project[] = [PROJECTS[0], PROJECTS[1], PROJECTS[2], PROJECTS[7]];

/**
 * Sticky 4-chapter Capabilities showcase:
 * Clean obsidian -> deep indigo gradient, pinned editorial copy on left,
 * tilted glass-framed real UI mockups settling flat on right, and a subtle
 * vertical dot->pill scroll-progress indicator.
 */
export const CapabilitiesStage: React.FC<CapabilitiesStageProps> = ({
  onJumpToCategory,
  onSelectProject,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [chapterProg, setChapterProg] = useState(0);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });

  useMotionValueEvent(smoothScroll, 'change', (latest) => {
    const total = CAPABILITIES.length;
    const raw = latest * total;
    const idx = Math.min(total - 1, Math.max(0, Math.floor(raw)));
    setActiveIdx(idx);
    setChapterProg(Math.min(1, Math.max(0, raw - idx)));
  });

  // Gentle fade-in on enter and fade-out on exit for the entire sticky stage
  const stageOpacity = useTransform(smoothScroll, [0, 0.03, 0.96, 1], [0.82, 1, 1, 0.35]);

  const scrollToChapter = (idx: number) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = rect.height - window.innerHeight;
    window.scrollTo({
      top: docTop + ((idx + 0.12) / CAPABILITIES.length) * scrollable,
      behavior: 'smooth',
    });
  };

  const current = CAPABILITIES[activeIdx];

  return (
    <section
      id="capabilities"
      ref={stageRef}
      style={{
        position: 'relative',
        background: 'linear-gradient(180deg, #6A00FE 0%, #4C00BF 55%, #261066 100%)',
      }}
      className="relative h-[320vh] text-white"
    >
      <motion.div
        style={{ opacity: stageOpacity }}
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center"
      >
        <div className="pointer-events-none absolute inset-0 grid-bg-dark opacity-50" />

        <div className="relative z-10 mx-auto max-w-[1400px] w-full px-5 sm:px-10 pt-20 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          {/* Left Pinned Copy */}
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A78BFA] mb-4">
              Capabilities · {current.index} / 04
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2 className="font-display text-4xl sm:text-6xl xl:text-[4.2rem] font-semibold tracking-[-0.03em] leading-[0.98] text-white">
                  {current.title}{' '}
                  <span className="font-serif italic font-normal text-[#F5B700]">
                    {current.highlight}
                  </span>
                </h2>

                <p className="mt-5 text-base sm:text-lg text-white/70 max-w-md leading-relaxed">
                  {current.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {current.bullets.map((b) => (
                    <li
                      key={b}
                      className="rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 font-sans text-xs text-white/85"
                    >
                      {b}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onJumpToCategory(current.filterTarget)}
                  data-cursor="FILTER"
                  className="mt-8 inline-flex items-center gap-2 font-display text-base font-semibold text-white hover:text-[#F5B700] transition-colors group"
                >
                  <span>Explore {current.filterTarget}</span>
                  <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Tilted Glass-Framed Real UI Mockup Deck */}
          <div className="lg:col-span-6 relative h-[255px] sm:h-[380px] lg:h-[440px] flex items-center justify-center">
            {CAPABILITIES.map((cap, idx) => {
              const offset = idx - activeIdx;
              const isActive = idx === activeIdx;
              return (
                <motion.button
                  key={cap.id}
                  type="button"
                  onClick={() => {
                    if (isActive) onSelectProject(CHAPTER_PROJECTS[idx]);
                    else scrollToChapter(idx);
                  }}
                  data-cursor={isActive ? 'VIEW' : 'NEXT'}
                  animate={{
                    y: offset * 330,
                    rotate: offset === 0 ? 0 : offset < 0 ? 3 : -3,
                    scale: offset === 0 ? 1 : 0.9,
                    opacity: Math.abs(offset) > 1 ? 0 : offset === 0 ? 1 : 0.25,
                    zIndex: offset === 0 ? 20 : 10 - Math.abs(offset),
                  }}
                  transition={{ type: 'spring', stiffness: 200, damping: 26 }}
                  className="absolute inset-x-0 mx-auto w-full max-w-[600px] flex flex-col rounded-2xl border border-white/15 bg-[#0F121D] shadow-[0_32px_90px_rgba(0,0,0,0.6)] overflow-hidden text-left"
                >
                  <div className="aspect-[16/10] w-full">
                    <ProjectMockup artwork={CHAPTER_ARTWORKS[idx]} />
                  </div>
                  <div className="flex items-center justify-between px-4 py-2.5 bg-[#0A0812] border-t border-white/10 font-mono text-[10px] uppercase tracking-wider text-white/65">
                    <span>{cap.tag}</span>
                    <span className="text-[#A78BFA]">Open Case Study ↗</span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Minimal Vertical Dot -> Pill Progress Indicator */}
          <div className="hidden lg:flex lg:col-span-1 flex-col items-end gap-3">
            {CAPABILITIES.map((cap, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => scrollToChapter(idx)}
                  aria-label={`Jump to ${cap.title}`}
                  className={`relative rounded-full transition-all duration-300 overflow-hidden ${
                    isActive ? 'w-1.5 h-12 bg-white/20' : 'w-1.5 h-1.5 bg-white/35 hover:bg-white'
                  }`}
                >
                  {isActive && (
                    <span
                      className="absolute top-0 left-0 right-0 rounded-full bg-[#F5B700]"
                      style={{ height: `${Math.max(18, chapterProg * 100)}%` }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
