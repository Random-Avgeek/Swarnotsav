import React from 'react';
import { RoyalBackground } from './components/RoyalBackground';
import { RoyalHeader } from './components/RoyalHeader';
import { HeroSection } from './components/HeroSection';
import { SpotlightCard } from './components/SpotlightSection';
import { HighlightsTimeline } from './components/HighlightsTimeline';
import { VenueMapSection } from './components/VenueMapSection';
import { OrganisersSection } from './components/OrganisersSection';
import { RoyalFooter } from './components/RoyalFooter';
import { AudioBlessingPlayer } from './components/AudioBlessingPlayer';
import { OrnateDivider } from './components/Ornaments';
import { eventConfig } from './data/eventConfig';

export function App() {
  const { husband, wife } = eventConfig.couple;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen text-[#FCF6BA] selection:bg-[#BF953F]/30 selection:text-[#FCF6BA] bg-[#050505]">
      {/* 60fps Golden Dust Particles & SVG Silk Ribbons Background */}
      <RoyalBackground />

      {/* Royal Header Navigation */}
      <RoyalHeader onNavigate={scrollToSection} />

      {/* Audio Blessing & Ambiance Toggle */}
      <AudioBlessingPlayer />

      {/* Framed Royal Scroll Container (max-w-5xl with ornate side-filigree accents on widescreen) */}
      <div className="relative z-10 max-w-5xl mx-auto px-3 sm:px-6 pt-16">
        
        {/* Subtle Widescreen Ornate Side-Filigree Accents */}
        <div className="hidden xl:block fixed left-4 top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-[#BF953F]/40 to-transparent pointer-events-none">
          <div className="absolute top-1/2 -left-2 text-[#BF953F]/50 text-xs">✦</div>
        </div>
        <div className="hidden xl:block fixed right-4 top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-[#BF953F]/40 to-transparent pointer-events-none">
          <div className="absolute top-1/2 -right-2 text-[#BF953F]/50 text-xs">✦</div>
        </div>

        {/* 1. HERO SECTION ("Swarnotsav") */}
        <div id="hero">
          <HeroSection 
            onScrollToHighlights={() => scrollToSection('highlights')} 
            onScrollToVenue={() => scrollToSection('venue')} 
          />
        </div>

        {/* Transitional Royal Divider */}
        <div id="couple" className="pt-6">
          <div className="text-center max-w-2xl mx-auto px-4">
            <span className="font-display text-xs sm:text-sm uppercase tracking-[0.35em] text-[#BF953F] font-semibold">
              The Golden Couple
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-gold-foil font-bold tracking-wide mt-2">
              Five Decades of Devotion
            </h2>
            <p className="font-cormorant text-base sm:text-xl text-[#FCF6BA]/80 italic mt-2">
              Unending honor, grace, honesty, understanding and most importantly love & affection followed since 1976
            </p>
            <OrnateDivider className="w-48 mx-auto mt-4" />
          </div>
        </div>

        {/* 2. THE GROOM (50 Years Ago / Male Focus) */}
        <section id="groom" className="py-4">
          <SpotlightCard
            person={husband}
            reverse={false}
            badgeTitle="The Groom • 50 Golden Years"
            devanagariLabel="वर • स्तम्भ एवं विवेक"
          />
        </section>

        {/* 3. THE BRIDE (50 Years Ago / Female Focus - Alternating alignment on desktop) */}
        <section id="bride" className="py-4">
          <SpotlightCard
            person={wife}
            reverse={true}
            badgeTitle="The Bride • 50 Golden Years"
            devanagariLabel="वधू • अनुकम्पा एवं अनुग्रह"
          />
        </section>

        {/* 4. EVENT HIGHLIGHTS & TIMELINE */}
        <HighlightsTimeline />

        {/* 5. VENUE DETAILS & COMPACT INTERACTIVE MAP */}
        <VenueMapSection />

        {/* 6. KNOW THE ORGANISERS (7 HOSTS) */}
        <OrganisersSection />

      </div>

      {/* Royal Benediction & Dedication Footer */}
      <RoyalFooter />
    </div>
  );
}

export default App;
