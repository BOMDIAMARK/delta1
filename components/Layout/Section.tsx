import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({ children, className = '' }) => {
  return (
    <section className={`relative w-full min-h-screen flex flex-col items-center justify-center p-8 overflow-hidden border-b border-white/5 ${className}`}>
      {/* Background Grid Effect */}
      <div className="absolute inset-0 bg-grid-pattern bg-[size:40px_40px] opacity-20 pointer-events-none" />
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-delta-black/80 pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-[1600px] h-full flex flex-col items-center justify-center">
        {children}
      </div>
    </section>
  );
};