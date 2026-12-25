import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, MotionValue } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCE_AND_EDUCATION, PROFILE, SKILL_GROUPS } from '../data/portfolio';
import { FloatingClover } from './ScrollChoreo';
import { CartoonBuddy, CartoonStar } from './CartoonAccents';

export function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return isDesktop;
}

interface SlotProps {
  progress: MotionValue<number>;
  range: [number, number];
  fromX?: number;
  fromY?: number;
  rotate?: number;
  className?: string;
  children: React.ReactNode;
}

export const SeqSlot: React.FC<SlotProps> = ({
  progress,
  range: [start, end],
  fromX = 0,
  fromY = 48,
  rotate = 0,
  className = '',
  children,
}) => {
  const isDesktop = useIsDesktop();
  const opacity = useTransform(progress, [start, end, 0.93, 1], [0, 1, 1, 0]);
  const x = useTransform(progress, [start, end], [fromX, 0]);
  const y = useTransform(progress, [start, end, 0.93, 1], [fromY, 0, 0, -24]);
  const scale = useTransform(progress, [start, end], [0.92, 1]);
  const rot = useTransform(progress, [start, end], [rotate, 0]);

  if (!isDesktop) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      style={{ opacity, x, y, scale, rotate: rot, willChange: 'transform, opacity' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const SeqProgressBar: React.FC<{ progress: MotionValue<number>; dark?: boolean }> = ({
  progress,
  dark = false,
}) => {
  const scaleX = useTransform(progress, [0, 0.9], [0, 1]);
  return (
    <div className="mt-8 mx-auto max-w-xs">
      <div
        className={`h-1.5 w-full rounded-full overflow-hidden ${
          dark ? 'bg-white/20' : 'bg-[#22005B]/15'
        }`}
      >
        <motion.div
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="h-full w-full rounded-full bg-gradient-to-r from-[#6A00FE] via-[#FFABFC] to-[#FFC308]"
        />
      </div>
      <p
        className={`mt-2 text-center font-mono text-[10px] font-bold uppercase tracking-[0.2em] ${
          dark ? 'text-white/60' : 'text-[#22005B]/55'
        }`}
      >
        Keep scrolling to assemble
      </p>
    </div>
  );
};

/** 1. BIO & PORTRAIT STICKY SEQUENCE */
export const BioSequence: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 });

  return (
    <div ref={ref} style={{ position: 'relative' }} className="relative py-20 lg:py-0 lg:h-[230vh]">
      <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center lg:pt-20 lg:pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <SeqSlot progress={smooth} range={[0.04, 0.16]} fromY={24}>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#22005B] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFC308]">
                About · {PROFILE.location}
              </div>
            </SeqSlot>

            <SeqSlot progress={smooth} range={[0.14, 0.28]} fromX={-60} fromY={20}>
              <h2 className="mt-3 font-display text-4xl sm:text-6xl lg:text-[4.4rem] font-black uppercase tracking-tight leading-[0.9] text-[#22005B]">
                Building with curiosity{' '}
                <span className="whitespace-nowrap inline-flex items-center gap-2.5 text-[#6A00FE]">
                  <span>&amp; purpose.</span>
                  <FloatingClover color="#6A00FE" dotColor="#FFC308" size={42} className="hidden sm:inline-block" />
                </span>
              </h2>
            </SeqSlot>

            <SeqSlot progress={smooth} range={[0.26, 0.4]} fromY={32}>
              <p className="mt-5 text-base sm:text-lg text-[#22005B]/85 leading-relaxed max-w-2xl font-medium">
                {PROFILE.bio}
              </p>
            </SeqSlot>

            <SeqSlot progress={smooth} range={[0.36, 0.48]} fromX={-40} fromY={18}>
              <div className="mt-6 flex flex-wrap gap-6">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="OPEN"
                  className="studio-underline !inline-flex items-center gap-1.5 whitespace-nowrap font-display text-xl font-black uppercase text-[#22005B]"
                >
                  LinkedIn <ArrowUpRight className="h-4 w-4 text-[#6A00FE] shrink-0" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="OPEN"
                  className="studio-underline !inline-flex items-center gap-1.5 whitespace-nowrap font-display text-xl font-black uppercase text-[#22005B]"
                >
                  GitHub <ArrowUpRight className="h-4 w-4 text-[#6A00FE] shrink-0" />
                </a>
                <a
                  href={PROFILE.neopailaLive}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="LIVE"
                  className="studio-underline !inline-flex items-center gap-1.5 whitespace-nowrap font-display text-xl font-black uppercase text-[#22005B]"
                >
                  NeoPaila Live <ArrowUpRight className="h-4 w-4 text-[#6A00FE] shrink-0" />
                </a>
              </div>
            </SeqSlot>

            <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { n: '27', l: 'Public Repos', bg: '#FFC308', fg: '#22005B' },
                { n: '1st', l: 'NCIT ’26 Pitch', bg: '#6A00FE', fg: '#FDFAE9' },
                { n: '01', l: 'Research Paper', bg: '#53E6D3', fg: '#22005B' },
                { n: 'SEC', l: 'Pentester Path', bg: '#FDFAE9', fg: '#22005B' },
              ].map((s, idx) => (
                <SeqSlot
                  key={s.l}
                  progress={smooth}
                  range={[0.46 + idx * 0.06, 0.58 + idx * 0.06]}
                  fromY={38}
                  rotate={idx % 2 === 0 ? -3 : 3}
                >
                  <div
                    className="rounded-2xl border-[3px] border-[#22005B] p-3.5 shadow-chunky-sm"
                    style={{ backgroundColor: s.bg, color: s.fg }}
                  >
                    <div className="font-display text-3xl font-black leading-none">{s.n}</div>
                    <div className="mt-1 font-mono text-[9px] font-bold uppercase tracking-wider opacity-90">
                      {s.l}
                    </div>
                  </div>
                </SeqSlot>
              ))}
            </div>
          </div>

          {/* Right Avatar Card — visible on mobile too! */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end mt-6 lg:mt-0">
            <SeqSlot progress={smooth} range={[0.22, 0.44]} fromX={72} fromY={30} rotate={4}>
              <div className="relative w-full max-w-[340px] rounded-3xl border-[4px] border-[#22005B] bg-[#6A00FE] p-4 shadow-[10px_10px_0_#22005B] text-[#FDFAE9]">
                <CartoonStar color="#FFC308" size={50} className="absolute -top-6 -right-6 z-20" />
                <CartoonBuddy color="#53E6D3" accent="#FFC308" size={64} tilt={-10} className="absolute -top-11 -left-4 z-20" />
                <div className="overflow-hidden rounded-2xl border-[3px] border-[#22005B] aspect-square bg-[#FFC308]">
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="mt-3.5 flex items-center justify-between px-1">
                  <div>
                    <div className="font-display text-2xl font-black uppercase text-[#FDFAE9] leading-none">
                      {PROFILE.name}
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-[#FFC308] font-bold">
                      {PROFILE.coords}
                    </div>
                  </div>
                  <span className="rounded-full bg-[#53E6D3] px-3 py-1 font-mono text-[10px] font-extrabold text-[#22005B] border-2 border-[#22005B]">
                    {PROFILE.handle}
                  </span>
                </div>
              </div>
            </SeqSlot>
          </div>
        </div>
        <SeqProgressBar progress={smooth} />
      </div>
    </div>
  );
};

