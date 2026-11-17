import React from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';
import { AuspiciousSymbol, OrnateDivider } from './Ornaments';

export const RoyalFooter = () => {
  return (
    <footer className="relative z-10 pt-16 pb-12 px-4 sm:px-6 text-center border-t border-[#BF953F]/30 bg-gradient-to-t from-[#020202] to-[#0A0704]">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        
        {/* Auspicious Emblem */}
        <AuspiciousSymbol className="w-10 h-10 text-[#FCF6BA] drop-shadow-[0_0_12px_rgba(212,175,55,0.8)] mb-3" />
        
        {/* Sanskrit Benediction */}
        <p className="font-cormorant text-lg sm:text-2xl text-[#FCF6BA] italic font-semibold tracking-wide">
          ॥ अखण्ड सौभाग्यम् • दीर्घायुष्यम् च ॥
        </p>
        <p className="font-sans text-xs uppercase tracking-[0.3em] text-[#BF953F] mt-1 font-medium">
          May Divine Grace Forever Bless This Sacred Union
        </p>

        <OrnateDivider className="w-64 my-6" />

        {/* Tribute Text */}
        <p className="font-cormorant text-base sm:text-xl text-[#FCF6BA]/90 italic max-w-xl leading-relaxed">
          Commemorating 50 glorious years of laughter, sacrifice, values, and unwavering love of
          <br />
          <strong className="text-gold-foil font-semibold font-display not-italic text-lg sm:text-2xl mt-1 inline-block">
            {eventConfig.couple.husband.name} & {eventConfig.couple.wife.name}
          </strong>
        </p>

        {/* Family Dedication */}
        <div className="mt-8 pt-6 border-t border-[#BF953F]/20 flex flex-col sm:flex-row items-center justify-between w-full text-xs text-[#FCF6BA]/60 font-sans gap-4">
          <p className="flex items-center gap-1.5 justify-center">
            <span>By the Bhatnagar Family with love!</span>
            <Heart className="w-3.5 h-3.5 text-[#BF953F] fill-[#BF953F]" />
          </p>
          <p className="tracking-wider">
            {eventConfig.title} 1976 – 2026 • Golden Wedding Jubilee
          </p>
        </div>

      </div>
    </footer>
  );
};
