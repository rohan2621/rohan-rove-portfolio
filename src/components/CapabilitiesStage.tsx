import React, { useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent, useTransform, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CAPABILITIES, PROJECTS, Project, ProjectCategory } from '../data/portfolio';
import { ProjectMockup } from './ProjectMockup';

interface CapabilitiesStageProps {
  onJumpToCategory: (cat: ProjectCategory) => void;
  onSelectProject: (project: Project) => void;
}

const CHAPTER_ARTWORKS: Project['artwork'][] = ['fireguard', 'neopaila', 'kyber', 'echo'];
const CHAPTER_PROJECTS: Project[] = [PROJECTS[0], PROJECTS[1], PROJECTS[2], PROJECTS[7]];

/** Smoothly maps chapter progress [0..1] to an eased [0..1] entrance/hold/exit opacity */
function partProgress(p: number, start: number, end: number, exitStart = 0.88, exitEnd = 1): number {
  if (p <= start) return 0;
  if (p < end) {
    const t = (p - start) / (end - start);
    return 1 - Math.pow(1 - t, 3); // cubic ease-out
  }
  if (p <= exitStart) return 1;
  if (p >= exitEnd) return 0;
  const t = (p - exitStart) / (exitEnd - exitStart);
  return 1 - t * t; // smooth ease-in exit
}

/**
 * Sticky 4-chapter Capabilities showcase where EVERY individual component
 * (badge -> heading -> description -> each bullet pill one by one -> CTA -> mockup)
 * fades & glides IN sequentially as you scroll through each capability, holds
 * sharp, then gently fades OUT before the next capability assembles!
 */
