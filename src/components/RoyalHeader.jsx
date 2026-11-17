import React, { useState, useEffect } from 'react';
import { Calendar, Sparkles, Heart, Menu, X } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';
import { AuspiciousSymbol } from './Ornaments';

export const RoyalHeader = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "The Couple", id: "couple" },
    { label: "Highlights", id: "highlights" },
    { label: "Venue & Map", id: "venue" },
    { label: "Organisers", id: "organisers" },
  ];

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  const handleAddToCalendar = () => {
    // Generate Google Calendar Link for the 50th Anniversary
    const startTime = "20261122T060000Z";
    const endTime = "20261122T110000Z";
    const title = encodeURIComponent(`${eventConfig.title} - 50th Golden Wedding Anniversary`);
    const details = encodeURIComponent(
      `Celebrating 50 Golden Years of Matrimony for Shri ${eventConfig.couple.husband.name} & Smt. ${eventConfig.couple.wife.name}.\nVenue: ${eventConfig.venue.name}, ${eventConfig.venue.fullAddress}`
    );
    const location = encodeURIComponent(`${eventConfig.venue.name}, ${eventConfig.venue.fullAddress}`);
    const gCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startTime}/${endTime}&details=${details}&location=${location}`;
    window.open(gCalUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-[#080603]/90 backdrop-blur-md py-2.5 shadow-[0_4px_25px_rgba(0,0,0,0.8)] border-b border-[#BF953F]/30' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        
        {/* Brand Crest & Title */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 text-left group"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full p-[1px] bg-gradient-to-tr from-[#BF953F] to-[#FCF6BA]">
            <div className="w-full h-full rounded-full bg-[#120E07] flex items-center justify-center">
              <AuspiciousSymbol className="w-5 h-5 text-[#FCF6BA]" />
            </div>
          </div>
          <div>
            <span className="font-display text-base sm:text-lg font-bold text-gold-foil tracking-wider block leading-none">
              {eventConfig.title}
            </span>
            <span className="text-[10px] font-sans text-[#BF953F] tracking-[0.25em] uppercase font-semibold">
              50 Years • 1976–2026
            </span>
          </div>
        </button>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className="font-sans text-xs uppercase tracking-widest text-[#FCF6BA]/80 hover:text-[#FCF6BA] transition-colors relative group py-1"
            >
              <span>{link.label}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-[#BF953F] to-[#FCF6BA] group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </nav>

        {/* Action Button: Add to Calendar */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleAddToCalendar}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-sans font-semibold uppercase tracking-wider bg-gradient-to-r from-[#1E170A] to-[#120D06] border border-[#BF953F]/60 text-[#FCF6BA] hover:border-[#FCF6BA] transition-all shadow-[0_0_15px_rgba(212,175,55,0.2)]"
          >
            <Calendar className="w-3.5 h-3.5 text-[#BF953F]" />
            <span>Save The Date</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-[#140F08] border border-[#BF953F]/40 text-[#FCF6BA]"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A0704]/95 backdrop-blur-xl border-b border-[#BF953F]/40 px-6 py-5 shadow-2xl animate-in slide-in-from-top duration-300">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className="font-sans text-sm tracking-widest uppercase text-[#FCF6BA] text-left py-2 border-b border-[#BF953F]/15 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-[#BF953F] text-xs">✦</span>
              </button>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleAddToCalendar();
              }}
              className="mt-2 flex items-center justify-center gap-2 py-3 rounded-lg bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#AA771C] text-[#120D07] font-sans font-bold text-xs uppercase tracking-widest shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>Add to Google Calendar</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
