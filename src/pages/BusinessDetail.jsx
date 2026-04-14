import { useState } from "react";
import { BG_IMAGE, GLOBAL_STYLES, BottomNav } from "../components/shared/index.jsx";

// ── Business mock data — one entry per card in MyCards ────────
const BUSINESSES = {
  "hush-coffeehouse": {
    id: "hush-coffeehouse",
    name: "Hush Coffeehouse",
    initials: "HC",
    category: "Specialty Coffee",
    categoryJp: "スペシャルティコーヒー",
    location: "Fitzroy, Melbourne VIC",
    joined: "Joined Mar 2022",
    accent: "#e8d5a3",
    bg: "#0f1c2e",
    visits: 24, activeStamps: 8, redemptions: 3,
    description: "Melbourne's hidden gem for third-wave coffee. Single-origin beans, roasted in-house, brewed with obsessive care. Cosy booths, lo-fi beats, no laptops before 10am.",
    stampTotal: 10,
    stampValidity: "Stamps valid 90 days from issue.",
    earning: [
      { rule: "Receive 1 stamp for every coffee purchased." },
      { rule: "Receive 2 stamps for any food + coffee combo." },
    ],
    rewards: [{ at: 10, reward: "Free coffee of your choice." }],
    milestones: [],
    terms: [
      "Stamps are valid for 90 days from date of issue.",
      "Reward program rules are subject to change without notice.",
      "Once stamp card is full, any new stamps received will replace the oldest stamps.",
    ],
    hours: [
      { day: "Mon – Fri", time: "7:00 – 16:00" },
      { day: "Saturday",  time: "8:00 – 15:00" },
      { day: "Sunday",    time: "9:00 – 14:00" },
    ],
    address: "42 Smith St, Fitzroy VIC 3065",
    phone: "+61 (3) 9416 2233",
    activity: [
      { month: "Apr 2026", entries: [
        { date: "Mon 13 Apr 26", type: "Earned",   stamps: 1 },
        { date: "Fri 10 Apr 26", type: "Earned",   stamps: 2 },
      ]},
      { month: "Mar 2026", entries: [
        { date: "Tue 25 Mar 26", type: "Earned",   stamps: 1 },
        { date: "Mon 17 Mar 26", type: "Redeemed", stamps: -10 },
        { date: "Sat 8 Mar 26",  type: "Earned",   stamps: 2 },
      ]},
    ],
  },
  "sushi-zen": {
    id: "sushi-zen",
    name: "Sushi Zen",
    initials: "SZ",
    category: "Japanese · Sushi",
    categoryJp: "和食・寿司",
    location: "CBD, Melbourne VIC",
    joined: "Joined Jan 2023",
    accent: "#a8e6cc",
    bg: "#0d2e1e",
    visits: 10, activeStamps: 5, redemptions: 1,
    description: "Authentic Edo-style sushi crafted by chefs trained in Osaka. Fresh catches daily, served across an intimate 14-seat counter. Omakase available on weekends.",
    stampTotal: 10,
    stampValidity: "Stamps valid 60 days from issue.",
    earning: [
      { rule: "Receive 1 stamp for every $30 spent." },
      { rule: "Receive 1 bonus stamp on your birthday month." },
    ],
    rewards: [
      { at: 5,  reward: "Free miso soup & edamame." },
      { at: 10, reward: "Free dessert of your choice." },
    ],
    milestones: [0.5],
    terms: [
      "Stamps are valid for 60 days from date of issue.",
      "Birthday bonus stamp requires proof of ID.",
      "Rewards cannot be combined or transferred.",
    ],
    hours: [
      { day: "Mon – Thu", time: "12:00 – 21:00" },
      { day: "Fri – Sat",  time: "12:00 – 22:30" },
      { day: "Sunday",    time: "Closed" },
    ],
    address: "18 Flinders Ln, Melbourne VIC 3000",
    phone: "+61 (3) 9654 8810",
    activity: [
      { month: "Apr 2026", entries: [
        { date: "Sun 12 Apr 26", type: "Earned", stamps: 1 },
        { date: "Fri 4 Apr 26",  type: "Earned", stamps: 1 },
      ]},
      { month: "Mar 2026", entries: [
        { date: "Sat 22 Mar 26", type: "Earned",   stamps: 1 },
        { date: "Sat 15 Mar 26", type: "Redeemed", stamps: -5, reward: "Miso soup & edamame" },
        { date: "Fri 7 Mar 26",  type: "Earned",   stamps: 2 },
      ]},
    ],
  },
  "bookworm-cafe": {
    id: "bookworm-cafe",
    name: "Bookworm Café",
    initials: "BC",
    category: "Café · Books",
    categoryJp: "本屋カフェ",
    location: "Carlton, Melbourne VIC",
    joined: "Joined Jun 2023",
    accent: "#f5c6d8",
    bg: "#5c2940",
    visits: 7, activeStamps: 3, redemptions: 0,
    description: "A bibliophile's paradise — floor-to-ceiling shelves, homemade pastries and a rotating selection of rare teas. Browse, buy or borrow. Loud talkers politely redirected.",
    stampTotal: 8,
    stampValidity: "Stamps valid 45 days from issue.",
    earning: [
      { rule: "Receive 1 stamp for every $15 spent on food or drinks." },
      { rule: "Receive 1 bonus stamp with any book purchase." },
    ],
    rewards: [{ at: 8, reward: "Free pastry of your choice." }],
    milestones: [],
    terms: [
      "Stamps are valid for 45 days from date of issue.",
      "Bonus stamp applies to in-store book purchases only.",
      "Pastry reward valid for 14 days after issuance.",
    ],
    hours: [
      { day: "Mon – Fri", time: "8:30 – 18:00" },
      { day: "Saturday",  time: "9:00 – 17:00" },
      { day: "Sunday",    time: "10:00 – 16:00" },
    ],
    address: "204 Lygon St, Carlton VIC 3053",
    phone: "+61 (3) 9347 5522",
    activity: [
      { month: "Apr 2026", entries: [
        { date: "Wed 9 Apr 26",  type: "Earned", stamps: 1 },
      ]},
      { month: "Mar 2026", entries: [
        { date: "Thu 27 Mar 26", type: "Earned", stamps: 1 },
        { date: "Mon 10 Mar 26", type: "Earned", stamps: 1 },
      ]},
    ],
  },
  "zen-tea-house": {
    id: "zen-tea-house",
    name: "Zen Tea House",
    initials: "ZT",
    category: "Tea House · Matcha",
    categoryJp: "茶寮",
    location: "South Yarra, Melbourne VIC",
    joined: "Joined Sep 2022",
    accent: "#a8e6cc",
    bg: "#0d2e1e",
    visits: 18, activeStamps: 6, redemptions: 2,
    description: "A serene retreat drawing on 600-year-old Japanese tea ceremony traditions. Ceremonial-grade matcha whisked to order. Private tatami rooms available for groups.",
    stampTotal: 12,
    stampValidity: "Stamps valid 120 days from issue.",
    earning: [
      { rule: "Receive 1 stamp per visit." },
      { rule: "Receive 2 stamps for any tea ceremony experience." },
    ],
    rewards: [
      { at: 6,  reward: "Free seasonal wagashi sweet." },
      { at: 12, reward: "Free matcha of your choice." },
    ],
    milestones: [0.5],
    terms: [
      "Stamps are valid for 120 days from date of issue.",
      "Tea ceremony stamp bonus applied after session concludes.",
      "Rewards are non-transferable and cannot be exchanged for cash.",
    ],
    hours: [
      { day: "Tue – Fri", time: "10:00 – 18:00" },
      { day: "Sat – Sun",  time: "9:00 – 19:00" },
      { day: "Monday",    time: "Closed" },
    ],
    address: "5 Claremont St, South Yarra VIC 3141",
    phone: "+61 (3) 9827 3390",
    activity: [
      { month: "Apr 2026", entries: [
        { date: "Sat 11 Apr 26", type: "Earned", stamps: 2 },
      ]},
      { month: "Mar 2026", entries: [
        { date: "Sun 23 Mar 26", type: "Redeemed", stamps: -6, reward: "Wagashi sweet" },
        { date: "Sat 15 Mar 26", type: "Earned",   stamps: 2 },
        { date: "Tue 4 Mar 26",  type: "Earned",   stamps: 1 },
      ]},
    ],
  },
  "ramen-ichiban": {
    id: "ramen-ichiban",
    name: "Ramen Ichiban",
    initials: "RI",
    category: "Japanese · Ramen",
    categoryJp: "ラーメン",
    location: "Chinatown, Melbourne VIC",
    joined: "Joined Nov 2021",
    accent: "#d4a843",
    bg: "#0a0a0a",
    visits: 31, activeStamps: 9, redemptions: 7,
    description: "Tonkotsu broth simmered 18 hours. Chashu pork sliced to order. Noodles flown in from Fukuoka weekly. The bowl locals queue 40 minutes for — and would again.",
    stampTotal: 10,
    stampValidity: "Stamps valid 90 days from issue.",
    earning: [
      { rule: "Receive 1 stamp per ramen bowl ordered." },
      { rule: "Receive 1 bonus stamp on group orders of 3+." },
    ],
    rewards: [{ at: 10, reward: "Free ramen bowl of your choice." }],
    milestones: [],
    terms: [
      "Stamps are valid for 90 days from date of issue.",
      "Group bonus requires all diners to be seated together.",
      "Reward bowl excludes limited-edition seasonal specials.",
    ],
    hours: [
      { day: "Mon – Sun",   time: "11:30 – 21:30" },
      { day: "Public Hols", time: "12:00 – 20:00" },
    ],
    address: "114 Little Bourke St, Melbourne VIC 3000",
    phone: "+61 (3) 9663 7741",
    activity: [
      { month: "Apr 2026", entries: [
        { date: "Mon 13 Apr 26", type: "Earned", stamps: 1 },
        { date: "Thu 10 Apr 26", type: "Earned", stamps: 1 },
        { date: "Mon 7 Apr 26",  type: "Earned", stamps: 1 },
      ]},
      { month: "Mar 2026", entries: [
        { date: "Sat 29 Mar 26", type: "Redeemed", stamps: -10, reward: "Free ramen bowl" },
        { date: "Fri 21 Mar 26", type: "Earned",   stamps: 1 },
      ]},
    ],
  },
  "sakura-bakery": {
    id: "sakura-bakery",
    name: "Sakura Bakery",
    initials: "SB",
    category: "Japanese Bakery",
    categoryJp: "パン屋",
    location: "Richmond, Melbourne VIC",
    joined: "Joined Apr 2023",
    accent: "#f5c6d8",
    bg: "#5c2940",
    visits: 9, activeStamps: 4, redemptions: 1,
    description: "Japanese-inspired pastries baked fresh every morning. Matcha croissants, red bean danishes, sakura-flavoured cream puffs. Runs out by noon — get in early.",
    stampTotal: 8,
    stampValidity: "Stamps valid 60 days from issue.",
    earning: [
      { rule: "Receive 1 stamp per pastry purchased." },
      { rule: "Receive 1 bonus stamp on orders of 3 or more items." },
    ],
    rewards: [
      { at: 4,  reward: "Free drink of your choice." },
      { at: 8,  reward: "Free croissant of your choice." },
    ],
    milestones: [0.5],
    terms: [
      "Stamps are valid for 60 days from date of issue.",
      "Bonus stamp applied at time of purchase.",
      "Rewards valid for 14 days after reaching stamp goal.",
    ],
    hours: [
      { day: "Mon – Fri", time: "7:00 – 14:00" },
      { day: "Sat – Sun",  time: "7:30 – 13:00" },
    ],
    address: "67 Bridge Rd, Richmond VIC 3121",
    phone: "+61 (3) 9428 1155",
    activity: [
      { month: "Apr 2026", entries: [
        { date: "Sat 12 Apr 26", type: "Earned", stamps: 1 },
      ]},
      { month: "Mar 2026", entries: [
        { date: "Mon 24 Mar 26", type: "Earned",   stamps: 1 },
        { date: "Fri 14 Mar 26", type: "Redeemed", stamps: -4, reward: "Free drink" },
        { date: "Wed 5 Mar 26",  type: "Earned",   stamps: 2 },
      ]},
    ],
  },
  "tokyo-tacos": {
    id: "tokyo-tacos",
    name: "Tokyo Tacos",
    initials: "TT",
    category: "Japanese-Mexican Fusion",
    categoryJp: "和×メキシコ料理",
    location: "Collingwood, Melbourne VIC",
    joined: "Joined Jul 2022",
    accent: "#d4b8f0",
    bg: "#1a0a2e",
    visits: 14, activeStamps: 5, redemptions: 2,
    description: "Where Baja meets Tokyo. Wagyu birria tacos, yuzu-marinated carnitas, miso-glazed cauliflower. The mashup nobody asked for but everybody needed.",
    stampTotal: 10,
    stampValidity: "Stamps valid 90 days from issue.",
    earning: [
      { rule: "Receive 1 stamp for every 2 tacos ordered." },
      { rule: "Receive 1 bonus stamp on Taco Tuesday." },
    ],
    rewards: [{ at: 10, reward: "Free burrito of your choice." }],
    milestones: [],
    terms: [
      "Stamps are valid for 90 days from date of issue.",
      "Taco Tuesday bonus valid every Tuesday only.",
      "Burrito reward excludes premium protein add-ons.",
    ],
    hours: [
      { day: "Tue – Thu", time: "11:00 – 21:00" },
      { day: "Fri – Sun",  time: "11:00 – 22:30" },
      { day: "Monday",    time: "Closed" },
    ],
    address: "88 Johnston St, Collingwood VIC 3066",
    phone: "+61 (3) 9417 6640",
    activity: [
      { month: "Apr 2026", entries: [
        { date: "Fri 11 Apr 26", type: "Earned", stamps: 1 },
        { date: "Tue 8 Apr 26",  type: "Earned", stamps: 2 },
      ]},
      { month: "Mar 2026", entries: [
        { date: "Sat 22 Mar 26", type: "Earned", stamps: 1 },
        { date: "Tue 11 Mar 26", type: "Earned", stamps: 1 },
      ]},
    ],
  },
  "matcha-and-more": {
    id: "matcha-and-more",
    name: "Matcha & More",
    initials: "M+",
    category: "Matcha Bar",
    categoryJp: "抹茶バー",
    location: "Windsor, Melbourne VIC",
    joined: "Joined Oct 2022",
    accent: "#a8e6cc",
    bg: "#0d2e1e",
    visits: 11, activeStamps: 3, redemptions: 1,
    description: "Melbourne's first dedicated matcha bar. Over 12 matcha-based drinks, ceremonial-grade to everyday. Oat, almond, soy — all milks welcome. Vegan-friendly menu throughout.",
    stampTotal: 6,
    stampValidity: "Stamps valid 60 days from issue.",
    earning: [
      { rule: "Receive 1 stamp per drink purchased." },
    ],
    rewards: [
      { at: 2, reward: "Free matcha shot upgrade." },
      { at: 4, reward: "Free snack of your choice." },
      { at: 6, reward: "Free latte of your choice." },
    ],
    milestones: [0.33, 0.66],
    terms: [
      "Stamps are valid for 60 days from date of issue.",
      "Intermediate rewards must be claimed before progressing.",
      "Latte reward includes any size, any milk.",
    ],
    hours: [
      { day: "Mon – Fri", time: "7:30 – 17:00" },
      { day: "Sat – Sun",  time: "8:00 – 16:00" },
    ],
    address: "11 High St, Windsor VIC 3181",
    phone: "+61 (3) 9510 7733",
    activity: [
      { month: "Apr 2026", entries: [
        { date: "Mon 13 Apr 26", type: "Earned", stamps: 1 },
        { date: "Wed 9 Apr 26",  type: "Earned", stamps: 1 },
      ]},
      { month: "Mar 2026", entries: [
        { date: "Fri 28 Mar 26", type: "Redeemed", stamps: -2, reward: "Matcha shot upgrade" },
        { date: "Mon 17 Mar 26", type: "Earned",   stamps: 1 },
      ]},
    ],
  },
  "the-bento-box": {
    id: "the-bento-box",
    name: "The Bento Box",
    initials: "BB",
    category: "Japanese Takeaway",
    categoryJp: "弁当",
    location: "St Kilda, Melbourne VIC",
    joined: "Joined Jan 2024",
    accent: "#e8d5a3",
    bg: "#0f1c2e",
    visits: 3, activeStamps: 1, redemptions: 0,
    description: "Handcrafted bento boxes made fresh daily. Each box is a little work of art — seasonal vegetables, perfectly seasoned rice, rotating protein mains. Grab and go or eat in.",
    stampTotal: 8,
    stampValidity: "Stamps valid 90 days from issue.",
    earning: [
      { rule: "Receive 1 stamp per bento box purchased." },
      { rule: "Receive 1 bonus stamp when you bring your own container." },
    ],
    rewards: [{ at: 8, reward: "Free bento box of your choice." }],
    milestones: [],
    terms: [
      "Stamps are valid for 90 days from date of issue.",
      "BYO container must meet minimum 700ml capacity.",
      "Reward bento excludes premium seasonal specials.",
    ],
    hours: [
      { day: "Mon – Fri", time: "10:30 – 15:00" },
      { day: "Saturday",  time: "11:00 – 14:30" },
      { day: "Sunday",    time: "Closed" },
    ],
    address: "2 Acland St, St Kilda VIC 3182",
    phone: "+61 (3) 9534 2211",
    activity: [
      { month: "Apr 2026", entries: [
        { date: "Thu 10 Apr 26", type: "Earned", stamps: 1 },
      ]},
    ],
  },
  "udon-station": {
    id: "udon-station",
    name: "Udon Station",
    initials: "US",
    category: "Japanese · Udon",
    categoryJp: "うどん",
    location: "Docklands, Melbourne VIC",
    joined: "Joined Feb 2022",
    accent: "#d4b8f0",
    bg: "#1a0a2e",
    visits: 22, activeStamps: 10, redemptions: 4,
    description: "Hand-pulled udon using Sanuki-style wheat flour. Dashi made fresh every morning from kombu and katsuobushi. Minimalist fit-out, maximum flavour. ⚡ Reward ready.",
    stampTotal: 10,
    stampValidity: "Stamps valid 90 days from issue.",
    earning: [
      { rule: "Receive 1 stamp per udon dish ordered." },
      { rule: "Receive 1 bonus stamp on orders over $25." },
    ],
    rewards: [{ at: 10, reward: "Free udon of your choice." }],
    milestones: [],
    terms: [
      "Stamps are valid for 90 days from date of issue.",
      "Bonus stamp applied automatically at checkout.",
      "Reward valid for 30 days after reaching stamp goal.",
    ],
    hours: [
      { day: "Mon – Fri", time: "11:00 – 20:30" },
      { day: "Sat – Sun",  time: "11:00 – 21:00" },
    ],
    address: "820 Bourke St, Docklands VIC 3008",
    phone: "+61 (3) 9670 4412",
    activity: [
      { month: "Apr 2026", entries: [
        { date: "Sun 13 Apr 26", type: "Earned", stamps: 1 },
        { date: "Fri 11 Apr 26", type: "Earned", stamps: 1 },
      ]},
      { month: "Mar 2026", entries: [
        { date: "Wed 26 Mar 26", type: "Redeemed", stamps: -10, reward: "Free udon" },
        { date: "Sat 15 Mar 26", type: "Earned",   stamps: 2 },
      ]},
    ],
  },
  "kyoto-kitchen": {
    id: "kyoto-kitchen",
    name: "Kyoto Kitchen",
    initials: "KK",
    category: "Japanese Homestyle",
    categoryJp: "京都料理",
    location: "Hawthorn, Melbourne VIC",
    joined: "Joined May 2023",
    accent: "#d4a843",
    bg: "#0a0a0a",
    visits: 8, activeStamps: 3, redemptions: 0,
    description: "Comfort food inspired by Kyoto's neighbourhood kitchens. Slow-simmered curries, ochazuke, hand-rolled onigiri. Everything made with the patience of a rainy Kyoto afternoon.",
    stampTotal: 10,
    stampValidity: "Stamps valid 90 days from issue.",
    earning: [
      { rule: "Receive 1 stamp per main dish ordered." },
      { rule: "Receive 1 bonus stamp on orders over $30." },
    ],
    rewards: [
      { at: 5,  reward: "Free miso soup for your table." },
      { at: 10, reward: "Free curry of your choice." },
    ],
    milestones: [0.5],
    terms: [
      "Stamps are valid for 90 days from date of issue.",
      "Table miso soup reward applies to parties of up to 4.",
      "Curry reward excludes premium seasonal specials.",
    ],
    hours: [
      { day: "Mon – Fri", time: "11:30 – 20:30" },
      { day: "Sat – Sun",  time: "12:00 – 21:00" },
    ],
    address: "92 Glenferrie Rd, Hawthorn VIC 3122",
    phone: "+61 (3) 9819 5544",
    activity: [
      { month: "Apr 2026", entries: [
        { date: "Tue 8 Apr 26", type: "Earned", stamps: 1 },
      ]},
      { month: "Mar 2026", entries: [
        { date: "Sat 29 Mar 26", type: "Earned", stamps: 1 },
        { date: "Sat 15 Mar 26", type: "Earned", stamps: 1 },
      ]},
    ],
  },
  "noodle-bar": {
    id: "noodle-bar",
    name: "Noodle Bar",
    initials: "NB",
    category: "Pan-Asian Noodles",
    categoryJp: "麺料理",
    location: "Prahran, Melbourne VIC",
    joined: "Joined Aug 2022",
    accent: "#e8e8ea",
    bg: "#1c1c1e",
    visits: 12, activeStamps: 4, redemptions: 1,
    description: "Eight countries. Eight noodle styles. Rotating monthly specials pull from Vietnamese, Korean, Chinese, Thai, Malay and Japanese traditions. Always something new, always satisfying.",
    stampTotal: 8,
    stampValidity: "Stamps valid 90 days from issue.",
    earning: [
      { rule: "Receive 1 stamp per noodle bowl ordered." },
    ],
    rewards: [{ at: 8, reward: "Free ramen of your choice." }],
    milestones: [],
    terms: [
      "Stamps are valid for 90 days from date of issue.",
      "Reward valid on any bowl on the standard menu.",
      "Stamp program subject to change.",
    ],
    hours: [
      { day: "Mon – Sun", time: "11:00 – 21:30" },
    ],
    address: "178 Commercial Rd, Prahran VIC 3181",
    phone: "+61 (3) 9529 8860",
    activity: [
      { month: "Apr 2026", entries: [
        { date: "Sun 6 Apr 26",  type: "Earned", stamps: 1 },
      ]},
      { month: "Mar 2026", entries: [
        { date: "Fri 21 Mar 26", type: "Redeemed", stamps: -8, reward: "Free ramen" },
        { date: "Sat 8 Mar 26",  type: "Earned",   stamps: 2 },
        { date: "Mon 3 Mar 26",  type: "Earned",   stamps: 1 },
      ]},
    ],
  },
  "osaka-grill": {
    id: "osaka-grill",
    name: "Osaka Grill",
    initials: "OG",
    category: "Japanese BBQ · Yakitori",
    categoryJp: "大阪グリル",
    location: "Southbank, Melbourne VIC",
    joined: "Joined Dec 2021",
    accent: "#d4a843",
    bg: "#0a0a0a",
    visits: 15, activeStamps: 5, redemptions: 2,
    description: "Bincho charcoal yakitori in the heart of Southbank. Skewers grilled to order, sake poured cold. The smoke alone is worth the visit.",
    stampTotal: 12,
    stampValidity: "Stamps valid 90 days from issue.",
    earning: [
      { rule: "Receive 1 stamp for every 3 skewers ordered." },
      { rule: "Receive 1 bonus stamp on orders over $40." },
    ],
    rewards: [
      { at: 6,  reward: "Free serving of edamame & karaage." },
      { at: 12, reward: "Free skewer platter for 2." },
    ],
    milestones: [0.5],
    terms: [
      "Stamps are valid for 90 days from date of issue.",
      "Skewer count based on standard skewers; premium counts as 2.",
      "Platter reward requires minimum 2 diners.",
    ],
    hours: [
      { day: "Mon – Thu", time: "17:00 – 22:00" },
      { day: "Fri – Sun",  time: "12:00 – 23:00" },
    ],
    address: "3 Southgate Ave, Southbank VIC 3006",
    phone: "+61 (3) 9699 1122",
    activity: [
      { month: "Apr 2026", entries: [
        { date: "Fri 11 Apr 26", type: "Earned", stamps: 1 },
      ]},
      { month: "Mar 2026", entries: [
        { date: "Sat 22 Mar 26", type: "Redeemed", stamps: -6, reward: "Edamame & karaage" },
        { date: "Fri 14 Mar 26", type: "Earned",   stamps: 2 },
        { date: "Fri 7 Mar 26",  type: "Earned",   stamps: 2 },
      ]},
    ],
  },
  "mochi-dreams": {
    id: "mochi-dreams",
    name: "Mochi Dreams",
    initials: "MD",
    category: "Japanese Sweets",
    categoryJp: "和菓子",
    location: "Chadstone, Melbourne VIC",
    joined: "Joined Mar 2024",
    accent: "#f5c6d8",
    bg: "#5c2940",
    visits: 5, activeStamps: 3, redemptions: 0,
    description: "Handmade mochi ice cream in 20+ flavours. Seasonal rotations, limited editions and a build-your-own-box option. The perfect little gift — if you can resist eating it first.",
    stampTotal: 6,
    stampValidity: "Stamps valid 60 days from issue.",
    earning: [
      { rule: "Receive 1 stamp per mochi purchase." },
      { rule: "Receive 1 bonus stamp per box of 6+." },
    ],
    rewards: [{ at: 6, reward: "Free mochi of your choice." }],
    milestones: [],
    terms: [
      "Stamps are valid for 60 days from date of issue.",
      "Box bonus stamp requires single purchase of 6 or more.",
      "Mochi reward excludes limited-edition and seasonal flavours.",
    ],
    hours: [
      { day: "Mon – Sun", time: "10:00 – 19:00" },
    ],
    address: "Shop 142, Chadstone Shopping Centre VIC 3148",
    phone: "+61 (3) 9569 7788",
    activity: [
      { month: "Apr 2026", entries: [
        { date: "Sat 12 Apr 26", type: "Earned", stamps: 1 },
        { date: "Wed 2 Apr 26",  type: "Earned", stamps: 1 },
      ]},
      { month: "Mar 2026", entries: [
        { date: "Sun 16 Mar 26", type: "Earned", stamps: 1 },
      ]},
    ],
  },
  "tempura-house": {
    id: "tempura-house",
    name: "Tempura House",
    initials: "TH",
    category: "Japanese · Tempura",
    categoryJp: "天ぷら",
    location: "East Melbourne, Melbourne VIC",
    joined: "Joined Feb 2022",
    accent: "#d4a843",
    bg: "#0a0a0a",
    visits: 20, activeStamps: 8, redemptions: 3,
    description: "Light-as-air tempura fried in premium sesame oil. Seasonal vegetables, tiger prawns, and a legendary kakiage that regulars order twice. Omakase sets available.",
    stampTotal: 10,
    stampValidity: "Stamps valid 90 days from issue.",
    earning: [
      { rule: "Receive 1 stamp per tempura set ordered." },
      { rule: "Receive 1 bonus stamp on omakase experiences." },
    ],
    rewards: [
      { at: 5,  reward: "Free miso soup & pickles." },
      { at: 10, reward: "Free tempura set meal." },
    ],
    milestones: [0.5],
    terms: [
      "Stamps are valid for 90 days from date of issue.",
      "Omakase bonus requires advance booking.",
      "Set meal reward applies to standard menu only.",
    ],
    hours: [
      { day: "Tue – Fri", time: "12:00 – 21:00" },
      { day: "Sat – Sun",  time: "11:30 – 22:00" },
      { day: "Monday",    time: "Closed" },
    ],
    address: "56 Albert St, East Melbourne VIC 3002",
    phone: "+61 (3) 9415 3300",
    activity: [
      { month: "Apr 2026", entries: [
        { date: "Sun 13 Apr 26", type: "Earned", stamps: 1 },
        { date: "Fri 4 Apr 26",  type: "Earned", stamps: 2 },
      ]},
      { month: "Mar 2026", entries: [
        { date: "Sat 22 Mar 26", type: "Redeemed", stamps: -5, reward: "Miso soup & pickles" },
        { date: "Sun 9 Mar 26",  type: "Earned",   stamps: 2 },
        { date: "Tue 4 Mar 26",  type: "Earned",   stamps: 1 },
      ]},
    ],
  },
  "wagashi-studio": {
    id: "wagashi-studio",
    name: "Wagashi Studio",
    initials: "WS",
    category: "Japanese Confectionery",
    categoryJp: "和菓子工房",
    location: "Fitzroy North, Melbourne VIC",
    joined: "Joined Jul 2023",
    accent: "#f5c6d8",
    bg: "#5c2940",
    visits: 6, activeStamps: 4, redemptions: 0,
    description: "A tiny studio producing seasonal wagashi sweets made to 300-year-old recipes. Nerikiri, yokan, dorayaki. Eat them as art, eat them as dessert — just eat them fresh.",
    stampTotal: 8,
    stampValidity: "Stamps valid 90 days from issue.",
    earning: [
      { rule: "Receive 1 stamp per sweet purchased." },
      { rule: "Receive 2 stamps on wagashi workshop attendance." },
    ],
    rewards: [{ at: 8, reward: "Free sweet of your choice." }],
    milestones: [],
    terms: [
      "Stamps are valid for 90 days from date of issue.",
      "Workshop stamp bonus applied on day of attendance.",
      "Sweet reward valid for 7 days; wagashi must be in season.",
    ],
    hours: [
      { day: "Wed – Fri", time: "10:00 – 17:00" },
      { day: "Sat – Sun",  time: "9:00 – 16:00" },
      { day: "Mon – Tue", time: "Closed" },
    ],
    address: "27 St Georges Rd, Fitzroy North VIC 3068",
    phone: "+61 (3) 9481 6622",
    activity: [
      { month: "Apr 2026", entries: [
        { date: "Sat 12 Apr 26", type: "Earned", stamps: 2 },
        { date: "Wed 2 Apr 26",  type: "Earned", stamps: 1 },
      ]},
      { month: "Mar 2026", entries: [
        { date: "Sun 23 Mar 26", type: "Earned", stamps: 1 },
      ]},
    ],
  },
};

