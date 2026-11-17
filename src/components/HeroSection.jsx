import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Sparkles, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';
import { eventConfig } from '../data/eventConfig';
import { OrnateButton } from './OrnateButton';
import { OrnateDivider, AuspiciousSymbol, FiligreeCorner } from './Ornaments';

export const HeroSection = ({ onScrollToHighlights, onScrollToVenue }) => {
  const { husband, wife } = eventConfig.couple;

  // Royal Golden Confetti Blessing Burst
  const triggerBlessingConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#BF953F', '#FCF6BA', '#B38728', '#AA771C', '#FFFFFF'],
      ticks: 200,
      gravity: 0.8,
      scalar: 1.2,
      shapes: ['circle', 'square']
    });
  };

  return (
    <section className="relative min-h-[92vh] flex flex-col items-center justify-center pt-14 pb-16 px-4 sm:px-6 text-center">
      {/* Decorative Top Arch Framing */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center mb-4"
      >
        <AuspiciousSymbol className="w-10 h-10 text-[#FCF6BA] drop-shadow-[0_0_12px_rgba(212,175,55,0.7)] mb-2" />
        
        {/* Sanskrit Auspicious Shloka */}
        <p className="font-cormorant text-base sm:text-lg tracking-[0.2em] text-[#FCF6BA]/90 italic font-semibold">
          {eventConfig.devanagariMotto}
        </p>

        <div className="flex items-center gap-2 mt-1">
          <span className="w-8 h-[1px] bg-gradient-to-r from-transparent to-[#BF953F]" />
          <span className="font-sans text-[11px] sm:text-xs tracking-[0.35em] uppercase text-[#BF953F] font-medium">
            Golden Wedding Jubilee • 1976 — 2026
          </span>
          <span className="w-8 h-[1px] bg-gradient-to-l from-transparent to-[#BF953F]" />
        </div>
      </motion.div>

      {/* Grand Swarnotsav Metallic Gold Title */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.2 }}
        className="relative my-2 sm:my-3"
      >
        <div className="text-xs sm:text-sm tracking-[0.45em] uppercase text-[#FCF6BA]/70 font-display mb-1">
          {eventConfig.devanagariTitle}
        </div>
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-wider text-gold-foil font-bold drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)] animate-shimmer-fast">
          {eventConfig.title}
        </h1>
        {/* Ambient gold halo behind title */}
        <div className="absolute inset-0 -z-10 blur-2xl bg-radial-gold-glow opacity-60" />
      </motion.div>

      {/* Poetic Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="font-cormorant text-lg sm:text-2xl md:text-3xl text-[#FCF6BA]/90 max-w-2xl font-light italic leading-relaxed px-2"
      >
        {eventConfig.tagline}
      </motion.p>

      {/* Ornate Divider with Central Star */}
      <OrnateDivider className="w-full max-w-md my-4 sm:my-6" />

      {/* Centerpiece: Two Interlocking / Adjacent Circular Gold-Rimmed Portrait Frames */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.5 }}
        className="relative my-6 sm:my-8 flex flex-col items-center justify-center gap-4"
      >
        {/* Outer ambient glow */}
        <div className="absolute w-[320px] sm:w-[460px] h-[220px] sm:h-[280px] bg-gradient-to-r from-[#BF953F]/20 via-[#FCF6BA]/25 to-[#AA771C]/20 rounded-full blur-3xl -z-10" />

        <div className="flex items-center justify-center -space-x-6 sm:-space-x-10 relative">
          {/* Groom Portrait Frame */}
          <div className="group relative z-10">
            <div className="w-32 h-32 sm:w-44 sm:h-44 md:w-52 md:h-52 rounded-full p-[3px] sm:p-1 bg-gradient-to-tr from-[#AA771C] via-[#FCF6BA] to-[#BF953F] shadow-[0_0_30px_rgba(191,149,63,0.35)] transition-transform duration-500 group-hover:scale-105">
              <div className="w-full h-full rounded-full p-[2px] bg-[#0E0A05] border border-[#BF953F]/40 overflow-hidden relative">
                <img
                  src={husband.photo}
                  alt={husband.portraitAlt}
                  className="w-full h-full object-cover object-top filter brightness-95 contrast-105"
                  style={{
                    transform: `scale(${husband.portraitCrop.scale}) translate(${husband.portraitCrop.x}, ${husband.portraitCrop.y})`
                  }}
                  onError={(e) => {
                    // Graceful fallback to styled monogram if image url fails
                    e.target.style.display = 'none';
                    e.target.parentElement.classList.add('flex', 'items-center', 'justify-center', 'bg-gradient-to-b', 'from-[#1E1609]', 'to-[#0E0A05]');
                    e.target.parentElement.innerHTML = `<span class="font-display text-2xl text-[#FCF6BA] font-bold">RP</span>`;
                  }}
                />
                {/* Subtle gold sheen overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-2 left-0 right-0 text-[10px] sm:text-xs font-serif text-[#FCF6BA] text-center font-medium drop-shadow-md">
                  {husband.shortName}
                </span>
              </div>
            </div>
            {/* Crown ornament on top */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[#FCF6BA] drop-shadow-[0_0_8px_rgba(252,246,186,0.8)]">
              <span className="text-xs">👑</span>
            </div>
          </div>

          {/* Interlocking Golden Heart Emblem at Center */}
          <motion.div 
            className="relative z-30 flex items-center justify-center"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-[#FCF6BA] via-[#D4AF37] to-[#8A6014] p-[2px] shadow-[0_0_35px_rgba(252,246,186,0.9)] flex items-center justify-center">
              <div className="w-full h-full rounded-full bg-gradient-to-b from-[#1F1508] to-[#0A0703] border border-[#FCF6BA] flex flex-col items-center justify-center">
                <Heart className="w-5 h-5 sm:w-7 sm:h-7 text-[#FCF6BA] fill-[#FCF6BA] drop-shadow-[0_0_10px_rgba(252,246,186,0.9)] animate-pulse" />
                <span className="font-display text-[9px] sm:text-[11px] font-bold text-gold-bright tracking-tight leading-none mt-0.5">
                  50 YRS
                </span>
              </div>
            </div>
          </motion.div>

          {/* Bride Portrait Frame */}
          <div className="group relative z-10">
            <div className="w-32 h-32 sm:w-44 sm:h-44 md:w-52 md:h-52 rounded-full p-[3px] sm:p-1 bg-gradient-to-tl from-[#AA771C] via-[#FCF6BA] to-[#BF953F] shadow-[0_0_30px_rgba(191,149,63,0.35)] transition-transform duration-500 group-hover:scale-105">
              <div className="w-full h-full rounded-full p-[2px] bg-[#0E0A05] border border-[#BF953F]/40 overflow-hidden relative">
                <img
                  src={wife.photo}
                  alt={wife.portraitAlt}
                  className="w-full h-full object-cover object-top filter brightness-95 contrast-105"
                  style={{
                    transform: `scale(${wife.portraitCrop.scale}) translate(${wife.portraitCrop.x}, ${wife.portraitCrop.y})`
                  }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.classList.add('flex', 'items-center', 'justify-center', 'bg-gradient-to-b', 'from-[#1E1609]', 'to-[#0E0A05]');
                    e.target.parentElement.innerHTML = `<span class="font-display text-2xl text-[#FCF6BA] font-bold">KD</span>`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-2 left-0 right-0 text-[10px] sm:text-xs font-serif text-[#FCF6BA] text-center font-medium drop-shadow-md">
                  {wife.shortName}
                </span>
              </div>
            </div>
            {/* Crown ornament on top */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[#FCF6BA] drop-shadow-[0_0_8px_rgba(252,246,186,0.8)]">
              <span className="text-xs">👑</span>
            </div>
          </div>
        </div>

        {/* Golden Ribbon Banner Below Portraits */}
        <div className="relative z-20 max-w-full px-2">
          <div className="chamfer-sm px-4 sm:px-6 py-1.5 bg-gradient-to-r from-[#AA771C] via-[#FCF6BA] to-[#BF953F] p-[1px] shadow-lg">
            <div className="chamfer-sm px-3 sm:px-5 py-1 bg-[#100C06] border border-[#BF953F]/40 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FCF6BA] animate-ping" />
              <p className="font-serif text-[10px] sm:text-sm text-center text-[#FCF6BA] tracking-[0.12em] sm:tracking-widest font-semibold uppercase">
                {eventConfig.couple.jointMemoryCaption}
              </p>
              <span className="w-1.5 h-1.5 rounded-full bg-[#FCF6BA] animate-ping" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Date & Venue Teaser Crest */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.7 }}
        className="mt-8 mb-6 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-[#FCF6BA]/80"
      >
        <div className="flex items-center gap-2 bg-[#120E08]/80 border border-[#BF953F]/30 px-3.5 py-1.5 rounded-full backdrop-blur-sm">
          <Calendar className="w-3.5 h-3.5 text-[#BF953F]" />
          <span className="font-sans font-medium">{eventConfig.venue.date}</span>
        </div>
        <div className="flex items-center gap-2 bg-[#120E08]/80 border border-[#BF953F]/30 px-3.5 py-1.5 rounded-full backdrop-blur-sm">
          <MapPin className="w-3.5 h-3.5 text-[#BF953F]" />
          <span className="font-sans font-medium">{eventConfig.venue.name}</span>
        </div>
      </motion.div>

      {/* Ornate Action Badges (Zero corporate buttons) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-2"
      >
        <OrnateButton
          onClick={onScrollToHighlights}
          variant="primary"
          size="md"
          icon={Calendar}
        >
          View Celebrations
        </OrnateButton>

        <OrnateButton
          onClick={onScrollToVenue}
          variant="secondary"
          size="md"
          icon={MapPin}
        >
          Venue & Directions
        </OrnateButton>

        <OrnateButton
          onClick={triggerBlessingConfetti}
          variant="goldSolid"
          size="md"
          icon={Sparkles}
          ariaLabel="Shower Golden Blessings"
        >
          Shower Blessings
        </OrnateButton>
      </motion.div>
    </section>
  );
};
