import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, HeartHandshake, Music, UtensilsCrossed, Clock, ChevronRight } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';
import { OrnateDivider, FiligreeCorner } from './Ornaments';

const iconMap = {
  Sparkles: Sparkles,
  HeartHandshake: HeartHandshake,
  Music: Music,
  UtensilsCrossed: UtensilsCrossed,
};

export const HighlightsTimeline = () => {
  const { highlights } = eventConfig;

  return (
    <section id="highlights" className="relative py-16 px-4 sm:px-6">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="font-display text-xs sm:text-sm uppercase tracking-[0.35em] text-[#BF953F] font-semibold">
          Celebration Itinerary
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-gold-foil font-bold tracking-wide mt-2">
          Event Highlights & Timeline
        </h2>
        <p className="font-cormorant text-base sm:text-xl text-[#FCF6BA]/80 italic mt-2">
          A ceremonial sequence of auspicious rituals, nostalgic melodies, and celebratory feasts.
        </p>
        <OrnateDivider className="w-56 mx-auto mt-4" />
      </div>

      {/* Vertical Golden Timeline Container */}
      <div className="relative max-w-4xl mx-auto">
        
        {/* Central Vertical Golden Spine (Hidden on mobile, centered on md+) */}
        <div className="hidden md:block absolute left-1/2 top-4 bottom-4 -translate-x-1/2 w-[2px] bg-gradient-to-b from-transparent via-[#BF953F] to-transparent shadow-[0_0_12px_rgba(212,175,55,0.6)]" />

        {/* Mobile Vertical Spine (Left-aligned) */}
        <div className="md:hidden absolute left-5 top-4 bottom-4 w-[2px] bg-gradient-to-b from-transparent via-[#BF953F] to-transparent shadow-[0_0_10px_rgba(212,175,55,0.5)]" />

        {/* Timeline Items */}
        <div className="space-y-12 md:space-y-16">
          {highlights.map((item, index) => {
            const Icon = iconMap[item.icon] || Sparkles;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className={`relative flex flex-col md:flex-row items-center ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Center Node / Heraldic Marker */}
                <div className="absolute left-5 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full p-[1.5px] bg-gradient-to-tr from-[#BF953F] via-[#FCF6BA] to-[#AA771C] shadow-[0_0_20px_rgba(252,246,186,0.6)]">
                    <div className="w-full h-full rounded-full bg-[#130E07] border border-[#BF953F] flex items-center justify-center text-[#FCF6BA]">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#FCF6BA] drop-shadow-[0_0_6px_rgba(252,246,186,0.8)]" />
                    </div>
                  </div>
                </div>

                {/* Content Column (Half width on desktop, padded on mobile) */}
                <div className="w-full pl-14 md:pl-0 md:w-1/2">
                  <div className={`${isEven ? 'md:pl-12' : 'md:pr-12'}`}>
                    
                    {/* Illuminated Scroll Card */}
                    <div className="relative group p-[1.5px] chamfer-sm bg-gradient-to-br from-[#BF953F]/80 via-[#FCF6BA]/90 to-[#AA771C]/80 royal-card-glow hover:shadow-[0_10px_35px_rgba(212,175,55,0.25)] transition-all duration-300">
                      
                      <div className="relative chamfer-sm bg-gradient-to-b from-[#161008] via-[#0E0B06] to-[#120D07] p-5 sm:p-7 border border-[#BF953F]/30 overflow-hidden">
                        
                        {/* Filigree Corner accents */}
                        <FiligreeCorner position="top-right" className="absolute top-2 right-2 w-6 h-6 text-[#BF953F]/60" />
                        <FiligreeCorner position="bottom-left" className="absolute bottom-2 left-2 w-6 h-6 text-[#BF953F]/60" />

                        {/* Top Metadata Row: Time & Ritual Badge */}
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#BF953F]/20 border border-[#BF953F]/40">
                            <Clock className="w-3.5 h-3.5 text-[#FCF6BA]" />
                            <span className="font-sans text-xs sm:text-sm font-bold tracking-wider text-[#FCF6BA]">
                              {item.time}
                            </span>
                          </div>

                          <span className="font-sans text-[11px] uppercase tracking-wider text-[#BF953F] font-semibold bg-[#0B0804] px-2.5 py-0.5 rounded border border-[#BF953F]/30">
                            {item.dressCodeBadge}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="font-display text-lg sm:text-2xl text-gold-foil font-bold tracking-wide">
                          {item.title}
                        </h3>

                        {/* Subheading */}
                        <p className="font-cormorant text-sm sm:text-base text-[#BF953F] italic font-medium mt-0.5">
                          {item.subheading}
                        </p>

                        {/* Description */}
                        <p className="font-sans text-xs sm:text-sm text-[#FCF6BA]/85 font-light leading-relaxed mt-3">
                          {item.description}
                        </p>

                        {/* Bottom decorative bar */}
                        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#BF953F]/40 to-transparent mt-4" />

                      </div>
                    </div>

                  </div>
                </div>

                {/* Empty opposite column for balanced spacing on desktop */}
                <div className="hidden md:block w-1/2" />

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
