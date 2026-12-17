/**
 * CLIENT CONFIGURATION
 * --------------------
 * Change client-specific content here. Keep quotation marks and commas intact.
 */

window.INVITATION_CONFIG = {
  site: {
    title: "Imran & Muskan — Nikah & Valima Invitation",
    description:
      "You are warmly invited to celebrate the Nikah & Valima of Syed Imran and Muskan Taj.",
  },

  couple: {
    brideInitial: "M",
    groomInitial: "S",
    bride: {
      name: "Muskan Taj",
      relation: "Daughter of",
      parents: "Late Janab Mahaboob Saheb",
    },
    groom: {
      name: "Syed Imran",
      shortName: "Imran",
      relation: "Son of",
      parents: "Mr. & Mrs. Iliyaz",
    },
  },

  copy: {
    bismillah: "﷽",
    bismillahTranslation:
      "",
    welcomeLine: "We request the honour of your\npresence at the Valima of",
    invitation:
      "",
    heroClosing:
      "as they begin their forever in\nfaith and love.",
    welcomeTitle: "A Blessed Beginning",
    welcomeBody:
      "With hearts full of gratitude, we warmly invite you to join us as we celebrate this beautiful beginning with the love, prayers, and blessings of our families.",
    gifts:
      "Your love, blessings, and presence are the greatest gifts we could ever ask for.",
    closing: "We can’t wait to celebrate with you.",
    dua: "بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    duaTranslation:
      "May Allah bless you both, shower His blessings upon you, and join you together in goodness.",
  },

  wedding: {
    // Use a valid ISO date with the local UTC offset for an accurate countdown.
    isoDate: "2027-01-15T20:00:00+05:30",
    date: "January 15, 2027",
    day: "Friday",
    time: "8:00 PM",
    timezone: "IST",
  },

  media: {
    // Replace these two files inside the /media folder.
    introVideo: "./media/intro-placeholder.mp4",
    introPoster:
      "./media/intro-placeholder.webp",
    music: "./media/music-placeholder.mp3",

    // Replace gallery URLs with your own hosted files or image URLs.
    gallery: [
      {
        src: "./media/gallery/01.webp",
        alt: "A softly lit wedding detail",
        caption: "",
      },
      {
        src: "./media/gallery/02.webp",
        alt: "A joyful wedding celebration",
        caption: "",
      },
      {
        src: "./media/gallery/03.webp",
        alt: "Elegant wedding florals and table setting",
        caption: "",
      },
    ],
  },

  program: [
    {
      time: "Before Asar",
      title: "Guest Arrival",
      note: "",
    },
    {
      time: "At Asar",
      title: "Nikah Ceremony",
      note: "Solemnisation & duas · Close family only",
    },
    {
      time: "After Nikah",
      title: "Blessings",
      note: "Family greetings & photographs",
    },
    {
      time: "08:00 PM",
      title: "Valima Dinner",
      note: "All guests are warmly invited · A feast shared with love",
      featured: true,
    },
  ],

  venue: {
    name: "CMA Palace Convention & Wedding Hall",
    address:
      "R.K. Hegde Nagar Main Road, Chokkannahalli, Bangalore - 560064",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=CMA+Palace+Convention+and+Wedding+Hall+R.K.+Hegde+Nagar+Main+Road+Chokkannahalli+Bangalore+560064",
  },

dressCode: {
  title: "Festive Formal",
  description:
    "Traditional or formal attire is encouraged. Sarees, lehengas, anarkalis, sherwanis, kurtas, suits, and formal dresses are all welcome. We kindly ask guests to avoid overly casual attire and white or ivory.",
  swatches: [
    "#7A1F2B",
    "#234638",
    "#C49A56",
    "#7A4968",
    "#31506B",
  ],
},

  preWeddingEvents: [
    {
      name: "Valima",
      date: "January 15",
      time: "8:00 PM",
      location: "CMA Palace Convention & Wedding Hall, Bangalore",
      mapLink: "https://www.google.com/maps/search/?api=1&query=CMA+Palace+Convention+and+Wedding+Hall+R.K.+Hegde+Nagar+Main+Road+Chokkannahalli+Bangalore+560064",
    },
  ],

  rsvp: {
    deadline: "Kindly respond at your earliest convenience",
    contact: "For assistance, call +91 96329 93257 (Groom) or +91 78922 34619 (Bride)",
    fields: {
      name: "Your full name",
      email: "Email address",
      attendance: ["Joyfully accepts", "Regretfully declines"],
      guests: ["1 guest", "2 guests", "3 guests", "4 guests"],
      note: "Dietary notes or a message for the couple",
    },
  },

theme: {
  ivory: "#F1E3CE",       /* warm candlelit cream */
  plum: "#3A070C",        /* deepest burgundy */
  lavender: "#6F0B17",    /* wine red */
  mauve: "#A51520",       /* rose/crimson accent */
  lilac: "#D0B294",       /* warm nude / muted beige */
  champagne: "#C9A35F",   /* antique gold */
},
};
