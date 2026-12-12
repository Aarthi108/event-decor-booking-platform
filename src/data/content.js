// Photos that rotate in the hero banner, in order.
export const HERO_IMAGES = [
  "/images/birthday-kpop-demon-hunters.jpg",
  "/images/birthday-paw-patrol.jpg",
  "/images/birthday-lion-king.jpg",
  "/images/birthday-teddy-bear.jpg",
  "/images/cradle-ceremony.jpg",
  "/images/shop-opening.jpg",
  "/images/birthday-speed-limit.jpg",
  "/images/birthday-fast-one-cake.jpg",
  "/images/birthday-fast-one-backdrop.jpg",
];

// Portfolio projects. "imgs" lists the photos shown when a project is opened.
export const PROJECTS = [
  {
    cat: "Birthday",
    title: "K-Pop Demon Hunters Birthday",
    short:
      "A K-pop stage with purple drapes, glitter walls and character cutouts.",
    desc: "A bold birthday stage with a deep purple bow, sparkling silver backdrop and balloon arch, framed by two larger-than-life character cutouts.",
    imgs: ["/images/birthday-kpop-demon-hunters.jpg"],
  },
  {
    cat: "Birthday",
    title: "Paw Patrol Birthday",
    short: "Blue, red and yellow balloons with Chase and Marshall.",
    desc: "A playful Paw Patrol setup with a blue arch, a balloon garland in the show's colours and paw-print confetti on the floor.",
    imgs: ["/images/birthday-paw-patrol.jpg"],
  },
  {
    cat: "Birthday",
    title: "The Lion King Birthday",
    short: "A golden arch and balloon garland with Simba and Timon.",
    desc: "A warm savanna theme in gold, orange and yellow, with a pampas feature, a hand-painted sun and Simba and Timon cutouts.",
    imgs: ["/images/birthday-lion-king.jpg"],
  },
  {
    cat: "Birthday",
    title: "Teddy Bear Birthday",
    short: "Soft blue and gold with a hot air balloon and teddy bears.",
    desc: "A gentle nursery-style setup with a striped hot air balloon, arches in soft blue, a cloud of white balloons and two large teddy bears.",
    imgs: ["/images/birthday-teddy-bear.jpg"],
  },
  {
    cat: "Birthday",
    title: "Race Car Speed Limit Birthday",
    short: "A checkered race track theme with racing tyres and a speed sign.",
    desc: "A race-day celebration with a winding road, checkered flags, racing tyres and a blue race car cutout.",
    imgs: ["/images/birthday-speed-limit.jpg"],
  },
  {
    cat: "Birthday",
    title: "Fast One Birthday",
    short:
      "A Fast One cake table with checkered pedestals and a shimmering backdrop.",
    desc: "A first-birthday setup with a checkered cake stand, cupcake stands and a Fast One backdrop, finished with a glowing number one.",
    imgs: [
      "/images/birthday-fast-one-cake.jpg",
      "/images/birthday-fast-one-backdrop.jpg",
    ],
  },
  {
    cat: "Special Events",
    title: "Cradle Ceremony",
    short: "Peach and white florals with a flower swing and draped fabric.",
    desc: "An elegant cradle ceremony with a floral canopy, peach drapes and a white floral swing, set against a soft white backdrop.",
    imgs: ["/images/cradle-ceremony.jpg"],
  },
  {
    cat: "Shop Openings",
    title: "Grand Opening Entryway",
    short: "Blue, white and gold balloon arches with a red carpet.",
    desc: "A grand-opening entrance with balloon columns in blue, white and gold, a welcome banner and a red carpet to greet customers.",
    imgs: ["/images/shop-opening.jpg"],
  },
];

export const PROJECT_CATEGORIES = [
  "All",
  "Birthday",
  "Baby Shower",
  "Anniversary",
  "Floral",
  "Balloon",
  "Festival",
  "Corporate",
  "Community",
  "Shop Openings",
  "Surprise",
  "Special Events",
];

