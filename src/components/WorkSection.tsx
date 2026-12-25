import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Play, Pause } from 'lucide-react';
import { PROJECTS, Project, ProjectCategory } from '../data/portfolio';
import { ProjectMockup } from './ProjectMockup';
import { ScrollFadeItem, WaveDivider } from './ScrollChoreo';
import { CartoonBuddy, CartoonCloud, CartoonStar } from './CartoonAccents';

interface WorkSectionProps {
  activeCategory: ProjectCategory;
  onCategoryChange: (cat: ProjectCategory) => void;
  onSelectProject: (project: Project) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Featured',
  'AI & ML',
  'Web & Full-Stack',
  'Cybersecurity',
  'Games',
];

/**
 * Supercharged Live-Playing Video Reel Container:
 * - Plays continuously while in viewport (Ken Burns motion + subtle scan sweep + 3-color bar)
 * - Smooth 3D pointer-tilt interaction on hover
 * - Bidirectional left/right staggered scroll entrance & exit
 * - Zero overlap on mockup badges (clean bezel bar underneath!)
 */
const ReelProjectCard: React.FC<{
  project: Project;
  onSelect: (project: Project) => void;
  index: number;
}> = ({ project, onSelect, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { amount: 0.22 });
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const isPlaying = inView && !paused;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -y * 7, ry: x * 8 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <ScrollFadeItem
      direction={index % 2 === 0 ? 'left' : 'right'}
      xOffset={62}
      yOffset={46}
      stagger={index % 2 === 0 ? 0 : 0.1}
      rotate={index % 2 === 0 ? -2.2 : 2.2}
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        whileHover={{ y: -8, scale: 1.015 }}
        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
        style={{ transformPerspective: 1000, transformStyle: 'preserve-3d' }}
        className="group relative flex flex-col rounded-[28px] border-[4px] border-[#22005B] bg-[#16003A] text-[#FDFAE9] shadow-[10px_10px_0_#22005B] hover:shadow-[14px_14px_0_#FFC308] transition-shadow overflow-hidden"
      >
        {/* Cream-framed live-playing video reel viewport */}
        <div className="p-2.5 sm:p-3 bg-[#FDFAE9] border-b-[4px] border-[#22005B]">
          <button
            type="button"
            onClick={() => onSelect(project)}
            data-cursor="WATCH"
            className="relative block aspect-[16/11] sm:aspect-[16/10] w-full rounded-[16px] overflow-hidden bg-[#0A0028] text-left focus:outline-none"
          >
            <div
              className={`h-full w-full ${isPlaying ? 'reel-live-play' : ''}`}
              style={{ animationDelay: `${index * -1.4}s` }}
            >
              <ProjectMockup artwork={project.artwork} />
            </div>

            {/* Subtle live cinema light sheen sweeping across playing reel */}
            {isPlaying && (
              <motion.div
                aria-hidden="true"
                animate={{ x: ['-120%', '220%'] }}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  repeatDelay: 1.8,
                  ease: 'easeInOut',
                  delay: (index % 3) * 0.7,
                }}
                className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent"
              />
            )}

            {/* Continuous Reel Playback Timeline Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-[#0A0028]/75 overflow-hidden">
              <div
                className={`h-full w-full origin-left bg-gradient-to-r from-[#6A00FE] via-[#FFABFC] to-[#FFC308] ${
                  isPlaying ? 'animate-reel-bar' : 'scale-x-0'
                }`}
                style={{ animationDelay: `${index * -0.9}s` }}
              />
            </div>
          </button>

          {/* Clean Bezel Control Bar — zero overlap with mockup badges */}
          <div className="mt-2.5 flex items-center justify-between px-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#22005B] px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-[#FFC308]">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isPlaying ? 'bg-[#53E6D3] animate-pulse' : 'bg-white/40'
                }`}
              />
              {isPlaying ? 'Playing Reel' : 'Paused'}
            </span>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play reel motion' : 'Pause reel motion'}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#6A00FE] hover:bg-[#22005B] text-[#FDFAE9] px-3 py-1 font-mono text-[9px] font-bold uppercase tracking-wider transition-colors"
            >
              {paused ? (
                <>
                  <Play className="h-3 w-3 fill-current" /> Play
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3" /> Pause
                </>
              )}
            </button>
          </div>
        </div>

        {/* Bold Card Meta & Copy */}
        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span
                className="rounded-full px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider border-2 border-[#22005B]"
                style={{
                  backgroundColor: project.accent === '#5B21FF' ? '#6A00FE' : project.accent,
                  color: project.accent === '#5B21FF' ? '#FFFFFF' : '#22005B',
                }}
              >
                {project.badge.replace(/^[^\w]+/, '').trim()}
              </span>
              <span className="font-mono text-xs font-bold text-[#FFC308]">{project.year}</span>
            </div>

            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#FDFAE9] group-hover:text-[#FFC308] transition-colors leading-none">
                <button
                  type="button"
                  onClick={() => onSelect(project)}
                  data-cursor="WATCH"
                  className="text-left"
                >
                  {project.title}
                </button>
              </h3>
              <button
                type="button"
                onClick={() => onSelect(project)}
                data-cursor="WATCH"
                aria-label={`Open ${project.title} case study`}
                className="shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFC308] text-[#22005B] border-2 border-[#22005B] group-hover:rotate-12 group-hover:scale-110 transition-transform"
              >
                <ArrowUpRight className="h-5 w-5 stroke-[2.5]" />
              </button>
            </div>

            <p className="mt-2.5 text-sm sm:text-base text-[#EAEAEA]/85 leading-relaxed">
              {project.tagline}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg bg-white/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#FDFAE9]"
                >
                  {tech}
                </span>
              ))}
              {project.stack.length > 4 && (
                <span className="rounded-lg bg-white/5 px-2 py-1 font-mono text-[10px] text-[#FFABFC]">
                  +{project.stack.length - 4}
                </span>
              )}
            </div>

            <div className="flex items-center gap-4">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#FDFAE9]/80 hover:text-[#FFC308] transition-colors"
              >
                <Github className="h-4 w-4" /> Code
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#53E6D3] hover:text-[#FFC308] transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Live
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    </ScrollFadeItem>
  );
};

export const WorkSection: React.FC<WorkSectionProps> = ({
  activeCategory,
  onCategoryChange,
  onSelectProject,
}) => {
  const [showAll, setShowAll] = useState(false);

  const categoryMatches =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeCategory));

  // Default to the 4 featured flagship builds when on "All", expandable via "See All"
  const filtered =
    activeCategory === 'All' && !showAll
      ? PROJECTS.filter((p) => p.featured).slice(0, 4)
      : categoryMatches;

  const filmStrip = ['SHIPPED LIVE', 'PLAYING REELS', 'REAL CODE', 'AI & WEB', 'PENTESTING'];

  return (
    <section
      id="work"
      className="relative bg-[#6A00FE] text-[#FDFAE9] overflow-x-clip"
    >
      <WaveDivider topColor="#261066" bottomColor="#6A00FE" />

      {/* Background drifting playful cartoon elements (clear of ticker bar) */}
      <CartoonCloud color="#FDFAE9" width={132} className="hidden lg:block absolute top-16 right-12 opacity-20" />
      <CartoonStar color="#FFC308" size={56} className="hidden lg:block absolute bottom-32 right-10 opacity-90" />

      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 py-20 sm:py-28 dot-grid-violet relative z-10">
        {/* Subtle scrolling filmstrip banner above headline */}
        <div className="mb-8 overflow-hidden rounded-full border-2 border-[#22005B] bg-[#22005B]/75 py-2 select-none">
          <div className="marquee-track flex w-max items-center gap-8 animate-marquee">
            {[...filmStrip, ...filmStrip, ...filmStrip].map((t, i) => (
              <span
                key={i}
                className="flex items-center gap-8 font-mono text-xs font-extrabold uppercase tracking-[0.22em] text-[#53E6D3]"
              >
                <span>{t}</span>
                <span className="text-[#FFC308]">✦</span>
              </span>
            ))}
          </div>
        </div>

        <ScrollFadeItem direction="up" yOffset={40}>
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-7 mb-14">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FFC308] px-4 py-1.5 font-mono text-xs font-extrabold uppercase tracking-widest text-[#22005B] border-2 border-[#22005B] shadow-chunky-sm">
                  <span className="h-2 w-2 rounded-full bg-[#6A00FE] animate-pulse" />
                  Live Project Reels · {PROJECTS.length} Builds
                </span>
                <CartoonBuddy color="#53E6D3" accent="#FFC308" size={58} tilt={-8} className="hidden sm:block" />
              </div>

              <h2 className="font-display text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight leading-[0.86]">
                Projects that{' '}
                <span className="text-[#FFC308]">deliver.</span>
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#FDFAE9]/90 max-w-xl">
                Hover to tilt in 3D, pause any live reel, or click to step into the full technical
                breakdown.
              </p>
            </div>

            {/* Clean Single-Row Filter Pill Bar on Desktop (zero orphan Games wrap!) */}
            <div className="flex flex-wrap lg:flex-nowrap items-center gap-1 rounded-2xl lg:rounded-full bg-[#22005B]/55 p-1.5 border-2 border-[#22005B] w-fit max-w-full shrink-0">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <motion.button
                    key={cat}
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onCategoryChange(cat)}
                    className={`rounded-full px-3.5 py-2 font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-200 border-2 ${
                      active
                        ? 'bg-[#FFC308] text-[#22005B] border-[#22005B] shadow-[2px_2px_0_#22005B]'
                        : 'bg-transparent border-transparent text-[#FDFAE9] hover:text-[#FFC308] hover:bg-white/10'
                    }`}
                  >
                    {cat}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </ScrollFadeItem>

        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              >
                <ReelProjectCard
                  project={project}
                  index={idx}
                  onSelect={onSelectProject}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* See All / Show Featured Only Button */}
        {activeCategory === 'All' && (
          <div className="mt-12 sm:mt-16 flex justify-center">
            <motion.button
              type="button"
              onClick={() => setShowAll((s) => !s)}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              data-cursor={showAll ? 'LESS' : 'ALL'}
              className="inline-flex items-center gap-3 rounded-full bg-[#FFC308] hover:bg-[#FDFAE9] text-[#22005B] px-8 py-4 font-display text-2xl font-black uppercase tracking-wider border-[4px] border-[#22005B] shadow-chunky transition-colors"
            >
              <span>{showAll ? 'Show Featured 4 ↑' : `See All ${PROJECTS.length} Projects →`}</span>
            </motion.button>
          </div>
        )}
      </div>

      <WaveDivider topColor="#6A00FE" bottomColor="#FFABFC" />
    </section>
  );
};
