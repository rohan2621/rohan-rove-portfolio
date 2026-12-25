import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export type RevealDirection = 'up' | 'down' | 'left' | 'right';

interface ScrollFadeItemProps {
  children: React.ReactNode;
  className?: string;
  yOffset?: number;
  xOffset?: number;
  direction?: RevealDirection;
  stagger?: number; // 0..0.18 shifts entrance window slightly later for one-by-one cascade!
  rotate?: number;
}

/**
 * Apple-smooth directional & staggered bidirectional scroll choreography wrapper:
 * Elements glide in ONE BY ONE from left, right, bottom, or top with subtle
 * rotation & scale — hold sharp in viewport — then gracefully drift & fade OUT
 * as you scroll past (reversing seamlessly when scrolling back up!).
 */
export const ScrollFadeItem: React.FC<ScrollFadeItemProps> = ({
  children,
  className = '',
  yOffset = 46,
  xOffset = 58,
  direction = 'up',
  stagger = 0,
  rotate = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 98%', 'end 4%'],
  });

  // Damped spring makes every directional entrance feel liquid-smooth like Apple.com
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 105,
    damping: 25,
    mass: 0.42,
  });

  const enterStart = Math.min(0.18, stagger);
  const enterEnd = Math.min(0.46, 0.28 + stagger);

  const initialX = direction === 'left' ? -xOffset : direction === 'right' ? xOffset : 0;
  const initialY = direction === 'up' ? yOffset : direction === 'down' ? -yOffset : 18;
  const exitX = direction === 'left' ? -xOffset * 0.45 : direction === 'right' ? xOffset * 0.45 : 0;
  const exitY = direction === 'up' ? -yOffset * 0.55 : direction === 'down' ? yOffset * 0.45 : -24;

  const opacity = useTransform(smoothProgress, [enterStart, enterEnd, 0.78, 1], [0, 1, 1, 0.08]);
  const x = useTransform(smoothProgress, [enterStart, enterEnd, 0.78, 1], [initialX, 0, 0, exitX]);
  const y = useTransform(smoothProgress, [enterStart, enterEnd, 0.78, 1], [initialY, 0, 0, exitY]);
  const scale = useTransform(smoothProgress, [enterStart, enterEnd, 0.78, 1], [0.93, 1, 1, 0.955]);
  const rot = useTransform(smoothProgress, [enterStart, enterEnd, 0.78, 1], [rotate, 0, 0, -rotate * 0.5]);

  return (
    <div ref={ref} style={{ position: 'relative' }} className={className}>
      <motion.div style={{ opacity, x, y, scale, rotate: rot, willChange: 'transform, opacity' }}>
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Apple-smooth top scroll progress hairline bar across the viewport.
 */
export const TopScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 z-[160] h-[4px] bg-gradient-to-r from-[#53E6D3] via-[#FFC308] to-[#FFABFC] pointer-events-none"
    />
  );
};

/**
 * Asymmetric scalloped SVG wave divider between vibrant Rove color bands.
 */
export const WaveDivider: React.FC<{
  topColor: string;
  bottomColor: string;
}> = ({ topColor, bottomColor }) => (
  <div
    className="relative w-full overflow-hidden leading-none -mt-px -mb-px"
    style={{ backgroundColor: topColor }}
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      className="block w-full h-[46px] sm:h-[78px]"
    >
      <path
        d="M0,42 C210,104 390,0 620,54 C840,106 1040,10 1260,54 C1360,74 1410,58 1440,40 L1440,100 L0,100 Z"
        fill={bottomColor}
      />
    </svg>
  </div>
);

/**
 * Spinning speckled 4-petal decorative clover (Rove signature accent).
 */
export const FloatingClover: React.FC<{
  color?: string;
  dotColor?: string;
  size?: number;
  className?: string;
}> = ({ color = '#FFC308', dotColor = '#6A00FE', size = 68, className = '' }) => (
  <motion.svg
    viewBox="0 0 100 100"
    width={size}
    height={size}
    animate={{ rotate: 360 }}
    transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <circle cx="34" cy="34" r="22" fill={color} />
    <circle cx="66" cy="34" r="22" fill={color} />
    <circle cx="34" cy="66" r="22" fill={color} />
    <circle cx="66" cy="66" r="22" fill={color} />
    <circle cx="50" cy="50" r="14" fill={color} />
    <circle cx="50" cy="50" r="7" fill={dotColor} />
  </motion.svg>
);
