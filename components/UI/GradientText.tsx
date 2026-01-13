import React from 'react';

export const GradientText: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <span className={`bg-clip-text text-transparent bg-gradient-to-r from-white via-delta-green to-white bg-300% animate-gradient ${className}`}>
    {children}
  </span>
);