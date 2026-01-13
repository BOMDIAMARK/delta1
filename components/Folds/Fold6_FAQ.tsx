import React from 'react';
import { Section } from '../Layout/Section';

export const Fold6_FAQ: React.FC = () => {
  return (
    <Section className="bg-delta-black">
      <div className="flex flex-col items-center justify-center h-full">
        <h1 className="text-[120px] md:text-[200px] font-display font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-white/10 to-transparent select-none">
          Dúvidas
        </h1>
        <div className="absolute inset-0 flex items-center justify-center">
            <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-widest text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
                Dúvidas
            </h2>
        </div>
      </div>
    </Section>
  );
};