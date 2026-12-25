import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Trophy, FileText, Sparkles } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';
import { useIsDesktop } from './AboutSequences';

/**
 * Sticky "Blank Pink Canvas -> 3 Milestone Cards Filling In One By One" scene:
 * On entering #FFABFC, only the soft pink canvas shows. Each scroll step reveals
 * the heading, then card 1 (left), card 2 (bottom), card 3 (right), then gently
 * fades out into the Experience ledger below!
 */
export const MilestoneSequence: React.FC = () => {
  const isDesktop = useIsDesktop();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });

  const headOp = useTransform(smooth, [0.05, 0.2, 0.94, 1], [0, 1, 1, 0]);
  const headY = useTransform(smooth, [0.05, 0.2], [32, 0]);

  const card1Op = useTransform(smooth, [0.16, 0.32, 0.94, 1], [0, 1, 1, 0]);
  const card1X = useTransform(smooth, [0.16, 0.32], [-64, 0]);

  const card2Op = useTransform(smooth, [0.32, 0.48, 0.94, 1], [0, 1, 1, 0]);
  const card2Y = useTransform(smooth, [0.32, 0.48], [56, 0]);

  const card3Op = useTransform(smooth, [0.48, 0.64, 0.94, 1], [0, 1, 1, 0]);
  const card3X = useTransform(smooth, [0.48, 0.64], [64, 0]);

  const cardStyles = [
    { opacity: card1Op, x: card1X, y: 0 },
    { opacity: card2Op, x: 0, y: card2Y },
    { opacity: card3Op, x: card3X, y: 0 },
  ];

  const cardBgs = ['#FFC308', '#6A00FE', '#53E6D3'];
  const cardFgs = ['#22005B', '#FDFAE9', '#22005B'];

  return (
    <div ref={ref} style={{ position: 'relative' }} className="relative py-20 lg:py-0 lg:h-[220vh] -mx-5 sm:-mx-10 px-5 sm:px-10">
      <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center lg:pt-20 lg:pb-6">
        <motion.div
          style={isDesktop ? { opacity: headOp, y: headY } : undefined}
          className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <h3 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight leading-none text-[#22005B]">
            Recognition &amp; <span className="text-[#6A00FE]">Milestones</span>
          </h3>
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#22005B]/75">
            2025 — 2026
          </span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((a, idx) => (
            <motion.div
              key={a.title}
              style={
                isDesktop
                  ? {
                      opacity: cardStyles[idx].opacity,
                      x: cardStyles[idx].x,
                      y: cardStyles[idx].y,
                      willChange: 'transform, opacity',
                    }
                  : undefined
              }
              initial={!isDesktop ? { opacity: 0, y: 24 } : undefined}
              whileInView={!isDesktop ? { opacity: 1, y: 0 } : undefined}
              viewport={!isDesktop ? { once: true, amount: 0.15 } : undefined}
              transition={!isDesktop ? { duration: 0.45, delay: idx * 0.08 } : undefined}
              className="h-full rounded-[28px] border-[4px] border-[#22005B] bg-[#FDFAE9] p-6 sm:p-7 shadow-chunky text-[#22005B]"
            >
              <div className="flex items-center justify-between mb-5">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border-[3px] border-[#22005B]"
                  style={{ backgroundColor: cardBgs[idx], color: cardFgs[idx] }}
                >
                  {a.icon === 'trophy' && <Trophy className="h-6 w-6" />}
                  {a.icon === 'file' && <FileText className="h-6 w-6" />}
                  {a.icon === 'sparkles' && <Sparkles className="h-6 w-6" />}
                </span>
                <span className="font-mono text-xs font-extrabold uppercase tracking-wider rounded-full bg-[#22005B] text-[#FFC308] px-3 py-1">
                  {a.year}
                </span>
              </div>
              <h4 className="font-display text-3xl font-black uppercase leading-none">{a.title}</h4>
              <p className="mt-2 font-mono text-xs font-bold text-[#6A00FE] uppercase">{a.event}</p>
              <p className="mt-3 text-sm text-[#22005B]/85 leading-relaxed">{a.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