/** 2. EXPERIENCE & EDUCATION STICKY SEQUENCE */
export const ExperienceSequence: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 });

  return (
    <div ref={ref} style={{ position: 'relative' }} className="relative py-20 lg:py-0 lg:h-[240vh]">
      <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center lg:pt-20 lg:pb-6">
        <SeqSlot progress={smooth} range={[0.04, 0.16]} fromX={-50} fromY={24}>
          <h3 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight leading-none text-[#22005B] mb-8">
            Experience &amp; <span className="text-[#6A00FE]">Education</span>
          </h3>
        </SeqSlot>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {EXPERIENCE_AND_EDUCATION.map((item, idx) => (
            <SeqSlot
              key={item.id}
              progress={smooth}
              range={[0.14 + idx * 0.14, 0.28 + idx * 0.14]}
              fromX={idx % 2 === 0 ? -64 : 64}
              fromY={26}
              rotate={idx % 2 === 0 ? -2 : 2}
            >
              <div className="h-full rounded-[24px] border-[4px] border-[#22005B] bg-[#FDFAE9] p-5 shadow-chunky-sm text-[#22005B]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase border-2 border-[#22005B]"
                    style={{
                      backgroundColor: item.accent === '#5B21FF' ? '#6A00FE' : item.accent,
                      color: item.accent === '#5B21FF' ? '#FFFFFF' : '#22005B',
                    }}
                  >
                    {item.type}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-[#22005B]/70">
                    {item.period}
                  </span>
                </div>
                <h4 className="font-display text-2xl sm:text-3xl font-black uppercase leading-none">
                  {item.role}
                </h4>
                <p className="mt-1 text-xs sm:text-sm font-bold text-[#6A00FE]">
                  {item.org} · <span className="text-[#22005B]/60">{item.location}</span>
                </p>
                <p className="mt-2.5 text-xs sm:text-sm text-[#22005B]/80 leading-relaxed">
                  {item.bullets[0]}
                </p>
              </div>
            </SeqSlot>
          ))}
        </div>

        <SeqProgressBar progress={smooth} />
      </div>
    </div>
  );
};

/** 3. TECHNICAL STACK STICKY SEQUENCE */
export const SkillsSequence: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 });

  const accents = ['#FFC308', '#6A00FE', '#53E6D3', '#FDFAE9'];
  const fgs = ['#22005B', '#FDFAE9', '#22005B', '#22005B'];

  return (
    <div ref={ref} style={{ position: 'relative' }} className="relative py-20 lg:py-0 lg:h-[220vh]">
      <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center lg:pt-20 lg:pb-6">
        <SeqSlot progress={smooth} range={[0.04, 0.16]} fromY={28}>
          <div className="mb-8 flex items-end justify-between gap-4">
            <h3 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight leading-none text-[#22005B]">
              Technical <span className="text-[#6A00FE]">Stack</span>
            </h3>
            <span className="hidden sm:inline-block font-mono text-xs font-bold uppercase tracking-widest text-[#22005B]/70">
              Tools &amp; Languages
            </span>
          </div>
        </SeqSlot>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SKILL_GROUPS.map((group, idx) => (
            <SeqSlot
              key={group.label}
              progress={smooth}
              range={[0.16 + idx * 0.14, 0.3 + idx * 0.14]}
              fromX={idx % 2 === 0 ? -64 : 64}
              fromY={30}
              rotate={idx % 2 === 0 ? -2.2 : 2.2}
            >
              <div className="h-full rounded-[26px] border-[4px] border-[#22005B] bg-[#22005B] p-6 text-[#FDFAE9] shadow-chunky-sm">
                <div
                  className="mb-4 inline-block rounded-full px-3.5 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider"
                  style={{ backgroundColor: accents[idx], color: fgs[idx] }}
                >
                  {group.label}
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-xl border-2 border-[#22005B] px-3 py-1.5 font-mono text-xs font-bold"
                      style={{ backgroundColor: accents[idx], color: fgs[idx] }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </SeqSlot>
          ))}
        </div>

        <SeqProgressBar progress={smooth} />
      </div>
    </div>
  );
};
