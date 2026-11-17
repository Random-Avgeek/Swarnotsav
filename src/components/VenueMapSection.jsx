import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Calendar, 
  Clock, 
  Shirt, 
  Car, 
  ExternalLink, 
  Navigation, 
  Copy, 
  Check, 
  Sparkles,
  Compass
} from 'lucide-react';
import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';
import { eventConfig } from '../data/eventConfig';
import { OrnateButton } from './OrnateButton';
import { FiligreeCorner, OrnateDivider } from './Ornaments';

export const VenueMapSection = () => {
  const { venue, darkGoldMapStyle } = eventConfig;
  const [copied, setCopied] = useState(false);

  // Check API key from Vite environment
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const isApiKeyConfigured = Boolean(apiKey && apiKey.trim().length > 5 && !apiKey.includes('YOUR_API_KEY'));

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${venue.coordinates.lat},${venue.coordinates.lng}`;

  const copyAddress = () => {
    navigator.clipboard.writeText(`${venue.name}, ${venue.fullAddress}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="venue" className="relative py-16 px-4 sm:px-6">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <span className="font-display text-xs sm:text-sm uppercase tracking-[0.35em] text-[#BF953F] font-semibold">
          Sacred Gathering
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-gold-foil font-bold tracking-wide mt-2">
          Venue & Location Details
        </h2>
        <p className="font-cormorant text-base sm:text-xl text-[#FCF6BA]/80 italic mt-2">
          We await your gracious presence to bless the golden couple on this auspicious evening.
        </p>
        <OrnateDivider className="w-52 mx-auto mt-4" />
      </div>

      {/* Regal Crest Card Container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.9 }}
        className="relative max-w-4xl mx-auto"
      >
        {/* Heraldic Gold Border Frame */}
        <div className="relative p-[1.5px] chamfer-md bg-gradient-to-br from-[#BF953F] via-[#FCF6BA] to-[#AA771C] royal-card-glow overflow-hidden">
          
          {/* Inner Content Card */}
          <div className="relative chamfer-md bg-gradient-to-b from-[#140E07] via-[#0A0704] to-[#120D07] p-6 sm:p-10 md:p-12 border border-[#BF953F]/30">
            
            {/* Filigree Corner Accents */}
            <FiligreeCorner position="top-left" className="absolute top-3 left-3 w-8 h-8 text-[#FCF6BA]/70" />
            <FiligreeCorner position="top-right" className="absolute top-3 right-3 w-8 h-8 text-[#FCF6BA]/70" />
            <FiligreeCorner position="bottom-left" className="absolute bottom-3 left-3 w-8 h-8 text-[#FCF6BA]/70" />
            <FiligreeCorner position="bottom-right" className="absolute bottom-3 right-3 w-8 h-8 text-[#FCF6BA]/70" />

            {/* Regal Crest Header */}
            <div className="flex flex-col items-center text-center mb-8">
              <div className="w-12 h-12 rounded-full p-[1px] bg-gradient-to-tr from-[#BF953F] to-[#FCF6BA] mb-3 flex items-center justify-center shadow-[0_0_15px_rgba(252,246,186,0.4)]">
                <div className="w-full h-full rounded-full bg-[#120E07] flex items-center justify-center text-[#FCF6BA]">
                  <Compass className="w-6 h-6 text-[#FCF6BA]" />
                </div>
              </div>
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-[#BF953F] font-semibold">
                Official Reception Venue
              </span>
              <h3 className="font-display text-2xl sm:text-3xl md:text-4xl text-gold-foil font-bold mt-1">
                {venue.name}
              </h3>
              <p className="font-cormorant text-lg text-[#FCF6BA] italic mt-0.5">
                {venue.hallName}
              </p>
            </div>

            {/* Logistics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-8">
              
              {/* Full Address Card */}
              <div className="p-4 sm:p-5 rounded-xl bg-[#0E0A05]/90 border border-[#BF953F]/25 flex items-start gap-3.5">
                <div className="p-2 rounded-lg bg-[#BF953F]/15 border border-[#BF953F]/30 text-[#FCF6BA] flex-shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 text-[#FCF6BA]" />
                </div>
                <div className="flex-1">
                  <span className="text-xs uppercase tracking-wider text-[#BF953F] font-semibold block">
                    Address & Landmark
                  </span>
                  <p className="font-sans text-xs sm:text-sm text-[#FCF6BA]/90 mt-1 leading-relaxed">
                    {venue.fullAddress}
                  </p>
                  <p className="font-sans text-[11px] text-[#BF953F] mt-1 font-medium">
                    📍 {venue.landmark}
                  </p>
                  <button
                    onClick={copyAddress}
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-[#FCF6BA] hover:text-white transition-colors bg-[#1A1308] px-2.5 py-1 rounded border border-[#BF953F]/40"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Address Copied!' : 'Copy Full Address'}</span>
                  </button>
                </div>
              </div>

              {/* Date & Time Card */}
              <div className="p-4 sm:p-5 rounded-xl bg-[#0E0A05]/90 border border-[#BF953F]/25 flex items-start gap-3.5">
                <div className="p-2 rounded-lg bg-[#BF953F]/15 border border-[#BF953F]/30 text-[#FCF6BA] flex-shrink-0 mt-0.5">
                  <Calendar className="w-5 h-5 text-[#FCF6BA]" />
                </div>
                <div className="flex-1">
                  <span className="text-xs uppercase tracking-wider text-[#BF953F] font-semibold block">
                    Date & Muhurat
                  </span>
                  <p className="font-sans text-sm sm:text-base font-semibold text-[#FCF6BA] mt-1">
                    {venue.date}
                  </p>
                  <div className="flex items-center gap-1.5 text-xs text-[#BF953F] mt-1 font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{venue.time}</span>
                  </div>
                </div>
              </div>

              {/* Dress Code Card */}
              <div className="p-4 sm:p-5 rounded-xl bg-[#0E0A05]/90 border border-[#BF953F]/25 flex items-start gap-3.5">
                <div className="p-2 rounded-lg bg-[#BF953F]/15 border border-[#BF953F]/30 text-[#FCF6BA] flex-shrink-0 mt-0.5">
                  <Shirt className="w-5 h-5 text-[#FCF6BA]" />
                </div>
                <div className="flex-1">
                  <span className="text-xs uppercase tracking-wider text-[#BF953F] font-semibold block">
                    Royal Dress Code
                  </span>
                  <p className="font-sans text-xs sm:text-sm text-[#FCF6BA]/90 mt-1 leading-relaxed">
                    {venue.dressCode}
                  </p>
                </div>
              </div>

              {/* Parking & Arrival */}
              <div className="p-4 sm:p-5 rounded-xl bg-[#0E0A05]/90 border border-[#BF953F]/25 flex items-start gap-3.5">
                <div className="p-2 rounded-lg bg-[#BF953F]/15 border border-[#BF953F]/30 text-[#FCF6BA] flex-shrink-0 mt-0.5">
                  <Car className="w-5 h-5 text-[#FCF6BA]" />
                </div>
                <div className="flex-1">
                  <span className="text-xs uppercase tracking-wider text-[#BF953F] font-semibold block">
                    Guest Valet & Parking
                  </span>
                  <p className="font-sans text-xs sm:text-sm text-[#FCF6BA]/90 mt-1 leading-relaxed">
                    {venue.parking}
                  </p>
                </div>
              </div>

            </div>

            {/* Compact Framed Google Map Canvas (h-[280px] md:h-[350px], NOT full-screen) */}
            <div className="relative my-6">
              
              {/* Outer Golden Map Frame */}
              <div className="p-[2px] rounded-xl bg-gradient-to-r from-[#AA771C] via-[#FCF6BA] to-[#BF953F] shadow-[0_0_20px_rgba(191,149,63,0.25)]">
                <div className="relative w-full h-[280px] md:h-[350px] rounded-[10px] overflow-hidden bg-[#0A0704]">
                  
                  {isApiKeyConfigured ? (
                    /* Live Google Map via @vis.gl/react-google-maps */
                    <APIProvider apiKey={apiKey}>
                      <Map
                        defaultCenter={venue.coordinates}
                        defaultZoom={venue.mapZoom}
                        gestureHandling="cooperative"
                        disableDefaultUI={true}
                        streetViewControl={false}
                        mapTypeControl={false}
                        fullscreenControl={false}
                        styles={darkGoldMapStyle}
                        className="w-full h-full"
                      >
                        <Marker 
                          position={venue.coordinates}
                          title={venue.name}
                        />
                      </Map>
                    </APIProvider>
                  ) : (
                    /* Ornate Obsidian & Gold Fallback View when API key is pending */
                    <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#120D07] via-[#080603] to-[#120D07]">
                      {/* Decorative grid pattern */}
                      <div 
                        className="absolute inset-0 opacity-15"
                        style={{
                          backgroundImage: `radial-gradient(#BF953F 1px, transparent 1px)`,
                          backgroundSize: '24px 24px'
                        }}
                      />

                      {/* Pulsing Venue Marker Pin */}
                      <div className="relative z-10 mb-3">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#BF953F] via-[#FCF6BA] to-[#AA771C] p-[2px] shadow-[0_0_25px_rgba(252,246,186,0.6)] animate-pulse">
                          <div className="w-full h-full rounded-full bg-[#120D06] flex items-center justify-center text-[#FCF6BA]">
                            <MapPin className="w-7 h-7 text-[#FCF6BA] drop-shadow-[0_0_8px_rgba(252,246,186,0.8)]" />
                          </div>
                        </div>
                      </div>

                      <div className="relative z-10 max-w-md">
                        <span className="font-sans text-[11px] uppercase tracking-widest text-[#BF953F] font-semibold bg-[#1F170A] px-3 py-0.5 rounded-full border border-[#BF953F]/40">
                          Coordinates: {venue.coordinates.lat}° N, {venue.coordinates.lng}° E
                        </span>
                        <h4 className="font-display text-lg sm:text-xl text-gold-foil font-bold mt-2">
                          {venue.name}
                        </h4>
                        <p className="font-sans text-xs text-[#FCF6BA]/75 mt-1 line-clamp-2">
                          {venue.fullAddress}
                        </p>
                      </div>

                      {/* Map Status Notice */}
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] text-[#FCF6BA]/50 font-sans">
                        <span>✨ Google Maps Interactive Ready</span>
                        <span>Cooperative Touch Enabled</span>
                      </div>
                    </div>
                  )}

                  {/* Subtle Corner Vignette */}
                  <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_25px_rgba(0,0,0,0.6)]" />
                </div>
              </div>

            </div>

            {/* Direct Intent Button Below Map Canvas */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6">
              <OrnateButton
                href={googleMapsUrl}
                variant="goldSolid"
                size="lg"
                icon={Navigation}
                ariaLabel="Open in Google Maps for Turn-by-Turn Navigation"
              >
                Open in Google Maps
              </OrnateButton>

              <OrnateButton
                onClick={copyAddress}
                variant="secondary"
                size="md"
                icon={Copy}
              >
                {copied ? "Address Copied!" : "Copy Navigation Link"}
              </OrnateButton>
            </div>

          </div>
        </div>
      </motion.div>
    </section>
  );
};
