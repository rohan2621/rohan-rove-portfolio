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

/** Smoothly maps chapter progress [0..1] to an eased [0..1] entrance -> hold -> exit */
function seq(p: number, start: number, end: number, exitStart = 0.89, exitEnd = 1): number {
  if (p <= start) return 0;
  if (p < end) {
    const t = (p - start) / (end - start);
    return 1 - Math.pow(1 - t, 3); // silky cubic ease-out
  }
  if (p <= exitStart) return 1;
  if (p >= exitEnd) return 0;
  const t = (p - exitStart) / (exitEnd - exitStart);
  return 1 - t * t; // smooth ease-in exit
}

/**
 * Full-sequence sticky Capabilities showcase (h-[680vh] -> spacious per-chapter scroll!):
 * EVERY single component fades cleanly from 0 -> 1 one by one as you scroll:
 * Badge -> Title Line 1 -> Title Line 2 -> Description -> Pill 1 -> Pill 2 -> Pill 3
 * -> CTA Button -> Right-side Mockup Card -> holds crisp -> fades ALL pieces 1 -> 0!
 */
export const CapabilitiesStage: React.FC<CapabilitiesStageProps> = ({
  onJumpToCategory,
  onSelectProject,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [p, setP] = useState(0);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    mass: 0.45,
  });

  useMotionValueEvent(smoothScroll, 'change', (latest) => {
    const total = CAPABILITIES.length;
    const raw = Math.min(total - 0.0001, Math.max(0, latest * total));
    setActiveIdx(Math.floor(raw));
    setP(raw - Math.floor(raw));
  });

  // Gentle fade-in on stage enter and fade-out on stage exit
  const stageOpacity = useTransform(smoothScroll, [0, 0.02, 0.97, 1], [0.65, 1, 1, 0.25]);

  const scrollToChapter = (idx: number) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = rect.height - window.innerHeight;
    // Land inside the fully assembled hold window (0.82)
    window.scrollTo({
      top: docTop + ((idx + 0.82) / CAPABILITIES.length) * scrollable,
      behavior: 'smooth',
    });
  };

  const current = CAPABILITIES[activeIdx];
  // Last chapter stays legible until the very end of the section
  const exitS = activeIdx === CAPABILITIES.length - 1 ? 0.96 : 0.89;

  // Every component gets its own distinct fade window from 0 -> 1 -> 0
  const badgeV = seq(p, 0.01, 0.13, exitS, 1);
  const line1V = seq(p, 0.1, 0.24, exitS, 1);
  const line2V = seq(p, 0.2, 0.34, exitS, 1);
  const descV = seq(p, 0.3, 0.44, exitS, 1);
  const bulletVs = current.bullets.map((_, i) =>
    seq(p, 0.4 + i * 0.1, 0.52 + i * 0.1, exitS, 1)
  );
  const ctaV = seq(p, 0.68, 0.8, exitS, 1);
  const cardV = seq(p, 0.18, 0.54, exitS, 1);
  const dotsV = seq(p, 0.04, 0.18, exitS, 1);

  return (
    <section
      id="capabilities"
      ref={stageRef}
      style={{
        position: 'relative',
        background: 'linear-gradient(180deg, #6A00FE 0%, #4C00BF 55%, #261066 100%)',
      }}
      className="relative h-[680vh] text-white"
    >
      <motion.div
        style={{ opacity: stageOpacity }}
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center"
      >
        <div className="pointer-events-none absolute inset-0 grid-bg-dark opacity-50" />

        <div className="relative z-10 mx-auto max-w-[1400px] w-full px-5 sm:px-10 pt-20 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          {/* Left Column — EVERY SINGLE component fades in sequentially */}
          <div className="lg:col-span-5">
            {/* 1. Chapter Badge */}
            <div
              style={{
                opacity: badgeV,
                transform: `translate3d(${(1 - badgeV) * -40}px, 0, 0)`,
                willChange: 'transform, opacity',
              }}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FFC308] mb-4"
            >
              <span>Capabilities · {current.index} / 04</span>
            </div>

            {/* 2. Headline Line 1 & 3. Headline Line 2 fade separately */}
            <h2 className="font-display text-4xl sm:text-6xl xl:text-[4.6rem] font-black uppercase tracking-tight leading-[0.9] text-white">
              <span
                className="block"
                style={{
                  opacity: line1V,
                  transform: `translate3d(${(1 - line1V) * -46}px, ${(1 - line1V) * 24}px, 0)`,
                  willChange: 'transform, opacity',
                }}
              >
                {current.title}
              </span>
              <span
                className="block font-serif italic font-normal normal-case text-[#FFC308] mt-1"
                style={{
                  opacity: line2V,
                  transform: `translate3d(${(1 - line2V) * 46}px, ${(1 - line2V) * 24}px, 0) scale(${0.92 + line2V * 0.08})`,
                  willChange: 'transform, opacity',
                }}
              >
                {current.highlight}
              </span>
            </h2>

            {/* 4. Description paragraph */}
            <p
              style={{
                opacity: descV,
                transform: `translate3d(0, ${(1 - descV) * 34}px, 0)`,
                willChange: 'transform, opacity',
              }}
              className="mt-4 text-base sm:text-lg text-white/85 max-w-md leading-relaxed"
            >
              {current.description}
            </p>

            {/* 5, 6, 7. Individual Bullet Pills popping in ONE BY ONE */}
            <ul className="mt-5 flex flex-col gap-2">
              {current.bullets.map((b, i) => {
                const bv = bulletVs[i] ?? 0;
                return (
                  <li
                    key={`${current.id}-${b}`}
                    style={{
                      opacity: bv,
                      transform: `translate3d(${(1 - bv) * -48}px, ${(1 - bv) * 18}px, 0) scale(${0.9 + bv * 0.1})`,
                      willChange: 'transform, opacity',
                    }}
                    className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 backdrop-blur-sm px-4 py-1.5 font-sans text-xs sm:text-sm font-medium text-white w-fit"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#FFC308] shrink-0" />
                    <span>{b}</span>
                  </li>
                );
              })}
            </ul>

            {/* 8. CTA Button */}
            <button
              type="button"
              onClick={() => onJumpToCategory(current.filterTarget)}
              data-cursor="FILTER"
              style={{
                opacity: ctaV,
                transform: `translate3d(0, ${(1 - ctaV) * 30}px, 0) scale(${0.9 + ctaV * 0.1})`,
                willChange: 'transform, opacity',
              }}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#FFC308] hover:bg-[#FDFAE9] text-[#22005B] px-6 py-2.5 font-display text-lg font-black uppercase tracking-wider border-2 border-[#22005B] shadow-chunky-sm transition-colors group"
            >
              <span>Explore {current.filterTarget}</span>
              <ArrowUpRight className="h-4 w-4 stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            {/* Step micro-dots showing assembly progress inside this chapter */}
            <div
              style={{ opacity: dotsV }}
              className="mt-5 flex items-center gap-2"
              aria-hidden="true"
            >
              {[badgeV, line1V, line2V, descV, ...bulletVs, ctaV].map((v, i) => (
                <span
                  key={i}
                  className="h-1.5 rounded-full transition-all duration-150"
                  style={{
                    width: v > 0.6 ? 18 : 6,
                    backgroundColor: v > 0.6 ? '#FFC308' : 'rgba(255,255,255,0.28)',
                  }}
                />
              ))}
            </div>
          </div>

          {/* 9. Right Mockup Card — fades cleanly from 0 -> 1 with tilt settle */}
          <div className="lg:col-span-6 relative h-[255px] sm:h-[380px] lg:h-[440px] flex items-center justify-center">
            {CAPABILITIES.map((cap, idx) => {
              const isActive = idx === activeIdx;
              const offset = idx - activeIdx;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => {
                    if (isActive) onSelectProject(CHAPTER_PROJECTS[idx]);
                    else scrollToChapter(idx);
                  }}
                  data-cursor={isActive ? 'VIEW' : 'NEXT'}
                  style={
                    isActive
                      ? {
                          opacity: cardV,
                          transform: `translate3d(${(1 - cardV) * 68}px, ${(1 - cardV) * 56}px, 0) rotate(${(1 - cardV) * 6}deg) scale(${0.86 + cardV * 0.14})`,
                          zIndex: 20,
                          pointerEvents: cardV > 0.3 ? 'auto' : 'none',
                          willChange: 'transform, opacity',
                        }
                      : {
                          opacity: 0,
                          transform: `translate3d(0, ${offset * 120}px, 0) scale(0.85)`,
                          zIndex: 5,
                          pointerEvents: 'none',
                        }
                  }
                  className="absolute inset-x-0 mx-auto w-full max-w-[600px] flex flex-col rounded-2xl border-[4px] border-[#FDFAE9] bg-[#0F121D] shadow-[0_32px_90px_rgba(0,0,0,0.6)] overflow-hidden text-left"
                >
                  <div className="aspect-[16/10] w-full">
                    <ProjectMockup artwork={CHAPTER_ARTWORKS[idx]} />
                  </div>
                  <div className="flex items-center justify-between px-4 py-2.5 bg-[#0A0812] border-t border-white/10 font-mono text-[10px] uppercase tracking-wider text-white/75">
                    <span>{cap.tag}</span>
                    <span className="text-[#FFC308] font-bold">Open Case Study ↗</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right-Edge Vertical Dot -> Pill Chapter Indicator */}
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
                      style={{ height: `${Math.max(8, p * 100)}%` }}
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