// Services offered. Each card shows one of these.
export const SERVICES = [
  {
    img: "/images/birthday-kpop-demon-hunters.jpg",
    alt: "Birthday décor",
    title: "Birthday Party Decorations",
    text: "Bright, joyful balloon clusters, table styling and personal touches for every age, from first birthdays to milestone celebrations.",
  },
  {
    img: "/images/cradle-ceremony.jpg",
    alt: "Baby shower décor",
    title: "Baby Shower Decorations",
    text: "Soft, gentle palettes in blush, ivory and sage, with bunting, pom-poms and floral accents that feel warm and welcoming.",
  },
  {
    img: "/images/birthday-teddy-bear.jpg",
    alt: "Anniversary décor",
    title: "Anniversary Decorations",
    text: "Romantic hearts, rose and gold balloons and floral arrangements that celebrate the years you have shared.",
  },
  {
    img: "/images/birthday-lion-king.jpg",
    alt: "Festival décor",
    title: "Diwali and Festival Decorations",
    text: "Glowing lanterns, warm lights and rich colours that bring festive spirit into your home or venue.",
  },
  {
    img: "/images/shop-opening.jpg",
    alt: "Corporate event décor",
    title: "Corporate Event Decorations",
    text: "Clean, polished backdrops and stage styling that suit professional gatherings, launches and award evenings.",
  },
  {
    img: "/images/birthday-paw-patrol.jpg",
    alt: "Community event décor",
    title: "Community Party Decorations",
    text: "Cheerful garlands, bunting and table décor that bring neighbours, schools and groups together.",
  },
  {
    img: "/images/shop-opening.jpg",
    alt: "Shop opening décor",
    title: "Shop Opening Decorations",
    text: "Eye-catching entrance arches, balloon features and grand-opening styling that welcome customers in.",
  },
  {
    img: "/images/birthday-fast-one-backdrop.jpg",
    alt: "Surprise party décor",
    title: "Surprise Party Decorations",
    text: "Hidden-reveal setups, gift-box styling and a balloon burst that make the big moment unforgettable.",
  },
  {
    img: "/images/birthday-fast-one-cake.jpg",
    alt: "Balloon and floral décor",
    title: "Balloon and Floral Decorations",
    text: "Balloons and blooms designed together, from a single centrepiece to a full feature wall.",
  },
];

// Price packages. "price" must match one of the BUDGETS values below.
export const PACKAGES = [
  {
    img: "/images/birthday-fast-one-cake.jpg",
    alt: "Package 1 reference",
    label: "Package 1",
    price: "Under $300",
    name: "Little Celebration",
    items: [
      "Balloon bunch for the table",
      "Table accent with florals",
      "Simple styling advice",
    ],
  },
  {
    img: "/images/birthday-teddy-bear.jpg",
    alt: "Package 2 reference",
    label: "Package 2",
    price: "$300–$500",
    name: "Sweet Gathering",
    items: [
      "Balloon garland strip",
      "Floral table centrepiece",
      "Welcome sign area",
    ],
  },
  {
    img: "/images/cradle-ceremony.jpg",
    alt: "Package 3 reference",
    label: "Package 3",
    price: "$500–$800",
    name: "Full Party Look",
    items: [
      "Balloon garland and backdrop",
      "Florals for two tables",
      "Photo-corner styling",
    ],
  },
  {
    img: "/images/birthday-lion-king.jpg",
    alt: "Package 4 reference",
    label: "Package 4",
    price: "$800–$1,500",
    name: "Signature Setup",
    items: [
      "Balloon arch feature",
      "Floral centrepieces",
      "Entrance and lounge styling",
    ],
  },
  {
    img: "/images/birthday-kpop-demon-hunters.jpg",
    alt: "Package 5 reference",
    label: "Package 5",
    price: "$1,500+",
    name: "Grand Celebration",
    items: [
      "Custom stage or feature design",
      "Multiple décor zones",
      "Design consultation and mock-up",
    ],
  },
];

