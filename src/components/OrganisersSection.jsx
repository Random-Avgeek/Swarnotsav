import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Heart, Users, Star, Sparkles } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';
import { FiligreeCorner, OrnateDivider } from './Ornaments';

/**
 * Sleek Gold-Plated Circular Action Icon
 */
const GoldContactAction = ({ href, icon: Icon, label, bgAccent = "gold" }) => {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.95 }}
      className="relative group min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full p-[1.5px] bg-gradient-to-tr from-[#BF953F] via-[#FCF6BA] to-[#AA771C] shadow-[0_0_12px_rgba(212,175,55,0.4)] transition-all"
    >
      <div className="w-10 h-10 rounded-full bg-[#120D06] group-hover:bg-[#1E1609] border border-[#BF953F]/60 flex items-center justify-center text-[#FCF6BA] group-hover:text-white transition-colors">
        <Icon className="w-4 h-4 text-[#FCF6BA] drop-shadow-[0_0_5px_rgba(252,246,186,0.8)]" />
      </div>
    </motion.a>
  );
};

/**
 * Direct Contact Intent Row
 * Displays the phone number followed immediately by the Dial and WhatsApp gold-plated icons
 */
const ContactIntents = ({ phone, name }) => {
  if (!phone) return null;

  // Clean raw number for tel: and whatsapp:
  const rawNumber = phone.replace(/[^0-9+]/g, '');
  const cleanNumberWithoutPlus = rawNumber.replace('+', '');
  const whatsappUrl = `https://wa.me/${cleanNumberWithoutPlus}?text=${encodeURIComponent(
    `Namaste! Regarding Swarnotsav, I would like to inquire about the celebration.`
  )}`;
  const telUrl = `tel:${rawNumber}`;

  return (
    <div className="mt-3 flex items-center gap-2.5 flex-wrap">
      {/* Phone Number Display Badge */}
      <span className="font-sans text-xs tracking-wider text-[#FCF6BA] font-semibold bg-[#161007] px-2.5 py-1.5 rounded-lg border border-[#BF953F]/40 shadow-inner">
        {phone}
      </span>

      {/* Two sleek, gold-plated circular action icons */}
      <div className="flex items-center gap-2">
        <GoldContactAction
          href={telUrl}
          icon={Phone}
          label={`Call ${name} at ${phone}`}
        />
        <GoldContactAction
          href={whatsappUrl}
          icon={MessageCircle}
          label={`WhatsApp message to ${name}`}
        />
      </div>
    </div>
  );
};

