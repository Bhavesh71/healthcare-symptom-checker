import React from 'react';

const GlassCard = ({ children, className = '' }) => {
  return (
    <div
      className={`
        relative rounded-3xl
        bg-[rgba(255,255,255,0.05)]
        border border-[rgba(255,255,255,0.25)]
        backdrop-blur-lg
        shadow-[0_8px_40px_rgba(0,191,255,0.2),inset_0_0_25px_rgba(255,255,255,0.08)]
        hover:shadow-[0_12px_50px_rgba(0,191,255,0.35),inset_0_0_30px_rgba(255,255,255,0.1)]
        transition-all duration-300
        p-6 md:p-8
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default GlassCard;
