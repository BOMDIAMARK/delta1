import React from 'react';
import { Section } from '../Layout/Section';

export const Fold5_Mockup: React.FC = () => {
  return (
    <Section>
      <h2 className="text-4xl md:text-5xl font-display font-bold mb-16 uppercase tracking-wider text-white">
        Sistema de Acompanhamento
      </h2>

      {/* Laptop Mockup Wrapper */}
      <div className="relative w-full max-w-5xl aspect-video mx-auto">
        {/* Lid */}
        <div className="relative w-full h-full bg-[#1a1a1a] rounded-t-3xl border-[1px] border-[#333] shadow-2xl flex items-center justify-center overflow-hidden">
            {/* Screen Content Area (Empty placeholder) */}
            <div className="w-[96%] h-[92%] bg-black relative flex items-center justify-center overflow-hidden rounded-md border border-white/5">
                {/* Empty State visual cues */}
                <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#111] to-[#000] flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full border border-white/5 flex items-center justify-center">
                         <div className="w-2 h-2 bg-delta-green/50 rounded-full animate-pulse"></div>
                    </div>
                </div>
            </div>
            
            {/* Camera Dot */}
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-black rounded-full border border-gray-800"></div>
        </div>

        {/* Base */}
        <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-[120%] h-4 bg-[#222] rounded-b-xl shadow-lg border-t border-[#000]"></div>
        
        {/* Reflection/Glow below */}
        <div className="absolute -bottom-20 left-0 right-0 h-20 bg-delta-green/5 blur-3xl opacity-30"></div>
      </div>
    </Section>
  );
};