function buildFallback(id) {
  const name = id ? id.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase()) : "Unknown Business";
  return {
    id, name, initials: name.slice(0, 2).toUpperCase(),
    category: "Loyalty Partner", categoryJp: "パートナー店",
    location: "Melbourne VIC", joined: "Recently joined",
    accent: "#F59E0B", bg: "#0f1c2e",
    visits: 0, activeStamps: 0, redemptions: 0,
    description: "Welcome to this Hush Loyalty partner. Collect stamps and unlock rewards every visit.",
    stampTotal: 10, stampValidity: "Stamps valid 90 days from issue.",
    earning: [{ rule: "Receive 1 stamp per qualifying visit." }],
    rewards: [{ at: 10, reward: "Check in-store for your reward." }],
    milestones: [], terms: ["Stamp program rules subject to change."],
    hours: [{ day: "Mon – Sun", time: "See in-store" }],
    address: "Melbourne VIC", phone: "—",
    activity: [],
  };
}

function StampGrid({ stamps, total, accent }) {
  const dotSize = total <= 10 ? 22 : 16;
  const gap = total <= 10 ? 8 : 5;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap, marginTop: 4 }}>
      {Array.from({ length: total }).map((_, idx) => {
        const filled = idx < stamps;
        return (
          <div key={idx} style={{
            width: dotSize, height: dotSize, borderRadius: "50%", flexShrink: 0,
            background: filled
              ? `radial-gradient(circle at 38% 32%, rgba(255,255,255,0.9) 0%, ${accent} 60%)`
              : "rgba(255,255,255,0.07)",
            border: filled ? "none" : `1.5px solid ${accent}44`,
            boxShadow: filled ? `0 0 0 2px rgba(255,255,255,0.1), 0 0 8px ${accent}66` : "none",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {filled && (
              <svg width={dotSize * 0.48} height={dotSize * 0.48} viewBox="0 0 12 12" fill="none">
                <path d="M2 6l3 3 5-5" stroke="rgba(0,0,0,0.45)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </div>
        );
      })}
    </div>
  );
}

function Tabs({ active, onChange, accent }) {
  const tabs = [
    { id: "card",     label: "Stamp Card" },
    { id: "rewards",  label: "Rewards Program" },
    { id: "activity", label: "Activity" },
  ];
  return (
    <div style={{ display: "flex", borderBottom: "1px solid rgba(255,255,255,0.1)", marginBottom: 20 }}>
      {tabs.map(t => {
        const isActive = active === t.id;
        return (
          <button key={t.id} onClick={() => onChange(t.id)} style={{
            flex: 1, background: "none", border: "none", cursor: "pointer",
            padding: "12px 4px 10px", textAlign: "center",
            borderBottom: isActive ? `2px solid ${accent}` : "2px solid transparent",
            transition: "border-color 0.2s ease",
          }}>
            <div style={{ fontSize: 12, fontWeight: isActive ? 700 : 500, color: isActive ? "white" : "rgba(255,255,255,0.4)", transition: "color 0.2s ease" }}>{t.label}</div>
          </button>
        );
      })}
    </div>
  );
}

function Box({ children, style = {} }) {
  return (
    <div style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 16, padding: "16px 18px", marginBottom: 12, ...style }}>
      {children}
    </div>
  );
}