// Ready-made balloon pieces.
export const GRAB_AND_GO = [
  {
    img: "/images/birthday-paw-patrol.jpg",
    alt: "Balloon garland",
    title: "Balloon Garlands",
    text: "A flowing line of balloons for a table, wall or doorway. Customization: colours, length, balloon sizes.",
  },
  {
    img: "/images/birthday-lion-king.jpg",
    alt: "Balloon arch",
    title: "Balloon Garland with One Arch",
    text: "A garland that rises into a single arch, a simple way to frame a photo spot or entrance. Customization: arch size and colour palette.",
  },
  {
    img: "/images/birthday-speed-limit.jpg",
    alt: "Balloon cutout",
    title: "Balloon Arrangement with One Cutout",
    text: "A balloon cluster around a heart or number cutout, perfect for a birthday, anniversary or a single special word. Customization: cutout shape and colours.",
  },
  {
    img: "/images/birthday-kpop-demon-hunters.jpg",
    alt: "Arch and cutout combination",
    title: "Arch and Cutout Combinations",
    text: "An arch and a cutout together for a bigger statement at a party or shop opening. Customization: layout, size and balloon finish.",
  },
  {
    img: "/images/birthday-fast-one-cake.jpg",
    alt: "Balloon and floral table arrangement",
    title: "Grab-and-Go Table Arrangements",
    text: "A compact balloon and floral arrangement for a dessert or gift table, ready to collect. Customization: colour and florals.",
  },
  {
    img: "/images/birthday-teddy-bear.jpg",
    alt: "Custom balloon arrangement",
    title: "Custom Balloon Arrangements",
    text: "Tell me what you have in mind and I will design a balloon arrangement around it. Customization: anything you can describe or show me.",
  },
];

// Client testimonials.
export const TESTIMONIALS = [
  {
    quote:
      "The decor was literally the most liked and asked about in the event. Your creativity, effort, and attention to detail really made a big difference. We received so many compliments.",
    who: "Deepthi, big day celebration",
  },
  {
    quote:
      "She did such an amazing job! I had a vision in mind, and she brought it to life perfectly. … She and her team handled everything like pros. She stayed till the end to make sure it all stayed in place. I totally recommend her!",
    who: "Swathi, outdoor event on a hill",
  },
  {
    quote:
      "The decoration looks beautiful, you guys did a great job. Thank you! I would def recommend you guys.",
    who: "Fatima, Haldi event decor",
  },
  {
    quote:
      "The colors and the way you put together everything for the backdrop, center pieces and welcome sign was so perfect. Thank you for going above and beyond to make everything look so amazing. We will recommend you to my friends and family.",
    who: "Aman, BIL's engagement party",
  },
  {
    quote:
      "Thank you for the most beautiful setup. You brought my vision to life and made everything feel like a dream.",
    who: "Fatima, Instagram comment",
  },
  {
    quote:
      "They created a super fun and speedy atmosphere with decorations that fit the theme perfectly. Kids and adults loved it!",
    who: "Gayathri, Fast One 1st birthday",
  },
  {
    quote:
      "Aarthi did an amazing job with my son's 1st birthday decorations! The outcome was beyond our expectations. Her creativity and attention to detail truly stood out, and she put in 100% effort to make everything look beautiful.",
    who: "Niroshi, son's 1st birthday",
  },
  {
    quote:
      "Thank you so much for making our baby's first birthday so beautiful and memorable, Aarthi! You were such a delight to work with, and your commitment and attention to detail was truly appreciated!",
    who: "Nikita, baby's first birthday",
  },
  {
    quote:
      "Thank you for making our event truly unforgettable. Your decor brought such elegance and charm, and collaborating with you was an absolute delight. We were especially touched by the surprise of the red carpet and entry sign.",
    who: "Shravani, event with red carpet",
  },
];

// Photos for the Instagram grid.
export const INSTAGRAM_IMAGES = [
  "/images/birthday-lion-king.jpg",
  "/images/birthday-teddy-bear.jpg",
  "/images/shop-opening.jpg",
  "/images/birthday-fast-one-backdrop.jpg",
];

// Choices for the enquiry form.
export const EVENT_TYPES = [
  "Birthday",
  "Baby Shower",
  "Anniversary",
  "Festival",
  "Corporate Event",
  "Community Event",
  "Shop Opening",
  "Other",
];

export const BUDGETS = [
  "Under $300",
  "$300–$500",
  "$500–$800",
  "$800–$1,500",
  "$1,500+",
  "Not decided yet",
];

export const SERVICE_CHOICES = [
  "Full Event Decoration",
  "Balloon Decoration",
  "Floral Decoration",
  "Grab & Go",
  "Custom Setup",
];
