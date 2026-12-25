import React from 'react';
import { MARQUEE_ITEMS_TOP, MARQUEE_ITEMS_BOTTOM } from '../data/portfolio';
import { ScrollFadeItem } from './ScrollChoreo';

export const KineticTicker: React.FC = () => {
  const top = [...MARQUEE_ITEMS_TOP, ...MARQUEE_ITEMS_TOP];
  const bottom = [...MARQUEE_ITEMS_BOTTOM, ...MARQUEE_ITEMS_BOTTOM];

  return (
    <div
      aria-label="Highlights marquee"
      className="relative z-20 overflow-hidden py-8 bg-[#FDFAE9] select-none"
    >
      <ScrollFadeItem yOffset={34}>
      <div className="marquee-wrap -rotate-1 scale-[1.03] bg-[#FFC308] border-y-[4px] border-[#22005B] py-3.5 overflow-hidden shadow-md">
        <div className="marquee-track flex w-max items-center gap-8 animate-marquee">
          {top.map((item, i) => (
            <span
              key={`kt-${i}`}
              className="flex items-center gap-8 font-display text-3xl sm:text-4xl font-black uppercase tracking-wide text-[#22005B] whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="text-[#6A00FE] text-2xl">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="marquee-wrap rotate-1 scale-[1.03] mt-3 bg-[#6A00FE] border-y-[4px] border-[#22005B] py-2.5 overflow-hidden shadow-md">
        <div className="marquee-track flex w-max items-center gap-8 animate-marquee-rev">
          {bottom.map((item, i) => (
            <span
              key={`kb-${i}`}
              className="flex items-center gap-8 font-mono text-sm sm:text-base font-bold uppercase tracking-widest text-[#FFABFC] whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="text-[#FFC308]">◆</span>
            </span>
          ))}
        </div>
      </div>
      </ScrollFadeItem>
    </div>
  );
};
