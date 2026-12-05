/**
 * THE MUSEUM OF US — Content Configuration
 * -----------------------------------------
 * All personal text, exhibit descriptions, letters, portraits, and music metadata
 * live here so you can easily edit or update anything later without touching 3D code.
 */

export const MUSEUM_CONTENT = {
  meta: {
    title: "THE MUSEUM OF US",
    subtitle: "A Private Historical Exhibition",
    recipient: "OBRI",
    date: "DECEMBER 6, 2026",
    controlHint: "Use the joystick to walk and swipe to look around."
  },

  ticket: {
    header: "PRIVATE MUSEUM ADMISSION",
    title: "THE MUSEUM OF US",
    belongsToLabel: "THIS TICKET BELONGS TO:",
    recipient: "OBRI",
    dateLabel: "DATE OF VISIT:",
    date: "DECEMBER 6, 2026",
    admissionLabel: "ADMISSION:",
    admissionValue: "ADMIT ONE",
    message: "Some stories deserve their own museum.",
    prompt: "TAP TO VALIDATE YOUR TICKET",
    stampText: "ADMITTED",
    stampDate: "DEC 6, 2026"
  },

  // EXACT LED WALL TEXT — Do not add "Lui" or extra quotes here.
  ledWall: {
    headline: "HAPPY 3 MONTHS",
    subheadline: "of love, my baby",
    date: "DECEMBER 6, 2026",
    dedication: "\"This exhibition is dedicated to you, my baby\""
  },

  guestbook: {
    title: "Museum Guestbook",
    subtitle: "A Closing Note Before You Leave",
    message:
      "thank you for taking the time to walk through this little museum, my baby. every room holds a little piece of what i feel, what i remember, and what i hope to experience with you. i hope you enjoyed your visit."
  },

  rooms: [
    {
      id: "room-01",
      number: "01",
      title: "THE ORIGIN OF US",
      shortTitle: "The Origin of Us",
      subtitle: "Archive of a Beginning — August 14–15",
      description:
        "Where a single, quiet reply to a story became the beginning of something neither of us expected."
    },
    {
      id: "room-02",
      number: "02",
      title: "THE DISTANCE BETWEEN US",
      shortTitle: "The Distance Between Us",
      subtitle: "Cartography of Patience & Presence",
      description:
        "Two places on a map, connected by consistency, honest words, and everything we look forward to."
    },
    {
      id: "room-03",
      number: "03",
      title: "THE PORTRAIT OF YOU",
      shortTitle: "The Portrait of You",
      subtitle: "Gallery of Obri & A Supportive Note",
      description:
        "Three portraits curated in warm light, alongside a personal letter kept inside a glass case."
    },
    {
      id: "room-04",
      number: "04",
      title: "THE LITTLE THINGS I REMEMBER",
      shortTitle: "The Little Things I Remember",
      subtitle: "Six Preserved Observations",
      description:
        "A quiet collection of the small habits, words, and moments that stay with me."
    },
    {
      id: "room-05",
      number: "05",
      title: "THE SOUNDTRACK OF US",
      shortTitle: "The Soundtrack of Us",
      subtitle: "Listening Archive — Seven Records",
      description:
        "Seven songs preserved in vinyl, each one holding a piece of how it feels to love you."
    },
    {
      id: "room-06",
      number: "06",
      title: "THE FINAL EXHIBITION",
      shortTitle: "The Final Exhibition",
      subtitle: "90 Days of Love",
      description:
        "The heart of the museum: a letter written for our 90th day."
    }
  ],

  exhibits: {
    // =========================================================================
    // ROOM 01 — THE ORIGIN OF US
    // =========================================================================
    room01: {
      firstMessage: {
        id: "r1-first-message",
        label: "Exhibit 01A • The First Move",
        title: "August 14–15 — \"mb\"",
        meta: "Archive Record • Text Reconstruction",
        body: [
          "It started with something small on August 14 or August 15: a simple \"mb\" reply to your story.",
          "At first, I honestly thought you were snobbish, uninterested in boys, or maybe even a man-hater. Looking back, it became funny to me that the exact person I once saw that way ended up becoming someone I fell in love with.",
          "Neither of us knew then that one brief reply would open the door to everything we have now."
        ]
      },
      timeline: {
        id: "r1-timeline",
        label: "Exhibit 01B • How It Grew",
        title: "From First Impressions to Comfort",
        meta: "Curated Timeline",
        body: [
          "As we kept talking, I gradually liked you more and more. It wasn't loud or rushed—it just felt real.",
          "Somewhere along the way, I became comfortable being myself around you. With you, I can be soft without feeling like I have to act tough or hide parts of myself.",
          "\"the little me heals in the ways of you.\"",
          "I appreciate the little things, our ordinary days, and the feeling of being at home with you despite the distance between us."
        ]
      },
      plaque: {
        id: "r1-plaque",
        label: "Exhibit 01C • Curator's Reflection",
        title: "Choosing You",
        meta: "Inscribed Plaque",
        body: [
          "I am genuinely glad I replied to your story that day, and glad we started talking.",
          "I want to keep making memories with you, keep learning about you, and keep choosing you.",
          "\"If I could go back, I'd make the same move over and over again.\""
        ]
      }
    },

    // =========================================================================
    // ROOM 02 — THE DISTANCE BETWEEN US
    // (No couple photos, no phone calls or video calls)
    // =========================================================================
    room02: {
      mapWall: {
        id: "r2-map",
        label: "Exhibit 02A • The Map",
        title: "Far Apart, Never Distant",
        meta: "Illuminated Cartography",
        body: [
          "Even though we are physically far apart, we still find ways to make each other feel loved and valued.",
          "Not being in the same place is never a reason for us to grow apart. We remain part of each other's everyday lives—through consistency, understanding, and choosing each other every single day.",
          "Distance can be difficult, but it is only a temporary challenge."
        ]
      },
      conversations: {
        id: "r2-conversations",
        label: "Exhibit 02B • Everyday Conversations",
        title: "In Between Ordinary Messages",
        meta: "Handwritten Notes & Archive",
        body: [
          "We spend our time chatting, sharing random stories, daily updates, and the little things happening throughout our day. Even ordinary conversations feel special simply because it is you.",
          "When I miss you, I reread our conversations and think about all the things we will do together one day.",
          "We are not perfect, and we are still learning—but we try every day by communicating honestly, understanding each other's feelings, being patient, reassuring each other, making time for one another, and never allowing pride to become more important than us."
        ]
      },
      horizon: {
        id: "r2-horizon",
        label: "Exhibit 02C • The Horizon Ahead",
        title: "Everything I Look Forward To",
        meta: "Window Installation",
        body: [
          "Looking ahead to the day when distance is no longer in the way—here is everything I look forward to experiencing with you:",
          "• Holding your hand",
          "• Giving you warm hugs",
          "• Seeing you in person",
          "• Going on dates together",
          "• Eating together",
          "• Exploring different places",
          "• Taking pictures together",
          "• Experiencing ordinary days side by side",
          "• Simply being beside you instead of only through a phone"
        ]
      }
    },

    // =========================================================================
    // ROOM 03 — THE PORTRAIT OF YOU
    // =========================================================================
    room03: {
      portraits: [
        {
          id: "r3-portrait-1",
          label: "Portrait I",
          title: "Obri — Study I",
          src: "assets/images/obri-portrait-1.jpg",
          caption: "A quiet frame dedicated to you."
        },
        {
          id: "r3-portrait-2",
          label: "Portrait II",
          title: "Obri — Study II",
          src: "assets/images/obri-portrait-2.png",
          caption: "Preserved in warm gallery light."
        },
        {
          id: "r3-portrait-3",
          label: "Portrait III",
          title: "Obri — Study III",
          src: "assets/images/obri-portrait-3.png",
          caption: "Always my favorite view."
        }
      ],
      supportiveLetter: {
        id: "r3-letter",
        label: "Special Exhibit • Folded Letter",
        title: "A Note For Your Finals & Beyond",
        meta: "Glass Display Case",
        opening: "hi my babab,",
        paragraphs: [
          "this message is just only for you. i know lately things have been heavy for you, especially with your final exams and all the stress you’ve been dealing with these past few days. i just want you to know that i’m always proud of you, of how hard you work, and of how much courage and strength you have within yourself. kabalo ko you can do it, baby. everything you’ve been dreaming of, i know you can achieve them one by one.",
          "baby, i love seeing you trust yourself and become more confident. even without a man by your side, i know you can stand on your own and achieve everything you want in life. you’re a strong woman, and that’s one of the things i admire and love about you. i hope you never doubt yourself or question what you’re capable of because i see so much potential in you, even on days when you don’t see it in yourself.",
          "i know there will be days when you feel tired, overwhelmed, or even feel like giving up, but please don’t be too hard on yourself. you don’t have to figure everything out in one day. take your time, breathe, and give yourself the rest you deserve. you are allowed to feel tired, and you don’t always have to be strong. it’s okay to have bad days, baby. what matters is that you keep believing in yourself.",
          "and please remember that you don’t have to prove anything to anyone. your progress, no matter how small, is still progress. i’m proud of you not only because of your achievements but also because of the person you are becoming. i love watching you grow, chase your dreams, and slowly build the future you’ve always wanted.",
          "i may not be there beside you all the time, but i hope you never feel like you’re alone in everything you’re going through. i’ll always be here, cheering for you, supporting you, and reminding you how capable you are whenever you forget. i want to see you win in life, achieve your dreams, and experience all the beautiful things you’ve been working so hard for.",
          "after all these stressful days, i hope you get to rest your mind and heart. you’ve done enough, and i’m proud of you. whatever happens, don’t let one exam or one difficult day make you question your worth.",
          "i love you so much, my babab. keep believing in yourself, okay? i’m always your number one supporter, and i’ll always be proud of the woman you are and the woman you’re becoming."
        ],
        signature: "— lui"
      }
    },

    // =========================================================================
    // ROOM 04 — THE LITTLE THINGS I REMEMBER
    // =========================================================================
    room04: [
      {
        id: "r4-exhibit-1",
        label: "Exhibit 01",
        title: "Little Habits",
        body: [
          "I love how you have your own little ways of doing things. The way you express yourself, share random thoughts, and tell me about even the simplest things happening in your day. I may not always point them out, but I notice those little habits, and somehow, I love hearing all of them."
        ]
      },
      {
        id: "r4-exhibit-2",
        label: "Exhibit 02",
        title: "Her Favorite Things",
        body: [
          "From your favorite food and the songs you replay, to the colors you gravitate toward and the small things that bring you happiness—I pay attention to all of it.",
          "I want to keep learning your preferences, big and small, because knowing the smallest details about you is part of how I love you."
        ]
      },
      {
        id: "r4-exhibit-3",
        label: "Exhibit 03",
        title: "Things She Does That Make Me Smile",
        body: [
          "Your reactions, your jokes, the stories you tell, and all the little ways you act when you're comfortable—every single one of them stays with me.",
          "Even through a screen, your presence and the things you do can turn an ordinary or tiring day into a much better one."
        ]
      },
      {
        id: "r4-exhibit-4",
        label: "Exhibit 04",
        title: "Things She Says That I Remember",
        body: [
          "Your simple reminders, your random sweet messages, and the quiet little words you send without even realizing how much they mean.",
          "Sometimes even the most ordinary words stay in my mind for a long time, simply because of how you made me feel when you said them."
        ]
      },
      {
        id: "r4-exhibit-5",
        label: "Exhibit 05",
        title: "Small Things I Appreciate About Her",
        body: [
          "I appreciate your presence, your effort, your patience, and the way you still make time for us despite the distance and everything else on your plate.",
          "It means more than I can say that you allow me to be part of your life."
        ]
      },
      {
        id: "r4-exhibit-6",
        label: "Exhibit 06",
        title: "Things I've Learned About Her Since Becoming a Couple",
        body: [
          "Getting to know your personality, your moods, what makes you happy, what bothers you, and how you express what you feel has been one of my favorite parts of being with you.",
          "Love isn't only about understanding each other during good days—it also means learning how to understand and hold space for each other through difficult moments.",
          "And I still want to keep learning about you, every day."
        ]
      }
    ],

    // =========================================================================
    // ROOM 05 — THE SOUNDTRACK OF US
    // Exact order required. Local audio files only.
    // =========================================================================
    room05: {
      plaque: {
        id: "r5-turntable",
        label: "Listening Station",
        title: "The Soundtrack of Us",
        meta: "Seven Preserved Records",
        body: [
          "Seven songs that hold a piece of us. Tap any record plaque in this room—or use the player below—to listen."
        ]
      },
      tracks: [
        {
          number: "01",
          title: "An Art Gallery Could Never Be as Unique as You",
          artist: "MRLD",
          src: "assets/music/song-01.mp3"
        },
        {
          number: "02",
          title: "Balisong",
          artist: "Rico Blanco",
          src: "assets/music/song-02.mp3"
        },
        {
          number: "03",
          title: "The Only Exception",
          artist: "Paramore",
          src: "assets/music/song-03.mp3"
        },
        {
          number: "04",
          title: "Ikaw Lang",
          artist: "Nobita",
          src: "assets/music/song-04.mp3"
        },
        {
          number: "05",
          title: "Sunsets With You",
          artist: "Cliff, Yden",
          src: "assets/music/song-05.mp3"
        },
        {
          number: "06",
          title: "About You",
          artist: "The 1975",
          src: "assets/music/song-06.mp3"
        },
        {
          number: "07",
          title: "Sulyap",
          artist: "7th",
          src: "assets/music/song-07.mp3"
        }
      ]
    },

    // =========================================================================
    // ROOM 06 — THE FINAL EXHIBITION (90-DAY LETTER)
    // =========================================================================
    room06: {
      letter: {
        id: "r6-letter",
        label: "The Final Exhibition • Centerpiece Letter",
        title: "90 Days of Love",
        meta: "Written for December 6, 2026",
        opening: "happy 90 days of love, my life, my light, my princess, my everything.",
        paragraphs: [
          "first and foremost, baby, i just want to say thank you for everything. for everything you do in our relationship, especially when i’m not present most of the time because of work. kabalo ko nga dili gyud lalim, especially when you need my presence, but i always try to make time for you and make it up to you whenever i have vacant time.",
          "our relationship has been a roller coaster ride, filled with ups and downs, beautiful moments, and challenges. especially because we’re in an ldr relationship, dili gyud lalim ang distance. there are moments when all we want is to be beside each other, moments when we wish we could hug instead of just sending messages, and moments when we need each other’s presence more than anything. but despite all of that, we’re still here, choosing each other every day.",
          "i’ll always be thankful for your patience with me. i appreciate it more than you know, babab. thank you for understanding me, for making efforts, for staying, and for loving me even during the times when i’m not the easiest person to understand.",
          "i know our relationship isn’t exactly the same as our first month or our first interaction. there have been changes, but i believe those changes are for the better. it’s growth. growth in our relationship and growth in our individuality. we’re slowly learning more about ourselves, understanding each other better, and discovering how to love each other in ways that are healthier and more meaningful.",
          "baby, i’m really sorry if there are times naa koy pag kulang as your partner. i know you know what those things are, and i’m fully aware of the things i’ve done. i make mistakes, i make you cry, i hurt you, and i make you overthink. i know that saying sorry doesn’t automatically erase the pain i’ve caused you. i want you to know that i take accountability for my faults. babab, kabalo ko how soft and fragile you are. and fragile things must be handled with care, patience, and gentleness. i never want you to feel like your softness is something i can take for granted. your feelings matter, your emotions matter, and everything you feel deserves to be heard and understood. you are my fragile baby, and i will always care for you with patience, gentleness, and understanding. i'll always treat your heart with the care, because that's exactly what you deserve.",
          "i hope you never doubt my love and care for you. even when we’re having misunderstandings, even when things get difficult, and even when we’re not on the same page, please remember that i still choose you. i don’t want us to be the kind of couple who only knows how to love each other when everything is going well. i want us to learn how to understand each other even during our difficult days.",
          "i don’t know what the next days, months, or years will bring us, but one thing i know is that i want to keep experiencing life with you. i want to celebrate your little wins, support you through your struggles, listen to your random stories, laugh with you over the simplest things, and make more memories together. i want to witness you achieve your dreams and be there to remind you how proud i am of you.",
          "i know 90 days might seem like a short time for some people, but for me, these 90 days mean so much. we’ve already learned so many things about each other, and there’s still so much more to discover. i hope we never get tired of learning, understanding, and choosing one another.",
          "thank you for being my babab, my favorite person, my comfort, and my home despite the distance between us. if there’s one thing i want you to remember, it’s that you don’t have to be perfect for me to love you. you can have your bad days, your flaws, your silent moments, and your vulnerable side. i want to love you through all those versions of yourself.",
          "happy 90 days, my baby. i love you with all my heart, my princess. always remember that it’s you whom i want to grow with, not just someone i want to spend time with. i love you always, my babab."
        ],
        closingLine: "happy 90th day to us.",
        signature: "— lui"
      }
    }
  }
};