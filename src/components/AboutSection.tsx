import React from 'react';
import { WaveDivider } from './ScrollChoreo';
import { BioSequence, ExperienceSequence, SkillsSequence } from './AboutSequences';
import { MilestoneSequence } from './MilestoneSequence';

/**
 * Bubblegum Pink #FFABFC chapter where EVERY band uses the signature
 * Apple/Rove sticky "blank canvas -> items filling in one by one" choreography!
 */
export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative bg-[#FFABFC] text-[#22005B] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <BioSequence />
        <div className="border-t-[3px] border-[#22005B]/15">
          <MilestoneSequence />
        </div>
        <div className="border-t-[3px] border-[#22005B]/15">
          <ExperienceSequence />
        </div>
        <div className="border-t-[3px] border-[#22005B]/15">
          <SkillsSequence />
        </div>
      </div>

      <WaveDivider topColor="#FFABFC" bottomColor="#FDFAE9" />
    </section>
  );
};