function SectionLabel({ icon, text, accent }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
      <div style={{ width: 32, height: 32, borderRadius: 10, background: `${accent}22`, border: `1px solid ${accent}40`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {icon}
      </div>
      <span style={{ fontSize: 15, fontWeight: 700, color: "white" }}>{text}</span>
    </div>
  );
}

function TabCard({ biz }) {
  const { accent, bg, activeStamps, stampTotal, rewards, stampValidity } = biz;
  const isReady = activeStamps >= stampTotal;
  const remaining = stampTotal - activeStamps;
  const progress = activeStamps / stampTotal;
  return (
    <div style={{ animation: "fadeIn 0.25s ease" }}>
      <div style={{ borderRadius: 20, background: bg, border: `1px solid ${accent}30`, boxShadow: `0 12px 48px rgba(0,0,0,0.5)`, overflow: "hidden", marginBottom: 16, position: "relative" }}>
        <div style={{ height: 4, background: `${accent}18` }}>
          <div style={{ height: "100%", width: `${progress * 100}%`, background: accent, transition: "width 0.5s ease", boxShadow: `0 0 8px ${accent}88` }} />
        </div>
        <div style={{ padding: "20px 20px 16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 10, color: `${accent}88`, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>Hush Loyalty</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: accent, marginTop: 2, letterSpacing: -0.3 }}>{biz.name}</div>
              <div style={{ fontSize: 11, color: `${accent}60`, marginTop: 2 }}>🎁 {rewards[rewards.length - 1]?.reward}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 32, fontWeight: 900, color: accent, lineHeight: 1 }}>{activeStamps}</div>
              <div style={{ fontSize: 11, color: `${accent}60` }}>/ {stampTotal} stamps</div>
            </div>
          </div>
          <StampGrid stamps={activeStamps} total={stampTotal} accent={accent} />
          <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 10, color: `${accent}55` }}>{stampValidity}</div>
            {isReady
              ? <span style={{ fontSize: 11, fontWeight: 700, color: "#34d399", background: "rgba(52,211,153,0.15)", border: "1px solid rgba(52,211,153,0.4)", borderRadius: 20, padding: "3px 10px" }}>⚡ Ready</span>
              : <span style={{ fontSize: 11, color: `${accent}70` }}>{remaining} to go</span>
            }
          </div>
        </div>
      </div>
      <button style={{ width: "100%", padding: "15px 0", borderRadius: 14, border: "none", marginBottom: 16, background: isReady ? `linear-gradient(135deg, ${accent}, ${accent}cc)` : "rgba(255,255,255,0.06)", color: isReady ? "#000" : "rgba(255,255,255,0.3)", fontSize: 15, fontWeight: 800, cursor: isReady ? "pointer" : "not-allowed", boxShadow: isReady ? `0 6px 24px ${accent}55` : "none", transition: "all 0.2s ease" }}>
        {isReady ? "🎉  Redeem Reward" : `${remaining} more stamp${remaining !== 1 ? "s" : ""} to unlock reward`}
      </button>
      <div style={{ display: "flex", gap: 8 }}>
        {[{ icon: "🕐", label: stampValidity }, { icon: "📍", label: biz.location }].map((chip, i) => (
          <div key={i} style={{ flex: 1, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 12, padding: "10px 12px" }}>
            <div style={{ fontSize: 14, marginBottom: 2 }}>{chip.icon}</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.45)", lineHeight: 1.4 }}>{chip.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TabRewards({ biz }) {
  const { accent, earning, rewards, terms } = biz;
  return (
    <div style={{ animation: "fadeIn 0.25s ease" }}>
      <SectionLabel accent={accent} text="Earning" icon={
        <svg width="16" height="16" viewBox="0 0 24 24" fill={accent}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
      }/>
      <Box style={{ marginBottom: 16 }}>
        {earning.map((e, i) => (
          <div key={i} style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", lineHeight: 1.5, paddingBottom: i < earning.length - 1 ? 10 : 0, marginBottom: i < earning.length - 1 ? 10 : 0, borderBottom: i < earning.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none" }}>{e.rule}</div>
        ))}
      </Box>
      <SectionLabel accent={accent} text="Rewards" icon={
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round"><rect x="3" y="11" width="18" height="11" rx="2"/><rect x="2" y="7" width="20" height="4" rx="1"/><line x1="12" y1="7" x2="12" y2="22"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>
      }/>
      <Box style={{ marginBottom: 16 }}>
        {rewards.map((r, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: i < rewards.length - 1 ? 10 : 0, marginBottom: i < rewards.length - 1 ? 10 : 0, borderBottom: i < rewards.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none" }}>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", flex: 1 }}>{r.reward}</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: accent, background: `${accent}18`, border: `1px solid ${accent}40`, borderRadius: 20, padding: "3px 10px", flexShrink: 0, marginLeft: 10 }}>{r.at} stamps</div>
          </div>
        ))}
      </Box>
      <Box style={{ background: "rgba(255,255,255,0.03)" }}>
        {terms.map((t, i) => (
          <div key={i} style={{ display: "flex", gap: 8, fontSize: 12, color: "rgba(255,255,255,0.4)", lineHeight: 1.5, marginBottom: i < terms.length - 1 ? 8 : 0 }}>
            <span style={{ flexShrink: 0, marginTop: 1 }}>•</span><span>{t}</span>
          </div>
        ))}
      </Box>
    </div>
  );
}