export const OrganisersSection = () => {
  const { topTierPairs, bottomTierIndividuals } = eventConfig.organisers;

  return (
    <section id="organisers" className="relative py-16 px-4 sm:px-6">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <span className="font-display text-xs sm:text-sm uppercase tracking-[0.35em] text-[#BF953F] font-semibold">
          Warmest Hospitality
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-gold-foil font-bold tracking-wide mt-2">
          Know The Organisers
        </h2>
        <p className="font-cormorant text-base sm:text-xl text-[#FCF6BA]/80 italic mt-2">
          The children and family hosts wholeheartedly welcoming you to the golden festivities.
        </p>
        <OrnateDivider className="w-56 mx-auto mt-4" />
      </div>

      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* ================================================================= */}
        {/* TOP TIER: 2 PAIRED DUAL-PORTRAIT ROYAL CARDS (4 PEOPLE)           */}
        {/* ================================================================= */}
        <div>
          <div className="flex items-center gap-3 mb-6 justify-center">
            <span className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#BF953F]" />
            <span className="font-display text-xs sm:text-sm tracking-[0.25em] uppercase text-[#FCF6BA] font-semibold">
              Hosting Couples • Senior Hosts
            </span>
            <span className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#BF953F]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {topTierPairs.map((pair, index) => (
              <motion.div
                key={pair.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="relative p-[1.5px] chamfer-md bg-gradient-to-br from-[#BF953F] via-[#FCF6BA]/70 to-[#AA771C] royal-card-glow"
              >
                <div className="relative chamfer-md bg-gradient-to-b from-[#140E07] via-[#0A0704] to-[#120D07] p-5 sm:p-7 border border-[#BF953F]/30 h-full flex flex-col justify-between">
                  <FiligreeCorner position="top-left" className="absolute top-2 left-2 w-6 h-6 text-[#BF953F]/60" />
                  <FiligreeCorner position="top-right" className="absolute top-2 right-2 w-6 h-6 text-[#BF953F]/60" />

                  <div>
                    {/* Header Banner */}
                    <div className="flex items-center justify-between border-b border-[#BF953F]/25 pb-3 mb-5">
                      <span className="font-display text-xs uppercase tracking-widest text-[#BF953F] font-semibold">
                        {pair.pairTitle}
                      </span>
                      <div className="flex items-center gap-1 text-[#FCF6BA]/70">
                        <Heart className="w-3.5 h-3.5 text-[#BF953F] fill-[#BF953F]" />
                      </div>
                    </div>

                    {/* Dual Portraits Row */}
                    <div className="grid grid-cols-2 gap-4">
                      {/* Person 1 */}
                      <div className="flex flex-col items-center text-center">
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-[2px] bg-gradient-to-tr from-[#BF953F] via-[#FCF6BA] to-[#AA771C] shadow-[0_0_15px_rgba(212,175,55,0.3)] mb-3">
                          <div className="w-full h-full rounded-full overflow-hidden bg-[#0A0704]">
                            <img
                              src={pair.person1.photo}
                              alt={pair.person1.name}
                              className="w-full h-full object-cover object-top filter brightness-95"
                              style={{
                                transform: `scale(${pair.person1.portraitCrop.scale}) translate(${pair.person1.portraitCrop.x}, ${pair.person1.portraitCrop.y})`
                              }}
                              onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.parentElement.classList.add('flex', 'items-center', 'justify-center', 'bg-[#181106]');
                                e.target.parentElement.innerHTML = `<span class="font-display text-lg text-[#FCF6BA]">${pair.person1.name[0]}</span>`;
                              }}
                            />
                          </div>
                        </div>
                        <h4 className="font-display text-sm sm:text-base text-gold-foil font-bold">
                          {pair.person1.name}
                        </h4>
                        <span className="text-[11px] font-sans text-[#BF953F] font-medium">
                          {pair.person1.role}
                        </span>

                        {/* Contact info if designated */}
                        {pair.person1.showContact && (
                          <ContactIntents phone={pair.person1.phone} name={pair.person1.name} />
                        )}
                      </div>

                      {/* Person 2 */}
                      <div className="flex flex-col items-center text-center">
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-[2px] bg-gradient-to-tl from-[#BF953F] via-[#FCF6BA] to-[#AA771C] shadow-[0_0_15px_rgba(212,175,55,0.3)] mb-3">
                          <div className="w-full h-full rounded-full overflow-hidden bg-[#0A0704]">
                            <img
                              src={pair.person2.photo}
                              alt={pair.person2.name}
                              className="w-full h-full object-cover object-top filter brightness-95"
                              style={{
                                transform: `scale(${pair.person2.portraitCrop.scale}) translate(${pair.person2.portraitCrop.x}, ${pair.person2.portraitCrop.y})`
                              }}
                              onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.parentElement.classList.add('flex', 'items-center', 'justify-center', 'bg-[#181106]');
                                e.target.parentElement.innerHTML = `<span class="font-display text-lg text-[#FCF6BA]">${pair.person2.name[0]}</span>`;
                              }}
                            />
                          </div>
                        </div>
                        <h4 className="font-display text-sm sm:text-base text-gold-foil font-bold">
                          {pair.person2.name}
                        </h4>
                        <span className="text-[11px] font-sans text-[#BF953F] font-medium">
                          {pair.person2.role}
                        </span>

                        {/* Contact info if designated */}
                        {pair.person2.showContact && (
                          <ContactIntents phone={pair.person2.phone} name={pair.person2.name} />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Note */}
                  <div className="mt-5 pt-3 border-t border-[#BF953F]/20 text-center">
                    <p className="font-sans text-xs text-[#FCF6BA]/75 italic">
                      ✨ {pair.cardNote}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ================================================================= */}
        {/* BOTTOM TIER: 3 INDIVIDUAL ROYAL PORTRAIT CARDS (3 CHILDREN)       */}
        {/* ================================================================= */}
        <div>
          <div className="flex items-center gap-3 mb-6 justify-center">
            <span className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#BF953F]" />
            <span className="font-display text-xs sm:text-sm tracking-[0.25em] uppercase text-[#FCF6BA] font-semibold">
              The Enthusiastic Little Ones!
            </span>
            <span className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#BF953F]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {bottomTierIndividuals.map((person, index) => (
              <motion.div
                key={person.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className="relative p-[1.5px] chamfer-sm bg-gradient-to-br from-[#BF953F]/70 via-[#FCF6BA]/80 to-[#AA771C]/70 royal-card-glow flex flex-col"
              >
                <div className="relative chamfer-sm bg-gradient-to-b from-[#140E07] via-[#0A0704] to-[#120D07] p-5 sm:p-6 border border-[#BF953F]/30 flex-1 flex flex-col justify-between items-center text-center">
                  <FiligreeCorner position="top-right" className="absolute top-2 right-2 w-5 h-5 text-[#BF953F]/50" />
                  
                  <div className="w-full flex flex-col items-center">
                    {/* Portrait */}
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-[2px] bg-gradient-to-tr from-[#BF953F] via-[#FCF6BA] to-[#AA771C] shadow-[0_0_15px_rgba(212,175,55,0.3)] mb-3">
                      <div className="w-full h-full rounded-full overflow-hidden bg-[#0A0704]">
                        <img
                          src={person.photo}
                          alt={person.name}
                          className="w-full h-full object-cover object-top filter brightness-95"
                          style={{
                            transform: `scale(${person.portraitCrop.scale}) translate(${person.portraitCrop.x}, ${person.portraitCrop.y})`
                          }}
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.parentElement.classList.add('flex', 'items-center', 'justify-center', 'bg-[#181106]');
                            e.target.parentElement.innerHTML = `<span class="font-display text-lg text-[#FCF6BA]">${person.name[0]}</span>`;
                          }}
                        />
                      </div>
                    </div>

                    {/* Name & Relation */}
                    <h4 className="font-display text-base sm:text-lg text-gold-foil font-bold">
                      {person.name}
                    </h4>
                    <span className="text-xs font-serif text-[#FCF6BA]/90 italic mt-0.5">
                      {person.relation}
                    </span>

                    {/* Role Badge */}
                    <span className="mt-2 inline-block px-2.5 py-0.5 rounded-full text-[11px] font-sans font-semibold tracking-wider uppercase bg-[#BF953F]/15 text-[#FCF6BA] border border-[#BF953F]/35">
                      {person.role}
                    </span>

                    {/* Description */}
                    <p className="font-sans text-xs text-[#FCF6BA]/75 mt-3 leading-relaxed">
                      {person.desc}
                    </p>
                  </div>

                  {/* Direct Contact Intent if designated */}
                  {person.showContact && (
                    <div className="mt-4 pt-3 border-t border-[#BF953F]/20 w-full flex flex-col items-center">
                      <span className="text-[10px] uppercase tracking-wider text-[#BF953F] font-semibold mb-1">
                        Coordinator Direct Line
                      </span>
                      <ContactIntents phone={person.phone} name={person.name} />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
