import React from 'react';

/**
 * Ornate corner bracket with Indian filigree motif
 */
export const FiligreeCorner = ({ position = 'top-left', className = 'w-6 h-6 text-[#BF953F]' }) => {
  const getRotation = () => {
    switch (position) {
      case 'top-right': return 'rotate-90';
      case 'bottom-right': return 'rotate-180';
      case 'bottom-left': return '-rotate-90';
      default: return 'rotate-0';
    }
  };

  return (
    <svg 
      viewBox="0 0 32 32" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none transition-transform duration-300 ${getRotation()} ${className}`}
    >
      <path 
        d="M2 30V10C2 5.58172 5.58172 2 10 2H30M6 30V12C6 8.68629 8.68629 6 12 6H30" 
        stroke="currentColor" 
        strokeWidth="1.2" 
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2.5" fill="currentColor" />
      <circle cx="20" cy="6" r="1.5" fill="currentColor" opacity="0.8" />
      <circle cx="6" cy="20" r="1.5" fill="currentColor" opacity="0.8" />
      <path d="M12 12L22 22M12 12L4 4" stroke="currentColor" strokeWidth="0.75" opacity="0.6"/>
    </svg>
  );
};

/**
 * Grand ornamental divider with central jewel / mandala
 */
export const OrnateDivider = ({ label, className = '' }) => {
  return (
    <div className={`flex items-center justify-center gap-3 my-6 ${className}`}>
      <div className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-transparent via-[#BF953F] to-[#FCF6BA]/60" />
      <div className="flex items-center gap-1.5 text-[#FCF6BA]">
        <span className="w-1.5 h-1.5 rotate-45 bg-[#AA771C] border border-[#FCF6BA]" />
        <svg className="w-5 h-5 text-[#FCF6BA] drop-shadow-[0_0_8px_rgba(212,175,55,0.7)]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
        </svg>
        <span className="w-1.5 h-1.5 rotate-45 bg-[#AA771C] border border-[#FCF6BA]" />
      </div>
      <div className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-transparent via-[#BF953F] to-[#FCF6BA]/60" />
      {label && (
        <span className="text-xs uppercase tracking-[0.25em] text-[#FCF6BA]/90 font-sans font-semibold ml-2">
          {label}
        </span>
      )}
    </div>
  );
};

/**
 * Auspicious Kalash / Diya Sacred Emblem
 */
export const AuspiciousSymbol = ({ className = "w-8 h-8 text-[#D4AF37]" }) => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="auspiciousGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FCF6BA" />
        <stop offset="50%" stopColor="#BF953F" />
        <stop offset="100%" stopColor="#AA771C" />
      </linearGradient>
    </defs>
    {/* Diya flame */}
    <path 
      d="M20 6C20 6 24 12 24 16C24 18.2 22.2 20 20 20C17.8 20 16 18.2 16 16C16 12 20 6 20 6Z" 
      fill="url(#auspiciousGrad)" 
      className="animate-pulse"
    />
    {/* Diya bowl */}
    <path 
      d="M8 22C8 22 11 30 20 30C29 30 32 22 32 22C32 22 27 25 20 25C13 25 8 22 8 22Z" 
      fill="url(#auspiciousGrad)" 
      stroke="#FCF6BA" 
      strokeWidth="0.75"
    />
    {/* Base stand */}
    <path 
      d="M16 30L14 34H26L24 30H16Z" 
      fill="url(#auspiciousGrad)"
    />
    <circle cx="20" cy="15" r="1.5" fill="#FFF" />
  </svg>
);

/**
 * Mandala Flower Motif
 */
export const MandalaMotif = ({ className = "w-12 h-12 text-[#BF953F]/40" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3"/>
    <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="1.5"/>
    <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.75"/>
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
      <g key={i} transform={`rotate(${angle} 50 50)`}>
        <path d="M50 12 C44 26 56 26 50 12 Z" fill="currentColor" opacity="0.6"/>
        <circle cx="50" cy="8" r="2.5" fill="currentColor"/>
      </g>
    ))}
    <circle cx="50" cy="50" r="6" fill="currentColor"/>
  </svg>
);