function TabActivity({ biz }) {
  const { accent, activity } = biz;
  if (!activity || activity.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "60px 32px", animation: "fadeIn 0.25s ease" }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>📭</div>
        <div style={{ fontSize: 16, fontWeight: 700, color: "white", marginBottom: 6 }}>No activity yet</div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>Your stamp history will appear here.</div>
      </div>
    );
  }
  return (
    <div style={{ animation: "fadeIn 0.25s ease" }}>
      {activity.map((group, gi) => (
        <div key={gi} style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: accent, background: `${accent}18`, border: `1px solid ${accent}30`, borderRadius: 8, padding: "5px 12px", display: "inline-block", marginBottom: 10, letterSpacing: 0.5 }}>{group.month}</div>
          <Box style={{ padding: 0, overflow: "hidden" }}>
            {group.entries.map((e, i) => {
              const isRedeem = e.type === "Redeemed";
              return (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "13px 16px", borderBottom: i < group.entries.length - 1 ? "1px solid rgba(255,255,255,0.07)" : "none" }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "white" }}>{e.date}</div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 1 }}>{isRedeem && e.reward ? `Redeemed · ${e.reward}` : e.type}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontSize: 16, fontWeight: 800, color: isRedeem ? "#f87171" : accent }}>{isRedeem ? e.stamps : `+${e.stamps}`}</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill={isRedeem ? "#f87171" : accent}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                  </div>
                </div>
              );
            })}
          </Box>
        </div>
      ))}
    </div>
  );
}

