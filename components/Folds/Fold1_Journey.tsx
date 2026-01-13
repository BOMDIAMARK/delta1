import React from 'react';
import { Section } from '../Layout/Section';

const JourneyPoint = ({ position }: { position: string }) => (
  <div className={`absolute p-6 bg-delta-dark/80 backdrop-blur-md border border-delta-green/20 rounded-lg shadow-[0_0_15px_rgba(0,255,153,0.1)] w-64 ${position}`}>
    <ul className="space-y-2">
      {['Pessoas', 'Processos', 'Dados'].map((item, i) => (
        <li key={i} className="flex items-center text-lg font-display tracking-wide uppercase text-gray-200">
          <span className="w-2 h-2 bg-delta-green rounded-full mr-3 shadow-[0_0_8px_#00FF99]"></span>
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export const Fold1_Journey: React.FC = () => {
  return (
    <Section>
      <h2 className="text-4xl md:text-5xl font-display font-bold mb-16 uppercase tracking-wider text-white">
        Jornada <span className="text-delta-green">FoundersAI Club</span>
      </h2>
      
      <div className="relative w-full max-w-5xl h-[500px] flex items-center justify-center">
        {/* Infinity Symbol SVG */}
        <svg viewBox="0 0 800 400" className="w-full h-full opacity-60">
            <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{ stopColor: '#0A0A0A', stopOpacity: 1 }} />
                <stop offset="50%" style={{ stopColor: '#00FF99', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#0A0A0A', stopOpacity: 1 }} />
                </linearGradient>
                <filter id="glow">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                    <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
            </defs>
            {/* The Infinity Path */}
            <path 
                d="M200,200 C100,200 50,150 50,100 C50,50 100,0 200,0 C300,0 350,50 400,100 C450,150 500,200 600,200 C700,200 750,150 750,100 C750,50 700,0 600,0 C500,0 450,50 400,100 C350,150 300,200 200,200 Z"
                fill="none" 
                stroke="url(#grad1)" 
                strokeWidth="4"
                filter="url(#glow)"
                transform="translate(0, 100)"
            />
            {/* Mirror for bottom half visual closure if desired, but standard infinity is one loop. 
                Creating a thicker '8' style based on prompt 'número oito deitado'. 
                The path above is a standard infinity. Let's make it look more structural/tech.
            */}
        </svg>

        {/* Positioning the 4 quadrants */}
        {/* Top Left */}
        <JourneyPoint position="top-0 left-20 md:left-32" />
        
        {/* Top Right */}
        <JourneyPoint position="top-0 right-20 md:right-32" />
        
        {/* Bottom Right */}
        <JourneyPoint position="bottom-0 right-20 md:right-32" />
        
        {/* Bottom Left */}
        <JourneyPoint position="bottom-0 left-20 md:left-32" />
      </div>
    </Section>
  );
};