import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PROFILE, PROJECTS, Project } from '../data/portfolio';
import { ProjectMockup } from './ProjectMockup';
import { CartoonBuddy, CartoonStar, CartoonCloud } from './CartoonAccents';

interface HeroBentoMorphProps {
  onSelectProject: (project: Project) => void;
  onSeeAllWork: () => void;
}

const ROTATING_WORDS = ['ship.', 'protect.', 'scale.', 'matter.'];

/**
 * Refined Rove Beyond-inspired sticky Hero -> Selected Work Bento morph:
 * Full-bleed midnight obsidian & luminous violet opening smoothly shrinks via
 * clip-path into the center showcase slot of a crisp cream #FAF9F5 bento grid
 * featuring REAL HTML/CSS UI mockups (zero cartoon SVGs!).
 */
export const HeroBentoMorph: React.FC<HeroBentoMorphProps> = ({
  onSelectProject,
  onSeeAllWork,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [wordIdx, setWordIdx] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setWordIdx((i) => (i + 1) % ROTATING_WORDS.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.38,
  });

  const heroClip = useTransform(
    smoothProgress,
    [0, 0.72],
    [
      'inset(0% 0% 0% 0% round 0px)',
      isDesktop
        ? 'inset(20% 35% 11% 35% round 18px)'
        : 'inset(18% 6% 12% 6% round 18px)',
    ]
  );

  const heroContentOpacity = useTransform(smoothProgress, [0, 0.24], [1, 0]);
  const heroContentY = useTransform(smoothProgress, [0, 0.24], [0, -28]);
  const centerCardOpacity = useTransform(smoothProgress, [0.34, 0.58], [0, 1]);
  const centerCardPointer = useTransform(smoothProgress, (v) => (v > 0.42 ? 'auto' : 'none'));
  const heroContentPointer = useTransform(smoothProgress, (v) => (v > 0.35 ? 'none' : 'auto'));

  const leftX = useTransform(smoothProgress, [0.12, 0.72], [-220, 0]);
  const rightX = useTransform(smoothProgress, [0.12, 0.72], [220, 0]);
  const bentoOpacity = useTransform(smoothProgress, [0.08, 0.52, 0.9, 1], [0, 1, 1, 0.22]);
  const bentoPointer = useTransform(smoothProgress, (v) => (v > 0.25 ? 'auto' : 'none'));
  const headingX = useTransform(smoothProgress, [0.15, 0.7], [140, 0]);

  const [fireguard, neopaila, kyber, healthguard, asl] = PROJECTS;

  return (
    <section
      id="hero"
      ref={containerRef}
      style={{ position: 'relative' }}
      className="relative h-screen lg:h-[215vh] bg-[#FDFAE9]"
    >
      <div
        id="featured-work"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setMouse({
            x: (e.clientX - r.left) / r.width - 0.5,
            y: (e.clientY - r.top) / r.height - 0.5,
          });
        }}
        className="sticky top-0 h-screen w-full overflow-hidden bg-[#FDFAE9] dot-grid-cream"
      >
        {/* LAYER 1: Cream Gallery Bento Grid Revealed Beneath Morphing Hero */}
          <motion.div
            style={{
              opacity: bentoOpacity,
              pointerEvents: bentoPointer,
            }}
            className="absolute inset-0 z-10 mx-auto max-w-[1400px] px-4 sm:px-8 pt-24 pb-8 flex flex-col justify-between"
          >
          <motion.div style={{ x: headingX }} className="flex items-end justify-between gap-4">
            <h2 className="font-display text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-[#0E0B16] leading-none">
              Featured <span className="font-serif italic font-normal text-[#5B21FF]">Work</span>
            </h2>
            <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-[#6E6A7C]">
              Scroll to explore ↓
            </span>
          </motion.div>

          <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-5 h-[62vh] items-stretch">
            {/* Left Pair */}
            <motion.div
              style={{ x: leftX }}
              className="hidden lg:flex lg:col-span-4 flex-col gap-5 pointer-events-auto"
            >
              {[neopaila, kyber].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectProject(p)}
                  data-cursor="VIEW"
                  className="group flex-1 flex flex-col rounded-2xl overflow-hidden border border-[#0E0B16]/12 bg-white shadow-[0_12px_40px_rgba(14,11,22,0.08)] hover:shadow-[0_18px_50px_rgba(91,33,255,0.16)] transition-shadow text-left"
                >
                  <div className="flex-1 w-full overflow-hidden">
                    <ProjectMockup artwork={p.artwork} compact />
                  </div>
                  <div className="shrink-0 flex items-center justify-between px-4 py-2.5 bg-white border-t border-[#0E0B16]/8">
                    <span className="font-display text-sm font-semibold text-[#0E0B16]">
                      {p.title}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#5B21FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </button>
              ))}
            </motion.div>

            {/* Open center slot for morphed hero */}
            <div className="hidden lg:block lg:col-span-4" />

            {/* Right Pair */}
            <motion.div
              style={{ x: rightX }}
              className="hidden lg:flex lg:col-span-4 flex-col gap-5 pointer-events-auto"
            >
              {[healthguard, asl].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectProject(p)}
                  data-cursor="VIEW"
                  className="group flex-1 flex flex-col rounded-2xl overflow-hidden border border-[#0E0B16]/12 bg-white shadow-[0_12px_40px_rgba(14,11,22,0.08)] hover:shadow-[0_18px_50px_rgba(91,33,255,0.16)] transition-shadow text-left"
                >
                  <div className="flex-1 w-full overflow-hidden">
                    <ProjectMockup artwork={p.artwork} compact />
                  </div>
                  <div className="shrink-0 flex items-center justify-between px-4 py-2.5 bg-white border-t border-[#0E0B16]/8">
                    <span className="font-display text-sm font-semibold text-[#0E0B16]">
                      {p.title}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#5B21FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </button>
              ))}
            </motion.div>
          </div>

          <div className="flex items-center justify-between pointer-events-auto">
            <button
              type="button"
              onClick={onSeeAllWork}
              data-cursor="ALL"
              className="studio-underline font-display text-base sm:text-lg font-semibold text-[#0E0B16]"
            >
              View all 8 projects ↗
            </button>
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-wider text-[#6E6A7C]">
              AI/ML · Full-Stack · Cybersecurity &amp; Pentesting
            </span>
          </div>
        </motion.div>

        {/* LAYER 2: Full-Bleed Electric Violet Rove Hero */}
        <motion.div
          style={isDesktop ? { clipPath: heroClip } : undefined}
          className="absolute inset-0 z-20 bg-gradient-to-br from-[#22005B] via-[#6A00FE] to-[#4400A3] text-[#FDFAE9] overflow-hidden"
        >
          <div className="pointer-events-none absolute inset-0 dot-grid-violet opacity-60" />

          {/* Luminous playful ambient glows */}
          <motion.div
            aria-hidden="true"
            animate={{ x: [0, 45, -25, 0], y: [0, -30, 20, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-28 left-[10%] h-[540px] w-[540px] rounded-full bg-[#FFABFC]/40 blur-[110px]"
          />
          <motion.div
            aria-hidden="true"
            animate={{ x: [0, -40, 25, 0], y: [0, 25, -25, 0] }}
            transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -bottom-28 right-[8%] h-[480px] w-[480px] rounded-full bg-[#FFC308]/25 blur-[115px]"
          />

          {/* Subtle playful cartoon accents floating in hero sky */}
          <CartoonCloud color="#FDFAE9" width={118} className="hidden lg:block absolute top-24 right-[44%] opacity-85" />
          <CartoonStar color="#FFC308" size={56} className="hidden md:block absolute top-28 right-[5%] z-10" />

          {/* Main Hero Grid */}
          <motion.div
            style={
              isDesktop
                ? { opacity: heroContentOpacity, y: heroContentY, pointerEvents: heroContentPointer }
                : undefined
            }
            className="relative z-10 h-full mx-auto max-w-[1400px] px-5 sm:px-10 pt-20 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Left Editorial Headline */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] backdrop-blur-md px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white/80">
                <span className="h-2 w-2 rounded-full bg-[#2DD4BF] animate-pulse" />
                <span>NCIT Tech Fest ’26 Winner · Kathmandu</span>
              </div>

              <h1 className="mt-5 font-display text-[3.1rem] sm:text-7xl xl:text-[6.2rem] font-black uppercase tracking-tight leading-[0.88] text-[#FDFAE9]">
                <span className="sr-only">Rohan Timalsina — </span>
                Building systems that{' '}
                <span className="inline-block relative text-[#FFC308] min-w-[2.6em]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROTATING_WORDS[wordIdx]}
                      initial={{ y: 22, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -22, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-block"
                    >
                      {ROTATING_WORDS[wordIdx]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-white/70 max-w-xl leading-relaxed">
                {PROFILE.name} — Computer Science student, founder of{' '}
                <span className="text-white font-medium">NeoPaila</span>, and engineer working
                across AI/ML, full-stack web development, and{' '}
                <span className="text-white font-medium">cybersecurity</span> as an aspiring pentester.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onSeeAllWork}
                  data-cursor="WATCH"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFC308] hover:bg-[#FDFAE9] text-[#22005B] border-[3px] border-[#22005B] shadow-chunky-sm px-7 py-3.5 font-display text-xl font-black uppercase tracking-wide transition-all hover:-translate-y-0.5"
                >
                  <span>Explore Live Reels</span>
                  <ArrowDownRight className="h-5 w-5 stroke-[2.5]" />
                </button>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="OPEN"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-white/50 text-white/90 hover:text-white px-6 py-3.5 font-sans text-sm font-medium transition-colors"
                >
                  <span>GitHub ({PROFILE.handle})</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <CartoonBuddy color="#FFABFC" accent="#53E6D3" size={66} tilt={-6} className="hidden sm:block -my-2" />
              </div>

              <div className="mt-7 grid grid-cols-3 gap-4 pt-5 border-t border-white/10 max-w-md sm:max-w-none sm:flex sm:flex-wrap sm:items-center sm:gap-8">
                {[
                  { n: '27', l: 'Public Repos' },
                  { n: '1st', l: 'Best Pitch · NCIT ’26' },
                  { n: 'SEC', l: 'Aspiring Pentester' },
                ].map((s) => (
                  <div key={s.l}>
                    <div className="font-display text-2xl font-bold text-white">{s.n}</div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-white/45 mt-0.5">
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Floating Real FireGuard Command Center UI Mockup */}
            <div
              className="lg:col-span-6 relative hidden sm:block"
              style={{
                transform: `translate3d(${mouse.x * 16}px, ${mouse.y * 12}px, 0)`,
                transition: 'transform 0.2s ease-out',
              }}
            >
              <button
                type="button"
                onClick={() => onSelectProject(fireguard)}
                data-cursor="VIEW"
                className="group relative w-full text-left rounded-2xl border border-white/15 bg-[#0F121D] shadow-[0_32px_100px_rgba(91,33,255,0.28)] overflow-hidden transition-transform duration-500 hover:scale-[1.015]"
              >
                <div className="aspect-[16/10] w-full">
                  <ProjectMockup artwork="fireguard" />
                </div>
                <div className="flex items-center justify-between px-5 py-3 bg-[#110D1D] border-t border-white/10">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#F5B700]">
                      Featured Build · NCIT Tech Fest 2026
                    </div>
                    <div className="font-display text-base font-semibold text-white">
                      FireGuard Nexus — AI Wildfire Intelligence
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-white/60 group-hover:text-[#F5B700] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </button>
            </div>
          </motion.div>

          {/* Centered FireGuard Card crossfading inside morphed center bento slot */}
          <motion.button
            type="button"
            onClick={() => onSelectProject(fireguard)}
            data-cursor="VIEW"
            style={{ opacity: centerCardOpacity, pointerEvents: centerCardPointer }}
            className="hidden lg:flex absolute inset-0 z-30 items-center justify-center bg-[#090B12] text-left"
          >
            <div className="w-full h-full flex flex-col max-w-[440px] max-h-[520px] justify-center">
              <div className="flex-1 w-full overflow-hidden">
                <ProjectMockup artwork="fireguard" compact />
              </div>
              <div className="shrink-0 flex items-center justify-between px-4 py-2.5 bg-[#110D1D] border-t border-white/10">
                <div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-[#FBBF24]">
                    Best Pitch · NCIT ’26
                  </div>
                  <div className="font-display text-sm font-semibold text-white">
                    FireGuard Nexus
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#FBBF24]" />
              </div>
            </div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
