/**
 * EDA'S WORLD ♡ — CENTRAL CONFIGURATION FILE
 * Easily edit all names, text, messages, photos, artwork, letter, and 100 reasons here!
 */

window.EDA_CONFIG = {
  // ============================================================
  // PASSWORD & INTRO SETTINGS
  // Change the passcode below to whatever you want Eda to enter.
  // Set devBypass to true to skip the intro during development.
  // ============================================================
  passcode: "5122007",       // Password configured for Eda
  birthdayAge: 19,           // Correct age that unlocks after the curtains open
  ageRange: { min: 0, max: 30 },
  devBypass: false,           // Set to true to skip intro screens during development
  introPhoto: "images/eda/eda-blue-hoodie-2.jpg",  // Photo shown on intro screens

  // Personal Info
  name: "Eda",
  nickname: "Bugu",
  fullName: "Eda (Bugu)",
  heroTitle: "Happy Birthday, Eda! ♡",
  heroSubtitle: "A little world made just for you...",
  heroBadge: "Special Birthday Edition · Vol. 01",
  
  // Quotes & Taglines
  taglines: {
    bestieQuote: "You're not just a friend, you're family ♡",
    happinessQuote: "Because you deserve all the happiness in the world ♡",
    brighterQuote: "You make life brighter just by existing ♡",
    secretNote: "A secret little corner on the web made with love, just for you.",
    artSubtitle: "Your creativity deserves its own little place in my world.",
    artAppreciation: "One of my favourite things is seeing the world through your art. Every drawing has a little piece of your creativity in it, and I genuinely love the things you create. Never stop drawing, Eda. Your artwork deserves to be appreciated. ♡"
  },

  // Hero Sticky Note Checklist
  heroChecklist: [
    { text: "Kind", checked: true },
    { text: "Beautiful", checked: true },
    { text: "Talented", checked: true },
    { text: "Special", checked: true },
    { text: "Enough ♡", checked: true }
  ],

  // Reference Books on table
  heroBooks: [
    { title: "GOOD VIBES", color: "#5a0c28" },
    { title: "DREAM BIG", color: "#3d0719" },
    { title: "STAY HAPPY ♡", color: "#7d1238" }
  ],

  // Real Photos of Eda
  photos: {
    cover: "images/eda/eda-cover.jpg",
    spiderman: "images/eda/eda-spiderman.jpg",
    sweater: "images/eda/eda-sweater.jpg",
    lace: "images/eda/eda-lace.jpg",
    pixelStickers: "images/eda/eda-pixel-stickers.jpg",
    motionBlur: "images/eda/eda-motion-blur.jpg",
    softSmile: "images/eda/eda-soft-smile.jpg",
    warmCloseup: "images/eda/eda-warm-closeup.jpg",
    blueHoodie: "images/eda/eda-blue-hoodie.jpg",
    blueShirt: "images/eda/eda-blue-shirt.jpg",
    darkHood: "images/eda/eda-dark-hood.jpg",
    darkTop: "images/eda/eda-dark-top.jpg",
    mirrorGrey: "images/eda/eda-mirror-grey.jpg",
    mirrorSkirtWhite: "images/eda/eda-mirror-skirt-white.jpg",
    mirrorSkirtPink: "images/eda/eda-mirror-skirt-pink.jpg",
    cheekPuff: "images/eda/eda-cheek-puff.jpg",
    glossy: "images/eda/eda-glossy.jpg",

    all: [
      { id: 1, src: "images/eda/eda-cover.jpg", title: "The Signature Pout ♡", caption: "Striped top, rosy cheeks, and that effortlessly adorable cheek puff." },
      { id: 2, src: "images/eda/eda-spiderman.jpg", title: "Spider-Girl Vibes 🕷️", caption: "The coolest superhero in the entire multiverse! Outfit on point." },
      { id: 3, src: "images/eda/eda-sweater.jpg", title: "Golden Hour Glow ✨", caption: "Cozy cream knit sweater and warm candlelight reflections." },
      { id: 4, src: "images/eda/eda-lace.jpg", title: "Gentle Elegance", caption: "Subtle daylight, delicate lace, and a soft gaze that melts hearts." },
      { id: 5, src: "images/eda/eda-pixel-stickers.jpg", title: "Sanrio & Pixel Cutie 🎀", caption: "Hello Kitty, My Melody, Kuromi, and the sweetest smile." },
      { id: 6, src: "images/eda/eda-motion-blur.jpg", title: "Ethereal Motion Blur", caption: "Dreamy cinematic vibes that look straight out of a movie." },
      { id: 7, src: "images/eda/eda-soft-smile.jpg", title: "Warmth & Comfort", caption: "Resting chin on hand with that gentle smile that makes everything okay." },
      { id: 8, src: "images/eda/eda-warm-closeup.jpg", title: "Poetry in a Portrait", caption: "Soft lighting, natural beauty, and unmatched charm." },
      { id: 9, src: "images/eda/eda-blue-hoodie.jpg", title: "Cozy Blue Hoodie", caption: "Cheek rested against the sleeve — peak cuteness unlocked." },
      { id: 10, src: "images/eda/eda-blue-shirt.jpg", title: "The Cheek Puff 🫧", caption: "How can someone look this cute just holding air in their cheeks?!" },
      { id: 11, src: "images/eda/eda-dark-hood.jpg", title: "Quiet Moments", caption: "Dark hood, calm eyes, and pure peaceful warmth." },
      { id: 12, src: "images/eda/eda-dark-top.jpg", title: "Classic Portrait", caption: "Simple, effortless, and breathtakingly pretty." },
      { id: 13, src: "images/eda/eda-mirror-grey.jpg", title: "Casual Fit Check", caption: "Grey crop tank, sweatpants, and effortlessly cool energy." },
      { id: 14, src: "images/eda/eda-mirror-skirt-white.jpg", title: "Tiered Ruffle Skirt 🤍", caption: "All-white aesthetic perfection with phone flash sparkle." },
      { id: 15, src: "images/eda/eda-mirror-skirt-pink.jpg", title: "Pastel Dream", caption: "Flash in the mirror, soft shadows, and fairy vibes." },
      { id: 16, src: "images/eda/eda-cheek-puff.jpg", title: "Sweet & Sassy", caption: "That playfully stubborn expression that always brings a smile." },
      { id: 17, src: "images/eda/eda-glossy.jpg", title: "Sun-Kissed Close-up", caption: "Glossy lips, bright eyes, and a quiet gentle radiance." }
    ]
  },

  // Original Drawings by Eda
  art: [
    {
      id: 1,
      title: "The Pouty Little Cat",
      date: "Original Sketch · Pen on Lined Paper",
      src: "images/art/eda-drawing-pouty-cat.jpg",
      badge: "Fan Favorite 🐾",
      caption: "An adorable, playfully grumpy little kitten with crossed arms, a cute pout, and angry sparks. Truly Bugu in cat form whenever she's being stubborn!",
      quote: "Angy but make it precious."
    },
    {
      id: 2,
      title: "Pure Joy & Sparkles",
      date: "Original Sketch · Pen & Ink",
      src: "images/art/eda-drawing-sparkle-cat.jpg",
      badge: "Happiness ✨",
      caption: "Dancing with paws raised, big round eyes, blushing cheeks, and shining stars all around. Captures the pure happiness she brings into the room.",
      quote: "Spreading sparkles everywhere she goes."
    },
    {
      id: 3,
      title: "The Moonlit Mushroom Haven",
      date: "Original Sketch · Detailed Pen Art",
      src: "images/art/eda-drawing-moon-house.jpg",
      badge: "Masterpiece 🌙",
      caption: "An intricate fairytale universe drawn inside a crescent moon. Features a tiny arched door, window with climbing vines, mushroom towers, a little snail, and a black cat perched on top of the world.",
      quote: "A whimsical dream sketched into reality."
    }
  ],

  // Flower & Decorative Botanical Assets
  decorations: {
    lilyClose: "images/decorations/lily-close.jpg",
    lilyGarden: "images/decorations/lily-garden.jpg",
    camelliaRose: "images/decorations/camellia-rose.jpg",
    heroCastle: "images/decorations/hero-castle.jpg",
    heroCity: "images/decorations/hero-city.jpg"
  },

  // Circular Memory Wheel items (8 items)
  memoryWheel: [
    { id: 1, src: "images/eda/eda-cover.jpg", label: "The Iconic Pout", caption: "The face that brightens even the gloomiest day." },
    { id: 2, src: "images/eda/eda-spiderman.jpg", label: "Spider-Girl", caption: "Saving the multiverse with unmatched style." },
    { id: 3, src: "images/eda/eda-sweater.jpg", label: "Golden Cozy", caption: "Soft knits and warm candlelight." },
    { id: 4, src: "images/eda/eda-lace.jpg", label: "Pure Grace", caption: "Delicate and effortlessly stunning." },
    { id: 5, src: "images/eda/eda-pixel-stickers.jpg", label: "Pixel Cutie", caption: "Sanrio stickers and sweetest vibes." },
    { id: 6, src: "images/eda/eda-motion-blur.jpg", label: "Dream Blur", caption: "Cinematic memories captured in motion." },
    { id: 7, src: "images/eda/eda-soft-smile.jpg", label: "Quiet Radiance", caption: "The gentlest, most reassuring smile." },
    { id: 8, src: "images/eda/eda-mirror-skirt-white.jpg", label: "Fairy Aesthetic", caption: "All-white tiered skirt perfection." }
  ],

  // Personal Letter (Complete Verbatim Birthday Letter from Utsav / Dodo to Edaa)
  letter: {
    crest: "💌 Special Birthday Letter",
    title: "To My Edaa, My Little Home ♡",
    teaser: "Someone has something straight from the heart to tell you...",
    salutation: "Dear Edaa,",
    highlightQuote: "Some people feel like friends, some feel like family, and some feel like home. You're all three to me.",
    paragraphs: [
      "Happy Birthday, Bugu! ❤️",
      "I honestly don't know how to put everything I feel into words, but I'll try because you deserve a letter that comes straight from my heart.",
      "You know, it's strange how someone who was once just a stranger can slowly become such an important part of your life. Somewhere along the way, you became more than just a friend to me. You became my family, my little home, and one of those rare people around whom I can feel safe being myself.",
      "And now you've given me another nickname, Dodo. 😂❤️ I don't know how you come up with these names, but I think I'll always remember that little moment when you decided to call me that.",
      "I know I'm not always easy to handle. Sometimes I annoy you, do stupid things, act silly, overthink everything, and probably test your patience more than I should. And yes, I still remember September 27, 2026. We had our difficult moment, you blocked me, and later we talked, I apologised, and you gave our friendship another chance. I'm grateful we found our way back to each other.",
      "Thank you for staying, for being patient with my silly side, and for accepting me even when I'm being a little too much.",
      "But there's something I want you to know.",
      "Whenever you share your problems, your worries, or even the little things happening in your life with me, it genuinely makes me happy. Not because you're going through something difficult, but because you trust me enough to let me into that part of your world. I never want you to feel that you have to pretend everything is okay around me. You can be yourself. You can talk, complain, share, laugh, or simply be quiet.",
      "I hope I can be that safe person for you, too.",
      "I love how talented you are, how creative your mind is, and how your drawings carry something special. You're still my favourite artist, and I hope you never stop creating beautiful things. Please keep believing in yourself, even on days when you doubt your abilities.",
      "And Edaa, I want you to know that you matter to me. A lot. I like having you in my life, and I'm genuinely grateful that I get to call you my bestie.",
      "Distance might keep us in different places, but it doesn't make the friendship any less meaningful.",
      "For your birthday, I wish you happiness that stays, people who understand you, dreams that come true, and countless reasons to smile. I hope this year is gentle with you and brings you everything your heart has been waiting for.",
      "And one last thing...",
      "If you ever wonder what place you have in my life, remember this:",
      "Some people feel like friends, some feel like family, and some feel like home. You're all three to me.",
      "Happy Birthday, my Edaa. Keep shining, keep drawing, keep being your wonderfully weird self."
    ],
    closing: "From your Dodo,",
    signature: "Utsav ♡",
    subSignature: "Your Dodo ♡"
  },

  // Phone Chat Messages (Editable!)
  phoneChat: {
    contactName: "Bugu ♡",
    contactStatus: "online · typing...",
    messages: [
      { from: "me", text: "HAPPY BIRTHDAY BUGU!! 🎂🎉💖✨", time: "12:00 AM" },
      { from: "me", text: "The most important day of the whole year is officially here!", time: "12:00 AM" },
      { from: "eda", text: "Awww thank you so much!! 🥹 You texted at 12:00 sharp haha", time: "12:01 AM" },
      { from: "me", text: "Of course! How could I ever forget the birthday of my favorite human? 👀", time: "12:01 AM" },
      { from: "me", type: "photo", src: "images/eda/eda-spiderman.jpg", text: "Look how cute you look here btw! Spider-Girl ready to save the world 🕷️🤍", time: "12:02 AM" },
      { from: "eda", text: "OMG where did you get that picture from 😂😭 you're the best!", time: "12:02 AM" },
      { from: "me", text: "I built a whole digital world for you today... because you deserve nothing less.", time: "12:03 AM" },
      { from: "eda", text: "Wait are you serious?! That is the sweetest thing anyone has ever done for me 🥹💖✨", time: "12:04 AM" },
      { from: "me", type: "voice", duration: "0:24", time: "12:04 AM" },
      { from: "me", text: "Never forget how special you are, Bugu. Happy Birthday! ♡", time: "12:05 AM" }
    ]
  },

  // 100 Reasons dedicated to Eda (Reason #100 is reserved for your special personal message!)
  reasons: [
    "You make even the most ordinary days feel like a special adventure.",
    "The way your eyes crinkle with pure joy whenever you laugh uncontrollably.",
    "Your contagious giggles that instantly brighten up the heaviest room.",
    "You're always the very first person I want to text whenever anything happens.",
    "How effortlessly you listen without judging, giving the safest space to be myself.",
    "That adorable little pout you make whenever you're playfully stubborn.",
    "Your aesthetic sense—you somehow make everything around you look effortlessly pretty.",
    "How fiercely loyal and protective you are of the people you hold close.",
    "You never pretend to be someone else; you are 100% unapologetically yourself.",
    "The hilarious random inside jokes that only you and I will ever understand.",
    "How cute you look wrapped up in cozy oversized hoodies and sweaters.",
    "Your impeccable music taste and the songs you introduce into my life.",
    "The nickname Bugu that has become one of my favorite words in the world.",
    "You have this rare, gentle warmth that makes everyone feel valued.",
    "How you turn my worst mood around with just one funny voice note or text.",
    "The little scrunched-nose expression you make when you're thinking hard.",
    "You celebrate my small wins as enthusiastically as if they were your own.",
    "How thoughtful you are—remembering tiny details others completely forget.",
    "Your dramatic reactions to minor inconveniences that always make me burst out laughing.",
    "The effortless comfort of our silence—we can sit together without any awkwardness.",
    "You're not just my best friend; you feel like home in a chaotic world.",
    "The incredible creativity and imagination that pours into every drawing you sketch.",
    "The way your face lights up when you talk about things you genuinely love.",
    "Your cute cheek puffs that could honestly cure any bad day.",
    "How you stay true to your values, even when it isn't the easiest path.",
    "The way you look in your Spider-Man crop top—absolute iconic superhero energy.",
    "Your sweet handwriting and the little doodles you leave behind.",
    "How deeply you care about the little things in nature, flowers, and animals.",
    "The warmth in your voice when you're being soft and reassuring.",
    "You never make me feel guilty for having off days or low energy.",
    "How you can make a simple walk or run feel like the highlight of the week.",
    "Your cute sleepy messages when you're barely keeping your eyes open.",
    "The way you style your hair and rock every single aesthetic so effortlessly.",
    "How patient you are, even when I'm being stubborn or overthinking.",
    "Your ability to find cute and funny moments in everyday chaos.",
    "The way you stand up for what you believe is right with quiet courage.",
    "How you look in white ruffled skirts—like a fairy that stepped out of a storybook.",
    "The genuine honesty you share with me; I always know where I stand with you.",
    "The way you send pictures of your drawings and let me admire your talent.",
    "Your random bursts of energy that are totally infectious.",
    "How much trust we share—knowing our secrets are forever safe with each other.",
    "The way you handle difficult situations with resilience and inner strength.",
    "How cute you look when you're surprised or flustered.",
    "The softness of your heart beneath all your playful banter.",
    "The way you remember things I mentioned weeks ago in passing.",
    "Your appreciation for art, aesthetics, and meaningful visual storytelling.",
    "How you make everyone around you feel like they belong.",
    "The way you say my name with familiar warmth.",
    "Your unique sense of humor that catches me completely off guard in the best way.",
    "How you never hesitate to celebrate someone else's beauty or success.",
    "The calming energy you bring whenever things feel overwhelming.",
    "Your curiosity about the world and your willingness to learn new things.",
    "The cute cat sketches you draw that have so much personality.",
    "How you treat small, gentle gestures as big, meaningful moments.",
    "The way you look under golden hour sunlight—radiant beyond words.",
    "Your loyalty that never wavers, no matter the distance or time.",
    "The way you laugh at my dumb jokes even when they aren't that funny.",
    "How you inspire me to be a kinder, more thoughtful person.",
    "The sense of security I feel whenever we're talking about life.",
    "Your ability to turn a boring evening into something unforgettable.",
    "The way you rock cute beanies, hair bows, and cozy loungewear.",
    "How you hold yourself with quiet dignity and self-respect.",
    "The way you listen to stories with genuine curiosity and empathy.",
    "Your love for pretty stationery, delicate flowers, and soft colors.",
    "How your presence alone makes any place feel ten times cozier.",
    "The way you can communicate an entire sentence with just one look.",
    "How you never let pride get in the way of making things right.",
    "Your sweet compliments that always arrive right when they're needed most.",
    "The way your smile feels like sunshine breaking through grey clouds.",
    "How you appreciate quiet evenings just as much as fun outings.",
    "The way you encourage my dreams and never doubt what I can do.",
    "Your adorable habit of sending cute stickers and emojis to match your mood.",
    "The artistic eye you have for composition, shadows, and delicate line work.",
    "How you make me feel understood without having to over-explain myself.",
    "The sweet and funny nicknames that make our friendship feel so special.",
    "The way you carry your own style with effortless confidence.",
    "How you never judge people by superficial standards; you look at the heart.",
    "The gentle, reassuring way you check in on me when you sense something is off.",
    "Your quiet resilience that keeps moving forward through every challenge.",
    "How adorable you look holding a plushie or warm mug of tea.",
    "The way you celebrate birthdays with such genuine joy and care.",
    "How your drawings reflect the playful, gentle magic inside your mind.",
    "The comfort of knowing that no matter what changes, our bond is real.",
    "The way you get excited over small, cute things like flowers or pretty skies.",
    "How you forgive easily and choose peace over unnecessary conflict.",
    "The beautiful balance of softness and strength inside you.",
    "The way you look in candid photos—natural, effortless, and stunning.",
    "How you remind me to slow down and appreciate the present moment.",
    "The unique spark in your eyes when you come up with a creative idea.",
    "Your generosity with your time, your kindness, and your attention.",
    "The way you can make me smile even through a single text message.",
    "How lucky I feel every single day just to have you in my corner.",
    "The way you embrace your quirky side and never apologize for it.",
    "Your soft laughter that echoes in my mind long after we talk.",
    "The way you make the people you care about feel like the center of the world.",
    "How you inspire me to see the beauty in ordinary little things.",
    "Your courage to be vulnerable and open your heart to genuine friendship.",
    "The memories we've already created, and the excitement for all the ones ahead.",
    "The simple, undeniable truth: you are a one-in-a-million human being.",
    // REASON #100: Reserved for the special personal message!
    "Because out of 8 billion people on this planet, you are my absolute favorite human, and having you as my best friend is the greatest gift of my life. Happy Birthday, Bugu! ♡"
  ],

  // Birthday Wishes & Blessings (for Page 11 of Magazine & Cake section)
  wishes: [
    { title: "Endless Joy", text: "May your days be packed with uncontrollable belly laughs and zero stress." },
    { title: "Artistic Magic", text: "May your creative spirit continue to blossom and inspire everyone around you." },
    { title: "Inner Peace", text: "May you always find quiet certainty in knowing how deeply you are loved." },
    { title: "Big Adventures", text: "May this year take you to exciting new places and unforgettable memories." },
    { title: "Unshakable Health", text: "May energy, strength, and vibrant health accompany you in every step." },
    { title: "Deep Fulfillment", text: "May your secret hopes, wishes, and goals quietly turn into your reality." }
  ],

  // Final Birthday Surprise
  surprise: {
    heading: "One Last Surprise, Bugu ♡",
    subheading: "Make a wish and blow out the candles...",
    wishedHeading: "Your Wish Has Been Sent to the Stars! ✨",
    wishedText: "Now tap the gift box to open your birthday card!",
    finalCardTitle: "Happy Birthday, Eda (Bugu) ♡",
    finalCardMessage: "Thank you for existing, for being my friend, and for bringing so much light into my world. May this year be your happiest chapter yet. Happy Birthday, bestie!"
  }
};