function InfoModal({ biz, onClose }) {
  const { accent } = biz;
  return (
    <div onClick={e => { if (e.target === e.currentTarget) onClose(); }} style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)", display: "flex", flexDirection: "column", justifyContent: "flex-end", animation: "fadeIn 0.18s ease" }}>
      <div style={{ background: "#111118", borderRadius: "24px 24px 0 0", paddingBottom: 40, border: "1px solid rgba(255,255,255,0.1)", borderBottom: "none", animation: "slideUp 0.28s cubic-bezier(0.32,0.72,0,1)", maxHeight: "80vh", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "center", paddingTop: 12, paddingBottom: 4 }}>
          <div style={{ width: 36, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.2)" }} />
        </div>
        <div style={{ padding: "16px 24px 8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: "white" }}>{biz.name}</div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "rgba(255,255,255,0.6)", borderRadius: "50%", width: 32, height: 32, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
        </div>
        <div style={{ padding: "0 24px 24px" }}>
          <div style={{ width: 72, height: 72, borderRadius: "50%", background: biz.bg, border: `2px solid ${accent}50`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 800, color: accent, margin: "12px auto 16px" }}>{biz.initials}</div>
          <div style={{ textAlign: "center", marginBottom: 20 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: "white" }}>{biz.name}</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>{biz.location}</div>
          </div>
          {[{ icon: "📍", label: biz.address }, { icon: "📞", label: biz.phone }].map((row, i) => (
            <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
              <span style={{ fontSize: 16, flexShrink: 0 }}>{row.icon}</span>
              <span style={{ fontSize: 13, color: "rgba(255,255,255,0.7)" }}>{row.label}</span>
            </div>
          ))}
          <div style={{ marginTop: 16, marginBottom: 8 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "white", marginBottom: 10 }}>Opening Hours</div>
            {biz.hours.map((h, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: i < biz.hours.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>{h.day}</span>
                <span style={{ fontSize: 12, fontWeight: 500, color: h.time === "Closed" ? "#f87171" : "rgba(255,255,255,0.85)" }}>{h.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BusinessDetail() {
  const [tab, setTab] = useState("card");
  const [showInfo, setShowInfo] = useState(false);

  // Support both /Business/:id (route param) and ?id= (query param)
  const pathId = window.location.pathname.split("/Business/")[1];
  const queryId = new URLSearchParams(window.location.search).get("id");
  const rawId = pathId || queryId || "";
  const id = rawId.toLowerCase().replace(/\s+/g, "-");

  const biz = BUSINESSES[id] || buildFallback(id || "unknown");
  const { accent, activeStamps, stampTotal, visits, redemptions } = biz;
  const isReady = activeStamps >= stampTotal;

  return (
    <div style={{ minHeight: "100vh", fontFamily: "'Inter', -apple-system, sans-serif", color: "white", position: "relative" }}>
      <div style={{ position: "fixed", inset: 0, zIndex: 0, backgroundImage: `url('${BG_IMAGE}')`, backgroundSize: "cover", backgroundPosition: "center" }} />
      <div style={{ position: "fixed", inset: 0, zIndex: 0, background: "rgba(0,0,0,0.35)" }} />

      <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 390, margin: "0 auto", height: "100vh", overflowY: "auto", boxSizing: "border-box" }} className="no-scrollbar">

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "max(20px, env(safe-area-inset-top)) 20px 16px" }}>
          <button onClick={() => window.history.back()} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)", color: "white", borderRadius: "50%", width: 38, height: 38, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => setShowInfo(true)} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)", color: "white", borderRadius: "50%", width: 38, height: 38, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
            </button>
            <button style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)", color: "white", borderRadius: "50%", width: 38, height: 38, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="17" y="17" width="3" height="3"/></svg>
            </button>
          </div>
        </div>

        {/* Business identity */}
        <div style={{ padding: "0 20px 20px", display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 60, height: 60, borderRadius: "50%", background: biz.bg, border: `2px solid ${accent}50`, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 800, color: accent, boxShadow: `0 0 20px ${accent}33` }}>
            {biz.initials}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: "white", letterSpacing: -0.3 }}>{biz.name}</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginTop: 1 }}>{biz.location}</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", fontFamily: "'Noto Sans JP', sans-serif", marginTop: 1 }}>{biz.joined}</div>
          </div>
          {isReady && (
            <div style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.5)", borderRadius: 20, padding: "4px 10px", fontSize: 10, fontWeight: 700, color: "#F59E0B", flexShrink: 0 }}>⚡ Ready</div>
          )}
        </div>

        {/* Stats row */}
        <div style={{ display: "flex", gap: 8, padding: "0 20px 20px" }}>
          {[
            { val: visits, label: "# of Visits" },
            { val: `${activeStamps}`, sub: `/ ${stampTotal} Stamps`, label: "Active" },
            { val: redemptions, label: "Redemptions" },
          ].map((s, i) => (
            <div key={i} style={{ flex: 1, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 14, padding: "10px 8px", textAlign: "center" }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: i === 1 ? accent : "white", lineHeight: 1 }}>{s.val}</div>
              {s.sub && <div style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", marginTop: 1 }}>{s.sub}</div>}
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs + content */}
        <div style={{ padding: "0 20px" }}>
          <Tabs active={tab} onChange={setTab} accent={accent} />
          {tab === "card"     && <TabCard     biz={biz} />}
          {tab === "rewards"  && <TabRewards  biz={biz} />}
          {tab === "activity" && <TabActivity biz={biz} />}
        </div>

        <div style={{ height: 120 }} />
      </div>

      <BottomNav active="cards" />
      {showInfo && <InfoModal biz={biz} onClose={() => setShowInfo(false)} />}

      <style>{`
        ${GLOBAL_STYLES}
        @keyframes fadeIn  { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }
        @keyframes slideUp { from { transform:translateY(100%); } to { transform:translateY(0); } }
      `}</style>
    </div>
  );
}
