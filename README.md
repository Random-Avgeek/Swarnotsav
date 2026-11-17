# Swarnotsav (स्वर्णोत्सव) ✦ 50th Golden Wedding Anniversary Web Application

A royal, frontend-only responsive web application commemorating 50 glorious years of matrimony, devotion, and sacred togetherness.

Built with **React (Vite)**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **`@vis.gl/react-google-maps`**.

---

## ⚜️ Design System & Royal Aesthetics

- **Backdrop & Glow:** Deep obsidian-to-charcoal gradient (`#050505` to `#140F07`) with ambient radial gold lighting.
- **Background Motion:** 60fps golden dust canvas particles and gentle flowing translucent SVG silk ribbons.
- **Typography:**
  - `Cinzel Decorative`: Grand royal titles and Sanskrit crest headers.
  - `Cormorant Garamond`: Poetic subtitles, benedictions, and vows.
  - `Plus Jakarta Sans`: High-legibility numbers, itineraries, and coordinates.
- **Heraldic Action Badges:** Zero plain or corporate buttons. Every action is an ornate badge with chamfered corners, double metallic gold filigree borders, and tactile micro-interactions.
- **Widescreen Scroll Layout:** Seamlessly scales from mobile-first touch targets (`≥ 44px`) into a framed royal scroll layout with side-filigree accents on widescreen monitors.

---

## 📜 Page Sections (In Exact Sequence)

1. **Hero Section ("Swarnotsav"):**
   - Auspicious Sanskrit shloka (*॥ यदेतद्धृदयं तव तदस्तु हृदयं मम ॥*) and 50th Jubilee crest.
   - Grand metallic gold shimmering "Swarnotsav" display title.
   - **Centerpiece:** Interlocking circular gold-rimmed portrait frames joined by a gently pulsing golden heart emblem.
   - Tactile action badges ("View Celebrations", "Venue & Directions", and celebratory gold confetti shower).
2. **The Groom (50 Years Ago / Male Focus):**
   - Dedicated royal spotlight card honoring Shri Rameshwar Prasad Sharma's 50-year journey, patriarchal strength, core virtues, and personal quote.
3. **The Bride (50 Years Ago / Female Focus):**
   - Dedicated royal spotlight card honoring Smt. Kaushalya Devi Sharma's grace, boundless warmth, heirloom traditions, and personal quote (alternating layout on desktop).
4. **Event Highlights & Timeline:**
   - An ornate vertical golden timeline with illuminated parchment cards detailing:
     - *Welcome & Traditional Tilak* (05:30 PM)
     - *Golden Vows Renewal & Swarna Varmala* (06:45 PM)
     - *Cultural Evening & Family Felicitation* (08:00 PM)
     - *Royal Shahi Dawat & Grand Feast* (09:15 PM)
5. **Venue Details & Compact Interactive Map:**
   - Regal crest card displaying venue name, hall, address, date, time, landmark, dress code, and valet parking.
   - Compact framed Google Map canvas (`h-[280px] md:h-[350px]`, `gestureHandling: "cooperative"`).
   - Custom **dark obsidian and gold JSON map styling**.
   - Direct royal **"Open in Google Maps"** intent button linking to `https://www.google.com/maps/search/?api=1&query=LAT,LNG`.
6. **Know the Organisers (7 Hosts):**
   - **Top Tier (2 Pairs / 4 People):** Two paired dual-portrait royal cards (Elder Son & Daughter-in-law; Younger Son & Daughter-in-law).
   - **Bottom Tier (3 Individuals):** Three individual royal portrait cards for the couple's 3 children.
   - **Direct Contact Intents:** 3 designated hosts display phone numbers followed immediately by sleek, gold-plated circular **Dial** (`tel:+91...`) and **WhatsApp** (`https://wa.me/...`) action buttons.

---

## 🛠️ Project Structure

```
Swarnotsav/
├── src/
│   ├── components/
│   │   ├── AudioBlessingPlayer.jsx   # Ambient auspicious Tanpura/Swara audio player (Web Audio API)
│   │   ├── HeroSection.jsx           # Section 1: Hero, interlocking portraits & gold heart
│   │   ├── HighlightsTimeline.jsx    # Section 4: Vertical golden timeline & illuminated cards
│   │   ├── OrganisersSection.jsx     # Section 6: Top & bottom tier hosts + Dial/WhatsApp intents
│   │   ├── Ornaments.jsx             # SVG Filigree corners, auspicious symbols & mandalas
│   │   ├── OrnateButton.jsx          # Heraldic chamfered double-filigree action badges
│   │   ├── RoyalBackground.jsx       # 60fps golden sparkles canvas & SVG silk ribbons
│   │   ├── RoyalFooter.jsx           # Sanskrit benediction & family dedication
│   │   ├── RoyalHeader.jsx           # Floating glass crest nav + Save The Date calendar intent
│   │   ├── SpotlightSection.jsx      # Sections 2 & 3: Groom & Bride royal cards
│   │   └── VenueMapSection.jsx       # Section 5: Crest card + framed dark-gold Google Map
│   ├── data/
│   │   └── eventConfig.js            # Central configuration for texts, dates, photos, venue & hosts
│   ├── App.jsx                       # Master page layout in exact specified section order
│   ├── index.css                     # Chamfer clips, gold foil gradients, royal card glows
│   └── main.jsx
├── public/
│   └── swarnotsav-crest.svg          # Royal favicon & crest emblem
├── .env.example                      # Template for Google Maps API Key
├── index.html                        # Google fonts (Cinzel Decorative, Cormorant Garamond, Plus Jakarta)
├── tailwind.config.js
└── package.json
```

---

## ⚙️ How to Customize with Your Own Text & Photos

All configurable celebration details are centralized in:
👉 [`src/data/eventConfig.js`](file:///c:/Users/rando/projects/helloworld/Swarnotsav/src/data/eventConfig.js)

1. **Couple Photos & Names:** Update `couple.husband` and `couple.wife` (names, titles, bio, photo URLs, quotes).
2. **Event Itinerary:** Modify or add entries in `highlights` array (times, titles, descriptions).
3. **Venue & Coordinates:** Update `venue` object with your venue name, full address, and `{ lat, lng }` coordinates.
4. **Organisers:** Update `organisers.topTierPairs` and `organisers.bottomTierIndividuals` with your family members' names, roles, photos, and phone numbers.

---

## 🗺️ Google Maps API Key Setup

1. Copy `.env.example` to `.env` (or edit `.env` directly):
   ```env
   VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
   ```
2. Enable the **Maps JavaScript API** in your Google Cloud Console.
3. *Note:* If no API key is provided, the map automatically renders a dark obsidian-and-gold fallback view with venue coordinates, pin marker, and the direct "Open in Google Maps" navigation intent without errors.

---

## 🚀 Deploying with GitHub and Vercel

1. Keep `.env` local. It is excluded by `.gitignore`; commit `.env.example` only, which contains no key.
2. Push this project to the `Swarnotsav` GitHub repository.
3. In Vercel, import the GitHub repository. Vercel should detect Vite automatically; use:
   - Build command: `npm run build`
   - Output directory: `dist`
4. In the Vercel project's **Settings → Environment Variables**, add `VITE_GOOGLE_MAPS_API_KEY` and select the environments where it should be available. Redeploy after adding or changing it.

Vite's `VITE_` variables are included in client-side assets, so this key is not a server-side secret. Restrict it in Google Cloud to the Maps JavaScript API and the deployed site's allowed HTTP referrers.

---

## 🚀 Running the Project Locally

```bash
# Install dependencies
npm install

# Start Vite development server
npm run dev

# Build for production
npm run build
```
