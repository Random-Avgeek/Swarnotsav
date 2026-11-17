import React from 'react';
import { motion } from 'framer-motion';
import { Award, Heart, Quote, Star, Sparkles } from 'lucide-react';
import { FiligreeCorner, OrnateDivider } from './Ornaments';

/**
 * SpotlightCard Component for Groom or Bride
 * - Royal card with double gold filigree border and corner ornaments
 * - Gold-rimmed portrait frame
 * - Dedicated tribute bio, 50-year journey, values and quote
 * - Alternating alignment (Groom: image left; Bride: image right on desktop)
 */
export const SpotlightCard = ({
  person,
  reverse = false,
  badgeTitle,
  accentColor = "gold",
  devanagariLabel
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className="relative w-full max-w-4xl mx-auto my-12"
    >
      {/* Outer Golden Heraldic Border with Chamfered Corners */}
      <div className="relative p-[1.5px] chamfer-md bg-gradient-to-br from-[#BF953F] via-[#FCF6BA] via-40% to-[#AA771C] royal-card-glow royal-card-glow-hover transition-all duration-500">
        
        {/* Inner Card Backdrop */}
        <div className="relative chamfer-md bg-gradient-to-b from-[#130E07] via-[#0B0804] to-[#140F08] p-6 sm:p-10 md:p-12 overflow-hidden border border-[#BF953F]/30">
          
          {/* Filigree Corner Ornaments */}
          <FiligreeCorner position="top-left" className="absolute top-3 left-3 w-7 h-7 sm:w-9 sm:h-9 text-[#FCF6BA]/80" />
          <FiligreeCorner position="top-right" className="absolute top-3 right-3 w-7 h-7 sm:w-9 sm:h-9 text-[#FCF6BA]/80" />
          <FiligreeCorner position="bottom-left" className="absolute bottom-3 left-3 w-7 h-7 sm:w-9 sm:h-9 text-[#FCF6BA]/80" />
          <FiligreeCorner position="bottom-right" className="absolute bottom-3 right-3 w-7 h-7 sm:w-9 sm:h-9 text-[#FCF6BA]/80" />

          {/* Ambient Inner Gold Light */}
          <div 
            className={`absolute top-0 ${reverse ? 'right-0' : 'left-0'} w-64 h-64 bg-[#BF953F]/10 rounded-full blur-3xl pointer-events-none`} 
          />

          {/* Grid Layout: Alternating for Desktop */}
          <div className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 md:gap-12 relative z-10`}>
            
            {/* Portrait Column */}
            <div className="flex-shrink-0 flex flex-col items-center">
              <div className="relative group">
                {/* Royal Crest Frame */}
                <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full p-[3px] bg-gradient-to-b from-[#FCF6BA] via-[#BF953F] to-[#8A6014] shadow-[0_0_25px_rgba(212,175,55,0.3)]">
                  <div className="w-full h-full rounded-full bg-[#0A0703] overflow-hidden relative border border-[#BF953F]/40">
                    <img
                      src={person.photo}
                      alt={person.portraitAlt}
                      className="w-full h-full object-cover object-top filter brightness-95 contrast-105"
                      style={{
                        transform: `scale(${person.portraitCrop.scale}) translate(${person.portraitCrop.x}, ${person.portraitCrop.y})`
                      }}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.classList.add('flex', 'items-center', 'justify-center', 'bg-gradient-to-b', 'from-[#1E1609]', 'to-[#0E0A05]');
                        e.target.parentElement.innerHTML = `<span class="font-display text-3xl text-[#FCF6BA] font-bold">${person.shortName.substring(0, 2)}</span>`;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
                    
                    {/* Bottom overlay badge */}
                    <div className="absolute bottom-3 left-0 right-0 text-center">
                      <span className="inline-block px-3 py-0.5 rounded-full text-[11px] font-sans font-semibold tracking-wider uppercase bg-[#181207]/90 text-[#FCF6BA] border border-[#BF953F]/60 shadow-md">
                        {person.era}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Corner Emblem */}
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gradient-to-tr from-[#BF953F] to-[#FCF6BA] flex items-center justify-center shadow-lg text-[#140F07]">
                  <Sparkles className="w-4 h-4 fill-current" />
                </div>
              </div>

              {/* Dignified Salutation Badge */}
              <div className="mt-4 text-center">
                <span className="font-display text-xs text-[#BF953F] uppercase tracking-[0.25em]">
                  {devanagariLabel}
                </span>
                <p className="font-cormorant text-sm italic text-[#FCF6BA]/80 mt-0.5">
                  50 Golden Years of Devotion
                </p>
              </div>
            </div>

            {/* Information & Tribute Column */}
            <div className="flex-1 text-center md:text-left flex flex-col items-center md:items-start">
              
              {/* Badge Header */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#BF953F]/15 border border-[#BF953F]/40 mb-2">
                <Award className="w-3.5 h-3.5 text-[#FCF6BA]" />
                <span className="text-xs font-sans font-semibold uppercase tracking-widest text-[#FCF6BA]">
                  {badgeTitle}
                </span>
              </div>

              {/* Full Name */}
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-gold-foil font-bold tracking-wide mt-1">
                <span className="text-[#BF953F] text-xl sm:text-2xl font-serif mr-2">{person.title}</span>
                {person.name}
              </h2>

              {/* Subheading / Role */}
              <p className="font-cormorant text-lg sm:text-xl text-[#FCF6BA] italic mt-1 font-medium">
                {person.role}
              </p>

              {/* Tribute Bio */}
              <p className="font-sans text-sm sm:text-base text-[#FCF6BA]/85 font-light leading-relaxed mt-4">
                {person.bio}
              </p>

              {/* Core Values / Traits Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 w-full mt-6">
                {person.coreValues?.map((item, idx) => (
                  <div 
                    key={idx}
                    className="p-3 rounded-lg bg-[#0E0A05]/80 border border-[#BF953F]/25 hover:border-[#FCF6BA]/50 transition-colors"
                  >
                    <div className="flex items-center gap-1.5 justify-center md:justify-start">
                      <Star className="w-3 h-3 text-[#BF953F] fill-[#BF953F]" />
                      <span className="font-sans font-semibold text-xs text-[#FCF6BA] tracking-wide">
                        {item.label}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#FCF6BA]/70 mt-1 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Quote / Blessing Box */}
              {person.quote && (
                <div className="relative mt-6 p-4 rounded-xl bg-gradient-to-r from-[#1E170A]/80 to-[#100C06]/80 border-l-2 border-[#BF953F] italic font-cormorant text-base sm:text-lg text-[#FCF6BA] leading-relaxed">
                  <Quote className="w-4 h-4 text-[#BF953F] inline-block mr-1 opacity-75" />
                  "{person.quote}"
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
};

export const SpotlightSection = () => {
  const { husband, wife } = eventConfig.couple;

  return (
    <section className="relative py-12 px-4 sm:px-6">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-6">
        <span className="font-display text-xs sm:text-sm uppercase tracking-[0.35em] text-[#BF953F] font-semibold">
          Honoring The Pillars of Love
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-gold-foil font-bold tracking-wide mt-2">
          Half a Century of Grace
        </h2>
        <p className="font-cormorant text-base sm:text-xl text-[#FCF6BA]/80 italic mt-2">
          From their sacred saptapadi vows in 1974 to the golden milestone of today, celebrating the timeless virtues of our beloved elders.
        </p>
        <OrnateDivider className="w-48 mx-auto mt-4" />
      </div>

      {/* 2. The Groom Spotlight Card */}
      <SpotlightCard
        person={husband}
        reverse={false}
        badgeTitle="The Groom • 50 Golden Years"
        devanagariLabel="वर • स्तम्भ एवं विवेक"
      />

      {/* 3. The Bride Spotlight Card (Alternating on Desktop) */}
      <SpotlightCard
        person={wife}
        reverse={true}
        badgeTitle="The Bride • 50 Golden Years"
        devanagariLabel="वधू • अनुकम्पा एवं अनुग्रह"
      />
    </section>
  );
};