export const CapabilitiesStage: React.FC<CapabilitiesStageProps> = ({
  onJumpToCategory,
  onSelectProject,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [chapterProg, setChapterProg] = useState(0.5);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 105,
    damping: 26,
    mass: 0.42,
  });

  useMotionValueEvent(smoothScroll, 'change', (latest) => {
    const total = CAPABILITIES.length;
    const raw = Math.min(total - 0.0001, Math.max(0, latest * total));
    const idx = Math.floor(raw);
    setActiveIdx(idx);
    setChapterProg(raw - idx);
  });

  // Gentle fade-in on stage enter and fade-out on stage exit
  const stageOpacity = useTransform(smoothScroll, [0, 0.02, 0.97, 1], [0.75, 1, 1, 0.25]);

  const scrollToChapter = (idx: number) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = rect.height - window.innerHeight;
    // Scroll to the midpoint where every component of that chapter is 100% visible
    window.scrollTo({
      top: docTop + ((idx + 0.68) / CAPABILITIES.length) * scrollable,
      behavior: 'smooth',
    });
  };

  const current = CAPABILITIES[activeIdx];
  // First chapter starts softly visible right away at scroll 0 so it never looks empty
  const p = activeIdx === 0 ? Math.max(chapterProg, 0.28) : chapterProg;
  // Last chapter holds visible at the bottom exit
  const exitS = activeIdx === CAPABILITIES.length - 1 ? 0.95 : 0.88;

  const badgeV = partProgress(p, 0.0, 0.14, exitS, 1);
  const titleV = partProgress(p, 0.06, 0.22, exitS, 1);
  const descV = partProgress(p, 0.16, 0.34, exitS, 1);
  const ctaV = partProgress(p, 0.54, 0.7, exitS, 1);
  const cardV = partProgress(p, 0.06, 0.3, exitS, 1);

  return (
    <section
      id="capabilities"
      ref={stageRef}
      style={{
        position: 'relative',
        background: 'linear-gradient(180deg, #6A00FE 0%, #4C00BF 55%, #261066 100%)',
      }}
      className="relative h-[440vh] text-white"
    >
      <motion.div
        style={{ opacity: stageOpacity }}
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center"
      >
        <div className="pointer-events-none absolute inset-0 grid-bg-dark opacity-50" />

        <div className="relative z-10 mx-auto max-w-[1400px] w-full px-5 sm:px-10 pt-20 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          {/* Left Pinned Copy — each piece fades in one by one per capability */}
          <div className="lg:col-span-5">
            <div
              style={{
                opacity: badgeV,
                transform: `translate3d(${(1 - badgeV) * -28}px, 0, 0)`,
                willChange: 'transform, opacity',
              }}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FFC308] mb-4"
            >
              <span>Capabilities · {current.index} / 04</span>
            </div>

            <h2
              style={{
                opacity: titleV,
                transform: `translate3d(0, ${(1 - titleV) * 30}px, 0) scale(${0.96 + titleV * 0.04})`,
                willChange: 'transform, opacity',
              }}
              className="font-display text-4xl sm:text-6xl xl:text-[4.4rem] font-black uppercase tracking-tight leading-[0.9] text-white"
            >
              {current.title}{' '}
              <span className="font-serif italic font-normal normal-case text-[#FFC308]">
                {current.highlight}
              </span>
            </h2>

            <p
              style={{
                opacity: descV,
                transform: `translate3d(0, ${(1 - descV) * 26}px, 0)`,
                willChange: 'transform, opacity',
              }}
              className="mt-4 text-base sm:text-lg text-white/80 max-w-md leading-relaxed"
            >
              {current.description}
            </p>

            {/* Each capability bullet pill fades in sequentially one by one */}
            <ul className="mt-5 flex flex-col sm:flex-row sm:flex-wrap gap-2">
              {current.bullets.map((b, i) => {
                const start = 0.26 + i * 0.1;
                const end = start + 0.16;
                const bv = partProgress(p, start, end, exitS, 1);
                return (
                  <li
                    key={`${current.id}-${b}`}
                    style={{
                      opacity: bv,
                      transform: `translate3d(${(1 - bv) * -32}px, ${(1 - bv) * 14}px, 0) scale(${0.94 + bv * 0.06})`,
                      willChange: 'transform, opacity',
                    }}
                    className="rounded-full border border-white/25 bg-white/10 backdrop-blur-sm px-3.5 py-1.5 font-sans text-xs font-medium text-white w-fit"
                  >
                    {b}
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={() => onJumpToCategory(current.filterTarget)}
              data-cursor="FILTER"
              style={{
                opacity: ctaV,
                transform: `translate3d(0, ${(1 - ctaV) * 20}px, 0)`,
                willChange: 'transform, opacity',
              }}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#FFC308] hover:bg-[#FDFAE9] text-[#22005B] px-5 py-2.5 font-display text-lg font-black uppercase tracking-wider border-2 border-[#22005B] shadow-chunky-sm transition-colors group"
            >
              <span>Explore {current.filterTarget}</span>
              <ArrowUpRight className="h-4 w-4 stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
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
                    y: isActive ? (1 - cardV) * 44 : offset * 330,
                    rotate: isActive ? (1 - cardV) * -4 : offset < 0 ? 3 : -3,
                    scale: isActive ? 0.92 + cardV * 0.08 : 0.88,
                    opacity: Math.abs(offset) > 1 ? 0 : isActive ? 0.25 + cardV * 0.75 : 0.22,
                    zIndex: isActive ? 20 : 10 - Math.abs(offset),
                  }}
                  transition={{ type: 'spring', stiffness: 200, damping: 26 }}
                  className="absolute inset-x-0 mx-auto w-full max-w-[600px] flex flex-col rounded-2xl border-[4px] border-[#FDFAE9] bg-[#0F121D] shadow-[0_32px_90px_rgba(0,0,0,0.6)] overflow-hidden text-left"
                >
                  <div className="aspect-[16/10] w-full">
                    <ProjectMockup artwork={CHAPTER_ARTWORKS[idx]} />
                  </div>
                  <div className="flex items-center justify-between px-4 py-2.5 bg-[#0A0812] border-t border-white/10 font-mono text-[10px] uppercase tracking-wider text-white/75">
                    <span>{cap.tag}</span>
                    <span className="text-[#FFC308] font-bold">Open Case Study ↗</span>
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
                    isActive ? 'w-2 h-14 bg-white/25' : 'w-2 h-2 bg-white/40 hover:bg-[#FFC308]'
                  }`}
                >
                  {isActive && (
                    <span
                      className="absolute top-0 left-0 right-0 rounded-full bg-[#FFC308]"
                      style={{ height: `${Math.max(12, chapterProg * 100)}%` }}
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
