/**
 * SWARNOTSAV - 50th Golden Wedding Anniversary
 * Centralized Configuration File
 * 
 * Easily customize text, dates, venue coordinates, images, and organizer details.
 * All paths and links are cleanly managed here.
 */

export const eventConfig = {
  // Celebration Meta
  title: "Swarnotsav",
  devanagariTitle: "स्वर्णोत्सव",
  tagline: "Celebrating 50 Glorious Years of Matrimony",
  devanagariMotto: "॥ यदेतद्धृदयं तव तदस्तु हृदयं मम ॥", // "May what is your heart become my heart"
  blessingIntro: "With the divine blessings of our ancestors and elders, we joyously invite you to celebrate the Golden Jubilee of love, devotion, and sacred companionship.",
  anniversaryYears: "50",
  celebrationYearsSpan: "1976 — 2026",

  // Couple Details
  couple: {
    husband: {
      title: "Shri",
      name: "Dinesh Kumar Bhatnagar",
      shortName: "",
      role: "The Pillar of Strength & Wisdom",
      era: "1976-Present",
      // Curated high quality portraits of dignified Indian elders
      photo: "/Dinesh.jpg",
      portraitCrop: { scale: 1.85, x: "22%", y: "20%" },
      portraitAlt: "Portrait of Shri Dinesh Kumar Bhatnagar",
      bio: "Since the very beginnings, a humble and direct personality. Compassion flowing through the heart and wits that give the sophists a run for their money. His journey through the years is full of learnings, integrity and wisdom. In dark he is the guiding light emboldening the path to reality.",
      coreValues: [
        { label: "Unwavering Integrity", desc: "A lifetime of principled actions and quiet courage." },
        { label: "Generous Warmth", desc: "An open door and a welcoming heart for all who arrive." },
        { label: "Patriarchal Anchor", desc: "The enduring compass steering the family with love." }
      ],
      quote: "Let eternal love, willingness to listen and transparency be the driving force and no power, earthly or unearthly, can surpass the relationship."
    },
    wife: {
      title: "Smt.",
      name: "Manju Bhatnagar",
      shortName: "",
      role: "The Soul of Grace & Compassion",
      era: "1976-Present",
      photo: "/Manju.jpg",
      portraitCrop: { scale: 1.00, x: "00%", y: "0%" },
      portraitAlt: "Portrait of Smt. Manju Bhatnagar",
      bio: "The gentle soul who turned a house into a true home, filling every corner with warmth, patience, and quiet strength. With her radiant smile, effortless hospitality, and culinary magic, she has kept family traditions alive while binding every generation together in love.",
      coreValues: [
        { label: "Poise & Patience", desc: "Meeting every turn of life with calm composure and a reassuring smile." },
        { label: "Selfless Affection", desc: "A boundless sanctuary of care, warmth, and blessings for children and elders alike." },
        { label: "Keeper of Traditions", desc: "Preserving our family sanskaars, festive spirit, and cherished recipes across decades." }
      ],
      quote: "Fifty years have passed like fifty verses of a divine hymn—each note richer, sweeter, and deeper with every shared prayer."
    },
    jointPhoto: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
    jointMemoryCaption: "Fifty Years of Saath, Sanskaar & Shared Blessings"
  },

  // Event Highlights & Timeline
  highlights: [
    {
      id: "welcome",
      time: "11:30 AM",
      title: "The Beginnings",
      subheading: "Heralding the Arrival of our Esteemed Guests",
      description: "Guests arrive and take a seat, enjoying the hospitality and the taking in the mesmerizing aura of the venue.",
      icon: "Sparkles",
      dressCodeBadge: "Traditional Welcome"
    },
    {
      id: "Jaimal",
      time: "12:30 PM",
      title: "Renewal of Vows",
      subheading: "The Re-affirmation of Sacred Saptapadi",
      description: "Reaffirmed shall be the vows taken. Reignited will be the love that began 50 years ago. Sanctified shall be the journey again after 5 decades.",
      icon: "HeartHandshake",
      dressCodeBadge: "Sacred Ceremony"
    },
    {
      id: "Speeches and Performances",
      time: "1:30 PM",
      title: "Family Felicitation",
      subheading: "Nostalgic Tributes, Dances & Performances",
      description: "Reminiscing the golden journey. From the thread through which we are all bound. Acknowledging the time from then till now. Listen from the Bride & the Groom themselves.",
      icon: "Conversation",
      dressCodeBadge: "Royal Entertainment"
    },
    {
      id: "Lunch",
      time: "2:30 PM",
      title: "Grand Feast",
      subheading: "A Lavish Celebration to celebrate the golden Ardhashatak",
      description: "Purely Vegetarian royal feast to celebrate the forthcoming of this opportunity. Forget the fitness and enjoy the delicacies",
      icon: "UtensilsCrossed",
      dressCodeBadge: "Gourmet Banquet"
    }
  ],

  // Venue & Logistics
  venue: {
    name: "AAIOI Officer's Institute",
    hallName: "Gagan Hall",
    date: "Sunday, 22nd November 2026",
    time: "From 11:30 AM Onwards",
    fullAddress: "Gagan Hall, AAIOI Club, Safdurjung Airport, New Delhi-110023, India",
    landmark: "Safdurjung Airport",
    dressCode: "Kurta Pajamas, Western Formals, pack some woolens too",
    parking: "Right outside the venue.",
    coordinates: {
      lat: 28.58271673946426,
      lng: 77.20276874609696
    },
    mapZoom: 15
  },

  // Organisers / Hosts
  // 7 Hosts organized in 2 Tiers:
  // - Top Tier: 2 Paired Cards (Elder Son & Daughter-in-law, Younger Son & Daughter-in-law)
  // - Bottom Tier: 3 Individual Cards (Children)
  // Across the 7, 3 designated hosts provide direct phone / WhatsApp contact
  organisers: {
    topTierPairs: [
      {
        id: "pair-1",
        pairTitle: "Elder Daughter & Son-in-Law",
        person1: {
          name: "Ruchi Bhatnagar",
          role: "Daughter",
          photo: "/Ruchi.jpg",
          portraitCrop: { scale: 1.8, x: "-10%", y: "8%" },
          phone: "+91 9891912371",
          showContact: true
        },
        person2: {
          name: "Ashish Bhatnagar",
          role: "Son-in-law",
          photo: "/Ashish.jpg",
          portraitCrop: { scale: 1.4, x: "10%", y: "-5%" },
          phone: "+91 9891259191",
          showContact: true
        },
        cardNote: "Looking forward to seeing you there."
      },
      {
        id: "pair-2",
        pairTitle: "Younger Son & Daughter-in-law",
        person1: {
          name: "Ankur Bhatnagar",
          role: "Son",
          photo: "/Ankur.jpg",
          portraitCrop: { scale: 1.8, x: "0%", y: "20%" },
          phone: "+1 (437) 236-7587",
          showContact: false
        },
        person2: {
          name: "Neha Bhatnagar",
          role: "Daughter-in-law",
          photo: "/Neha.jpg",
          portraitCrop: { scale: 2.4, x: "14%", y: "17%" },
          phone: null,
          showContact: false
        },
        cardNote: "Wishing for you to attend and enjoy."
      }
    ],
    bottomTierIndividuals: [
      {
        id: "ind-1",
        name: "Arush Bhatnagar",
        relation: "Eldest Grandson",
        role: "At your service",
        photo: "/Arush.jpg",
        portraitCrop: { scale: 3, x: "-5%", y: "-15%" },
        phone: "+919625675154",
        showContact: true,
        desc: "Your comfort is my reward."
      },
      {
        id: "ind-2",
        name: "Pratyush Bhatnagar",
        relation: "Younger Grandson",
        role: "See you there",
        photo: "/Pratyush.jpg",
        portraitCrop: { scale: 1.5, x: "5%", y: "4%" },
        phone: null,
        showContact: false,
        desc: ""
      },
      {
        id: "ind-3",
        name: "Anika Bhatnagar",
        relation: "Granddaughter",
        role: "Awaiting your Attendance",
        photo: "/Anika.jpg",
        portraitCrop: { scale: 2.5, x: "15%", y: "-10%" },
        phone: null,
        showContact: false,
        desc: ""
      }
    ]
  },

  // Custom Obsidian & Gold Map Styling for Google Maps
  darkGoldMapStyle: [
    { elementType: "geometry", stylers: [{ color: "#0c0a06" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#0c0a06" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#d4af37" }] },
    {
      featureType: "administrative.locality",
      elementType: "labels.text.fill",
      stylers: [{ color: "#fcf6ba" }]
    },
    {
      featureType: "poi",
      elementType: "labels.text.fill",
      stylers: [{ color: "#b38728" }]
    },
    {
      featureType: "poi.park",
      elementType: "geometry",
      stylers: [{ color: "#141108" }]
    },
    {
      featureType: "poi.park",
      elementType: "labels.text.fill",
      stylers: [{ color: "#8a6014" }]
    },
    {
      featureType: "road",
      elementType: "geometry",
      stylers: [{ color: "#241c10" }]
    },
    {
      featureType: "road",
      elementType: "geometry.stroke",
      stylers: [{ color: "#362a16" }]
    },
    {
      featureType: "road",
      elementType: "labels.text.fill",
      stylers: [{ color: "#e6ca65" }]
    },
    {
      featureType: "road.highway",
      elementType: "geometry",
      stylers: [{ color: "#483618" }]
    },
    {
      featureType: "road.highway",
      elementType: "geometry.stroke",
      stylers: [{ color: "#5c451f" }]
    },
    {
      featureType: "road.highway",
      elementType: "labels.text.fill",
      stylers: [{ color: "#fcf6ba" }]
    },
    {
      featureType: "transit",
      elementType: "geometry",
      stylers: [{ color: "#1a140b" }]
    },
    {
      featureType: "transit.station",
      elementType: "labels.text.fill",
      stylers: [{ color: "#d4af37" }]
    },
    {
      featureType: "water",
      elementType: "geometry",
      stylers: [{ color: "#050505" }]
    },
    {
      featureType: "water",
      elementType: "labels.text.fill",
      stylers: [{ color: "#7a5818" }]
    },
    {
      featureType: "water",
      elementType: "labels.text.stroke",
      stylers: [{ color: "#050505" }]
    }
  ]
};
