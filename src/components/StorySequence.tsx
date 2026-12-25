import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, MotionValue } from 'framer-motion';
import { Flame, Globe, ShieldAlert } from 'lucide-react';
import { FloatingClover } from './ScrollChoreo';
import { CartoonBuddy, CartoonCloud } from './CartoonAccents';
import { useIsDesktop } from './AboutSequences';

interface SceneSlotProps {
  progress: MotionValue<number>;
  range: [number, number];
  fromX?: number;
  fromY?: number;
  rotate?: number;
  className?: string;
  children: React.ReactNode;
}

const SceneSlot: React.FC<SceneSlotProps> = ({
  progress,
  range: [start, end],
  fromX = 0,
  fromY = 48,
  rotate = 0,
  className = '',
  children,
}) => {
  const isDesktop = useIsDesktop();
  const opacity = useTransform(progress, [start, end, 0.94, 1], [0, 1, 1, 0]);
  const x = useTransform(progress, [start, end], [fromX, 0]);
  const y = useTransform(progress, [start, end, 0.94, 1], [fromY, 0, 0, -24]);
  const scale = useTransform(progress, [start, end], [0.9, 1]);
  const rot = useTransform(progress, [start, end], [rotate, 0]);

  if (!isDesktop) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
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

/**
 * Apple / Rove-style "BLANK CANVAS -> ITEMS FILLING IN ONE BY ONE" sticky scene:
 * As you enter on warm cream #FDFAE9, the screen starts completely calm and blank.
 * Each scroll notch brings in one new piece sequentially (badge -> line 1 -> line 2
 * -> 3 focus cards from left, bottom, and right), holds cleanly, then fades out!
 */
export const StorySequence: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });

  const barScale = useTransform(smooth, [0, 0.9], [0, 1]);

  return (
    <section
      id="story-seq"
      ref={ref}
      style={{ position: 'relative' }}
      className="relative py-20 lg:py-0 lg:h-[240vh] bg-[#FDFAE9] text-[#22005B]"
    >
      <div className="lg:sticky lg:top-0 lg:h-screen w-full overflow-hidden flex flex-col justify-center lg:pt-20 lg:pb-8 px-5 sm:px-10 dot-grid-cream">
        <div className="mx-auto max-w-[1280px] w-full">
          {/* 1. Eyebrow pill enters first from blank canvas */}
          <SceneSlot progress={smooth} range={[0.04, 0.16]} fromY={24} className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#22005B] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFC308]">
              How I Build · Kathmandu
            </span>
          </SceneSlot>

          {/* 2. Giant Headline Line 1 */}
          <div className="mt-5 text-center">
            <SceneSlot progress={smooth} range={[0.14, 0.28]} fromX={-64} fromY={20}>
              <h2 className="font-display text-4xl sm:text-7xl lg:text-[6.2rem] font-black uppercase tracking-tight leading-[0.88] text-[#22005B]">
                I build real tools.
              </h2>
            </SceneSlot>

            {/* 3. Giant Headline Line 2 */}
            <SceneSlot progress={smooth} range={[0.25, 0.4]} fromX={64} fromY={20}>
              <div className="mt-1 flex items-center justify-center gap-3 font-display text-4xl sm:text-7xl lg:text-[6.2rem] font-black uppercase tracking-tight leading-[0.88] text-[#6A00FE]">
                <span>Break &amp; secure them.</span>
                <FloatingClover color="#FFC308" dotColor="#6A00FE" size={54} className="hidden sm:inline-block" />
              </div>
            </SceneSlot>
          </div>

          {/* 4, 5, 6. Three Pillar Cards assembling one by one from LEFT, BOTTOM, RIGHT */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            <SceneSlot progress={smooth} range={[0.38, 0.54]} fromX={-70} fromY={30} rotate={-3}>
              <div className="h-full rounded-3xl border-[4px] border-[#22005B] bg-[#FFC308] p-6 shadow-chunky text-[#22005B]">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#22005B] text-[#FFC308]">
                  <Flame className="h-6 w-6" />
                </div>
                <div className="font-mono text-[10px] font-extrabold uppercase tracking-widest opacity-80">
                  01 · AI &amp; ML
                </div>
                <h3 className="mt-1 font-display text-3xl font-black uppercase leading-none">
                  Smart Systems
                </h3>
                <p className="mt-2.5 text-sm font-medium leading-relaxed">
                  Wildfire early-warning, heart risk XGBoost, chest X-ray CNNs, and offline ASL recognition.
                </p>
              </div>
            </SceneSlot>

            <SceneSlot progress={smooth} range={[0.5, 0.66]} fromX={0} fromY={72}>
              <div className="h-full rounded-3xl border-[4px] border-[#22005B] bg-[#6A00FE] p-6 shadow-chunky text-[#FDFAE9]">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFC308] text-[#22005B]">
                  <Globe className="h-6 w-6" />
                </div>
                <div className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#FFABFC]">
                  02 · Full-Stack Web
                </div>
                <h3 className="mt-1 font-display text-3xl font-black uppercase leading-none">
                  Shipped Products
                </h3>
                <p className="mt-2.5 text-sm text-[#FDFAE9]/90 leading-relaxed">
                  Live cultural storytelling at NeoPaila, React + FastAPI apps, and cross-platform student hubs.
                </p>
              </div>
            </SceneSlot>

            <SceneSlot progress={smooth} range={[0.62, 0.78]} fromX={70} fromY={30} rotate={3}>
              <div className="h-full rounded-3xl border-[4px] border-[#22005B] bg-[#53E6D3] p-6 shadow-chunky text-[#22005B]">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#22005B] text-[#53E6D3]">
                  <ShieldAlert className="h-6 w-6" />
                </div>
                <div className="font-mono text-[10px] font-extrabold uppercase tracking-widest opacity-80">
                  03 · Security
                </div>
                <h3 className="mt-1 font-display text-3xl font-black uppercase leading-none">
                  Aspiring Pentester
                </h3>
                <p className="mt-2.5 text-sm font-medium leading-relaxed">
                  Hands-on cybersecurity learner exploring offensive security, vulnerabilities, and hardened web apps.
                </p>
              </div>
            </SceneSlot>
          </div>

          {/* Bottom live scroll assembly progress meter flanked by cute cartoon buddies */}
          <div className="mt-10 sm:mt-12 flex items-end justify-center gap-5 sm:gap-8">
            <CartoonBuddy color="#6A00FE" accent="#FFC308" size={72} tilt={-8} className="hidden sm:block" />
            <div className="w-full max-w-xs pb-2">
              <div className="h-2 w-full rounded-full bg-[#22005B]/15 border-2 border-[#22005B]/30 overflow-hidden">
                <motion.div
                  style={{ scaleX: barScale, transformOrigin: '0% 50%' }}
                  className="h-full w-full rounded-full bg-gradient-to-r from-[#6A00FE] via-[#FFABFC] to-[#FFC308]"
                />
              </div>
              <p className="mt-2 text-center font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#22005B]/65">
                Keep scrolling to assemble
              </p>
            </div>
            <CartoonBuddy color="#FFABFC" accent="#53E6D3" size={68} tilt={8} className="hidden sm:block" />
          </div>
          <CartoonCloud color="#FFFFFF" width={104} className="hidden lg:block absolute top-24 left-10 opacity-90" />
        </div>
      </div>
    </section>
  );
};
