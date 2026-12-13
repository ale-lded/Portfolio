/**
 * The English copy: the reference the other languages (it.ts, fr.ts) must match, field
 * for field. Components never import this file: they import ../content, which picks
 * the language of the page. Fields marked TODO are still waiting for real content.
 */

export const person = {
  name: 'Alessio Mura',
  initials: 'AM',
  /** Service line: the hero title, and the text that transforms on scroll.
   *  The words between **double asterisks** take the light accent */
  tagline: 'Websites, **made to measure.**',
  role: 'Web designer & developer',
  lead: '“I listen first, then design and build a website that fits your business, down to the smallest detail.”',
}

export const nav = {
  label: 'Main',
  /** The logo at the top left, a link to this language's home */
  logoAlt: 'Alessio Mura – web designer and photographer',
  links: [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ],
}

export const hero = {
  stageLabel: 'Introduction and work',
  meta: 'Lyon, France — 2026',
  hint: 'scroll',
  /** The small line above the title, with a pulsing dot */
  status: 'Available for new projects',
  /** The button under the title, down to the contact section */
  cta: 'Let’s talk about your project',
  /** The three steps of the hero sequence, shown bottom left while it plays.
   *  Counted as 1/3…3/3, so they never read like the section numbers (01 — …) */
  phases: ['1/3 · Idea', '2/3 · Code', '3/3 · Work'],
}

/** The restaurant hero: the fire in the dark opens onto the kitchen, then the dishes come in */
export const kitchen = {
  label: 'Websites and photos for restaurants',
  /** Between **double asterisks** the big part; the rest follows, finer and in amber */
  title: '**Websites and photos** for restaurants.',
  sub: 'By a former restaurant owner · Lyon – Roanne',
  packs: 'See the packages',
  whatsapp: 'WhatsApp',
  hint: 'scroll',
  chefAlt: 'Alessio topping a pizza, the wood-fired oven burning behind him, in his former restaurant.',
  platesTitle: 'Your dishes, photographed on site.',
  platesText: 'One session during or outside service, editing included.',
  plates: [
    'Mussel risotto, seen from above.',
    'Braised beef cheek, crisp polenta and cherry tomatoes.',
    'White pizza with mussels and purple potatoes, seen from above.',
  ],
}

/**
 * The code window the title crumbles into: the example site's home page, written as HTML.
 * Its lines are made from work.demo.page (scene/code.ts), so they always say what the page says.
 */
export const code = {
  file: 'index.html',
  lang: 'HTML',
}

/**
 * The work, in two tabs of cards: my own free apps (the code writes Kadolu's card), then
 * example sites for businesses.
 */
export const work = {
  heading: '01 — Work and examples',
  /** The picker under the window, for screen readers */
  tabsLabel: 'Projects',
  folio: {
    tab: 'Folio',
    kind: 'PDF tool',
    url: 'folio.alessiomura.fr',
    href: 'https://folio.alessiomura.fr',
    tags: ['Free', 'No ads', 'Private'],
    lines: ['Merge, split, compress and sign', 'your PDFs, right in your browser.'],
    cta: 'Open Folio',
    /** Folio's own home page, in English like the app */
    page: {
      badge: 'Your files never leave your device',
      title: ['Everything your', 'PDFs need.'],
      lead: ['Merge, split,', 'compress and sign.'],
      drop: 'Drop your PDFs here',
      alt: 'Folio’s bookshelf of PDF tools, with the Split tool pulled out and open.',
    },
  },
  /** The two tabs: my own projects, then sites for businesses */
  groups: { clients: 'For businesses', own: 'My own projects' },
  /** The projects tab: a line over the cards, the tag on each, the arrows (once there are more than three) */
  projects: { intro: 'My own web apps: free, no sign-up, ready to use.', free: 'Free', prev: 'Previous project', next: 'Next project' },
  examples: { intro: 'Example sites for shops and craftspeople: the spot is open for yours.', prev: 'Previous example', next: 'Next example' },
  kadolu: {
    tab: 'Kadolu',
    kind: 'Wish list app',
    url: 'kadolu.app',
    href: 'https://kadolu.app',
    /** Two short lines on its card: the code writes them at the start (scene/code.ts) */
    lines: ['A wish list you share with a link:', 'no gift is ever bought twice.'],
    cta: 'Open Kadolu',
    /** Kadolu's own home page, the card's preview, in French: the app speaks French and Italian */
    page: {
      title: ["La liste d'envies à", 'partager avec un lien'],
      lead: ['Pour une naissance,', 'un anniversaire, Noël.'],
      more: "Ceux qui t'aiment choisissent quoi t'offrir, et la surprise reste une surprise.",
      cta: 'Crée ta liste',
      free: 'Gratuit, même sans inscription.',
      steps: [
        { emoji: '✍️', title: 'Ajoute tes envies', text: 'Un lien vers une boutique, ou juste une idée.' },
        { emoji: '💌', title: 'Partage le lien', text: 'Sur WhatsApp, par e-mail, où tu veux.' },
        { emoji: '🎁', title: 'Pas de doublons', text: 'Qui offre réserve, et les autres le voient déjà réservé.' },
      ],
    },
  },
  demo: {
    tab: 'Bistro',
    kind: 'Example',
    url: 'your-bistro.fr',
    status: 'Open slot',
    description: 'An example site for a restaurant: menu, opening hours, bookings. The next one could be yours.',
    cta: { label: 'Book the slot', href: '#contact' },
    /** An example page for a local business, made up to show the idea: not a real client.
     *  The code window writes brand, title, lead, book and photoFile: keep each title and lead
     *  line short (about 22 characters), phones shrink the code to fit the longest */
    page: {
      label: 'Example',
      brand: 'Your bistro',
      links: ['Menu', 'Hours', 'Contact'],
      kicker: 'Seasonal cooking · Lyon',
      title: ['Home cooking,', 'around the corner.'],
      lead: ['Market produce and', 'a weekly menu.'],
      book: 'Book a table',
      menu: 'See the menu',
      alt: 'A seasonal lunch plate on a wooden table (example photo).',
      photoFile: 'your-photo.jpg',
      info: [
        { label: 'Open', value: 'Tue–Sat · 12–2 pm · 7–10 pm' },
        { label: 'Where', value: 'Your street, Lyon' },
        { label: 'Call', value: '04 00 00 00 00' },
      ],
    },
  },
  carpenter: {
    tab: 'Carpenter',
    kind: 'Example',
    url: 'your-workshop.fr',
    status: 'Open slot',
    description: 'An example site for a craftsman: the work up front, and an easy way to ask for a quote.',
    /** A second example, for a craftsman: the work in photos up front */
    page: {
      label: 'Example',
      brand: 'Your workshop',
      links: ['Work', 'Workshop', 'Contact'],
      kicker: 'Made-to-measure furniture · Lyon',
      title: ['Made by hand,', 'made for your home.'],
      lead: 'Tables, kitchens and bookcases in solid wood, drawn and built for the room they live in.',
      quote: 'Ask for a quote',
      works: 'See the work',
      photos: [
        { src: '/examples/workshop.jpg', alt: 'A carpenter hand-planing an oak board on the workbench (example photo).', caption: 'In the workshop' },
        { src: '/examples/bookcase.jpg', alt: 'A made-to-measure oak bookcase in a living room (example photo).', caption: 'Oak bookcase' },
        { src: '/examples/joint.jpg', alt: 'Hands fitting a dovetail joint in walnut (example photo).', caption: 'Dovetail, by hand' },
      ],
    },
  },
}

export const about = {
  label: '02 — About',
  heading: 'I ran a restaurant for 6 years. I know what your days are like.',
  /** The ride in numbers: each value decodes out of binary when the strip comes into view */
  stats: [
    { value: '12', label: 'years at the oven' },
    { value: '6', label: 'years running my own restaurant' },
    { value: '15,000', label: 'km by bike to Japan' },
  ],
  /**
   * The bio as three stops on a route that draws itself on scroll.
   * Words between **double asterisks** are highlighted: the phrases a skimming reader should catch.
   */
  chapters: [
    {
      label: 'Before',
      place: 'Italy → France',
      title: 'Behind the counter',
      text: 'I’m Italian, and Italy is where I learned the trade: **at the oven, then as a pizzaiolo**. At twenty-three I came to France for three months in a pizzeria. I stayed, and ended up **owning** my own restaurant for six years.',
    },
    {
      label: 'The road',
      place: 'France → Japan',
      title: 'A break on two wheels',
      text: 'I sold the restaurant and spent **fifteen months cycling to Japan**. I wanted time to work out what came next, away from the kitchen. Somewhere on the road, I decided to turn what I love into my work.',
    },
    {
      label: 'Today',
      place: 'Lyon – Roanne',
      title: 'Web, photos and pizza',
      text: 'I build **websites**, **photograph your dishes** and **teach the wood-fired oven**, with the patience of someone who’s stood on your side of the counter.',
    },
  ],
  /** The film photo beside the bio: opens larger on click */
  photo: {
    src: '/photos/fuji.webp',
    /** A 1040px copy for the page itself (520px wide at most, on 2x screens); the lightbox keeps the original */
    small: '/photos/fuji-1040.webp',
    width: 2000,
    height: 1360,
    alt: 'Alessio standing with his loaded touring bike by a lake, Mount Fuji rising above the clouds behind him.',
    caption: 'Mount Fuji, a stop on our ride.',
    film: 'Pentax MX (1976) · Fujifilm 35 mm',
    open: 'Open the photo',
    close: 'Close',
    story: 'I still shoot film: every frame counts, so you take your time with it. I try to build websites the same way.',
  },
}

export type Service = {
  name: string
  text: string
  /** The fixed price, on the front of the card: "€990" */
  price: string
  /** What that price buys, in a few short lines under it: no "from", no surprises */
  scope: string[]
  /** A smaller line under the text */
  note?: string
  /** The one to pick when unsure: a tag on the card, and its border lit */
  recommended?: boolean
  /** Where the offer is available, for search engines (src/lib/structuredData.ts):
   *  the whole country when it is done remotely, the region when it means being there */
  area: 'country' | 'region'
  /** The back of the card: who it is for, and what it includes */
  ideal: string
  includes: string[]
}

/**
 * The packages for restaurants (site, photos, video and Google listing in one price), then a
 * short word for the pizza training, which has its own page (training, below).
 */
export const services = {
  label: '03 — Services',
  /** The words between **double asterisks** are the big part; the rest follows, finer */
  heading: '**Website, photos and video,** in one package.',
  /** The words on the card's buttons and back, shared by every offer */
  card: {
    open: 'What’s included',
    close: 'Flip back',
    ideal: 'Ideal for',
    includes: 'Included',
    recommended: 'Recommended',
    cta: { label: 'Let’s talk', href: '#contact' },
  },
  /** The packages for restaurants: the hero's "See the packages" lands here */
  items: [
    {
      name: 'Essential',
      text: 'The basics to be found and make people hungry: one clear page, and your dishes in photos.',
      price: '€990',
      scope: ['A one-page site: menu, hours, map', '2-hour photo shoot, 10 edited photos', 'Optimised Google listing'],
      area: 'region',
      ideal: 'A small restaurant with no website yet, or photos that don’t do it justice.',
      includes: ['A one-page site: menu, opening hours, map, call or booking button', 'A 2-hour photo shoot at your place, 10 edited photos', 'Your Google listing optimised: photos, hours, description', 'Legal notice included', 'Online in 2 weeks', 'Hosting and domain paid by you'],
    },
    {
      name: 'Complete',
      text: 'Everything it takes to fill the room: a real website, half a day of photos and your complete Google listing.',
      price: '€1,490',
      scope: ['A full site: home, menu, gallery, booking', 'Half-day shoot, 25 edited photos', 'Your Google listing, complete'],
      recommended: true,
      area: 'region',
      ideal: 'A restaurant that wants to show itself properly, online and on social media.',
      includes: ['A full site: home, menu, gallery, contact, booking', 'A half-day photo shoot, 25 edited photos', 'Your Google listing, complete', 'A QR code menu for the tables', 'Hosting and domain paid by you'],
    },
    {
      name: 'Premium',
      text: 'The Complete package, all year round: videos for social media, a second seasonal shoot, and nothing to manage.',
      price: '€1,990',
      scope: ['Everything in Complete', '3 short vertical videos', 'A 2nd seasonal shoot in the year'],
      area: 'region',
      ideal: 'A restaurant whose menu changes with the seasons, and that posts often.',
      includes: ['Everything in the Complete package', '3 short vertical videos (30–60 s) for Instagram and Facebook', 'A 2nd photo shoot in the year, for the new season', 'Hosting and domain included the first year', '5 changes included'],
    },
  ] satisfies Service[],
  /** Under the packages: the first clients' discount, while it lasts */
  launch: {
    title: 'Launch offer',
    text: '**−30% for the first 3 clients**, until 31 March 2027. In return: a Google review, and permission to show your site as an example.',
  },
  /** Under the packages too: the other trades are welcome */
  others: {
    text: 'A craftsman, a shop or a freelancer in another trade? I build your website too, with photos on site if you need them.',
    cta: { label: 'Let’s talk about your project', href: '#contact' },
  },
  /** Under the packages: a short word for the training, which has its own page */
  training: {
    label: 'Also',
    heading: 'Pizza & wood-fired oven training',
    text: 'Twelve years at the oven, six of them running my own restaurant. I come to your kitchen and teach you the trade, on your own oven.',
    cta: { label: 'See the training', href: '/en/pizza-training/' },
    photoAlt: 'Alessio at his wood-fired oven in a leather cap, the peel in his hands and the fire burning.',
  },
}

/**
 * The pizza training page (en/pizza-training/, src/training.tsx): the oven and the approach,
 * who it is for, the three formulas and their full programmes, the photos, how it goes,
 * the questions, and the way back to the websites.
 */
export const training = {
  nav: {
    label: 'Training',
    links: [
      { label: 'Formulas', href: '#formulas' },
      { label: 'Programme', href: '#programme' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  hero: {
    label: 'Professional training · Lyon – Roanne',
    title: 'Pizza training',
    sub: 'in your kitchen, on your oven.',
    text: 'Twelve years at the oven, learned in Italy, then six years running my own restaurant. I come to your kitchen and pass on the trade: the dough, the fire, the moves, the service.',
    formulas: 'See the formulas',
    whatsapp: 'WhatsApp',
    discAlt: 'A pizza seen from above: mussels, purple potato and parsley on a puffed, golden crust.',
    facts: [
      { value: '12', label: 'years at the oven' },
      { value: '6', label: 'years running my restaurant' },
      { value: '70 %', label: 'of the time with your hands in the dough' },
    ],
  },
  marquee: ['The dough', 'The fire', 'The moves', 'The service', 'The menu', 'The costs'],
  approach: {
    label: 'My approach',
    /** Lit word by word as it scrolls past */
    statement: 'The training is hands-on above all: your hands are in the dough most of the time. The theory is short and essential: just what you need to avoid mistakes, adjust rising times to the season, and understand your dough and your bake in every situation.',
    detail: '**Everything is adapted to your place.** Together we look for the best possible result with your own equipment.',
    adapted: ['Flour', 'Hydration', 'Rising times', 'Mozzarella for your oven', 'By hand or rolling pin', 'With or without a crust rim'],
    photo: { src: '/formation/garnish', alt: 'Alessio topping a pizza with ham, the wood-fired oven alight behind him.' },
    /** Beside the text: Alessio at the counter, cropped below the beam */
    station: { src: '/formation/station', alt: 'At the station before service: pizzas lined up on the counter, the peel on the wall.' },
  },
  who: {
    label: 'Who it’s for',
    heading: 'For the people who make the pizzas.',
    items: [
      'You’re opening a pizzeria or a pizza food truck.',
      'You run a restaurant and want to add pizza to your menu.',
      'You already make pizza, and the dough, the bake or the pace aren’t there yet.',
      'You’re taking over a place and need to train your team.',
    ],
    photoAlt: 'Alessio at a wood-fired oven, a long peel in his hands, the fire burning inside.',
  },
  formulas: {
    label: 'The formulas',
    heading: 'Three formulas, on your oven.',
    recommended: 'Recommended',
    programme: 'See the programme',
    note: 'Wood, gas or electric oven. Prices for the whole training, not per person.',
    items: [
      {
        id: 'diagnostic',
        duration: '1 day',
        name: 'Diagnosis & fine-tuning',
        text: 'For those who already make pizza but struggle with the dough, the bake or the pace.',
        price: '€490',
        highlights: ['1 to 3 people', 'Your dough, oven and station reviewed', 'A dough sheet made for your oven'],
        area: 'region' as const,
      },
      {
        id: 'lancement',
        duration: '3 days',
        name: 'Pizza launch',
        text: 'For those adding pizza to the menu, taking over a place, or starting a food truck.',
        price: '€1,290',
        highlights: ['1 to 4 people', '6 to 8 recipes created for you', 'A full service side by side'],
        recommended: true,
        area: 'region' as const,
      },
      {
        id: 'ouverture',
        duration: '5 days + 2 weeks',
        name: 'Opening, side by side',
        text: 'For those opening a pizzeria from scratch, with a team to train.',
        price: '€2,190',
        highlights: ['Up to 5 people', 'With you on opening day', '2 weeks of remote follow-up'],
        area: 'region' as const,
      },
    ],
  },
  programme: {
    label: 'The programme',
    heading: 'In detail, day by day.',
    terms: {
      duration: 'Duration',
      people: 'Participants',
      price: 'Price',
      prereq: 'Prerequisite',
      goal: 'Goal',
      before: 'Before the training',
      delivered: 'You leave with',
    },
    items: [
      {
        id: 'diagnostic',
        tab: '1 day',
        name: 'Diagnosis & fine-tuning',
        duration: '1 day on site',
        people: '1 to 3 people',
        price: '€490',
        prereq: 'Already making pizzas',
        goal: 'Find what holds back the quality or consistency of your pizzas, and leave with concrete fixes applied on your own oven.',
        before: '',
        blocks: [
          { title: 'Observation', items: ['You make and bake your pizzas as usual. I look at the dough, the oven and the station.'] },
          { title: 'The dough', items: ['Flour, hydration and rising times suited to your needs. Your recipe, corrected.'] },
          { title: 'The oven', items: ['Managing the fire or the settings (wood, gas, electric), reading the bake.'] },
          { title: 'Practice', items: ['Balling, stretching by hand or rolling pin, with or without a rim, topping, loading, baking.'] },
          { title: 'Service run', items: ['Pizza after pizza, steady and fast.'] },
          { title: 'Review', items: ['What to work on, your adapted dough sheet, your questions.'] },
        ],
        delivered: ['Dough sheet for your flour and oven', 'List of priority fixes', 'Training certificate'],
      },
      {
        id: 'lancement',
        tab: '3 days',
        name: 'Pizza launch',
        duration: '3 days on site, ideally in a row',
        people: '1 to 4 people',
        price: '€1,290',
        prereq: 'None',
        goal: 'Be able to produce quality pizza on your own, consistently, in a full service, with a menu and costs under control.',
        before: 'A questionnaire, the recipes chosen together, and a dough made the day before from my sheet (or made with me the evening before).',
        blocks: [
          {
            title: 'Day 1 · The dough and the oven',
            items: [
              'Flours (W, protein, types 0 and 00), water, salt, yeast: what each one does',
              'Methods: direct dough, biga, poolish; short and long cold maturation',
              'Kneading by hand and by machine, dough temperature, bulk rise, balling',
              'The oven: lighting and managing the fire (wood), settings (gas, electric), floor and dome temperatures',
              'First bake with yesterday’s dough; doughs started for days 2 and 3',
            ],
          },
          {
            title: 'Day 2 · The moves',
            items: [
              'Stretching by hand or rolling pin, with or without a rim, for the style you chose',
              'Topping: quantities, order, balance; mozzarella chosen for your oven (fiordilatte, bufala, for electric or gas)',
              'Loading, turning, unloading with the peel; reading the bake',
              'Repetition: each participant makes 20 to 30 pizzas in the day',
              'Building the menu: 6 to 8 recipes for your customers and your oven',
            ],
          },
          {
            title: 'Day 3 · The service',
            items: [
              'Setting up the station: mise en place, fridge, worktop, flow',
              'Dough planning: how much, when, how to keep it',
              'Recipe sheets and the cost of each pizza; working out the selling price',
              'Hygiene and safety at the pizza station (temperatures, allergens)',
              'A lunch or dinner service side by side: you cook, I correct live',
              'Individual review and a practice plan for the next 4 weeks',
            ],
          },
        ],
        delivered: ['PDF manual: doughs, recipe sheets, costs, dough planning, oven guide', 'Training certificate', '2 weeks of questions on WhatsApp'],
      },
      {
        id: 'ouverture',
        tab: '5 days + 2 weeks',
        name: 'Opening, side by side',
        duration: '3 days before opening + 2 days at the first services + 2 weeks of follow-up',
        people: 'Up to 5 people (owner and team)',
        price: '€2,190',
        prereq: 'None',
        goal: 'Open with a trained team, a tested menu and routines that hold up in the middle of the rush.',
        before: '',
        blocks: [
          { title: 'Days 1 to 3 · Before opening', items: ['The whole Pizza launch programme, adapted to the team: who makes the dough, who shapes, who runs the oven.'] },
          { title: 'Set-up advice', items: ['Choosing and setting the oven, mixer and fridges, organising the line, flour and produce suppliers.'] },
          { title: 'Days 4 and 5 · First services', items: ['I’m in the kitchen with you on opening day (or in the first week) to handle the rush, correct and reassure the team.'] },
          { title: '2 weeks of follow-up', items: ['Questions on WhatsApp, photos of your pizzas for correction, 2 video calls of 45 min to take stock.'] },
        ],
        delivered: ['Complete manual for your place: doughs, recipe sheets, costs, planning, opening and closing routines', 'A training certificate for each participant'],
      },
    ],
    options: {
      heading: 'Options, for every formula',
      items: [
        { name: 'Refresher day, 1 to 3 months later', price: '€390' },
        { name: 'Remote follow-up, 3 video calls of 45 min', price: '€150' },
        { name: 'Travel beyond 50 km from Lyon or Roanne', price: '€0.40/km' },
        { name: 'Accommodation beyond 100 km', price: 'paid by you' },
      ],
    },
  },
  gallery: {
    label: 'From the oven',
    heading: 'Pizzas you’ll know how to make.',
    /** The arrows once the row has played through and is moved by hand */
    prev: 'Previous photos',
    next: 'Next photos',
    items: [
      { src: '/formation/mortadella', caption: 'Mortadella, burrata, pistachio', alt: 'A pizza with mortadella, burrata and crushed pistachio, seen from above.' },
      { src: '/formation/polpo', caption: 'Octopus and parsley', alt: 'A white pizza with octopus and parsley, seen from above, the rim well risen.' },
      { src: '/formation/peel', caption: 'At the peel', alt: 'At the oven during a service, the pizza on the peel.' },
      { src: '/formation/funghi', caption: 'Oyster mushrooms, sausage, rocket', alt: 'A pizza with oyster mushrooms, crumbled sausage and rocket on a wooden table.' },
      { src: '/formation/fuoco', caption: 'Fire, first of all', alt: 'Wood burning at the back of the oven, the flames close up.' },
      { src: '/formation/cornicione', caption: 'The rim', alt: 'Close-up of a puffed, blistered pizza rim, with mortadella and pistachio.' },
      { src: '/formation/topping', caption: 'Mid-service', alt: 'Hands laying cured ham on a pizza with rocket, the oven glowing behind.' },
      { src: '/formation/polpo-close', caption: 'Straight from the oven', alt: 'Close-up of an octopus pizza just out of the oven, the mozzarella still melting.' },
      { src: '/formation/zucca', caption: 'Roast squash', alt: 'A pizza with roast squash, its crust close up.' },
      { src: '/formation/pomodorini', caption: 'Cherry tomatoes', alt: 'A pizza with cherry tomatoes served on a wooden table.' },
    ],
  },
  steps: {
    label: 'How it goes',
    heading: 'From the first call to the follow-up.',
    items: [
      { name: 'First chat', text: '20 minutes on the phone or over a coffee: your oven, your place, your goal. I suggest the right formula.' },
      { name: 'Questionnaire', text: 'Your oven, mixer, flours, pizzas per service, and three photos. I adapt the programme and recipes to your oven.' },
      { name: 'Quote', text: 'Dates, price, programme and the list of ingredients to plan. A 30 % deposit holds the dates.' },
      { name: 'Training', text: 'At your place, on your oven, with your ingredients. You do, I explain.' },
      { name: 'Afterwards', text: 'The manual in PDF, the signed certificate, and a call two weeks later to see where you are.' },
    ],
  },
  faq: {
    label: 'Questions',
    heading: 'Good to know',
    items: [
      { q: 'What do I need to provide?', a: 'The ingredients (flour, tomato, dairy, toppings) from a list I send you, wood or gas, and access to the kitchen. It’s all written in the quote.' },
      { q: 'Does it work with my oven?', a: 'Wood, gas or electric: the training is built on your oven. The dough, the bake and even the mozzarella are chosen for it.' },
      { q: 'I’ve never made pizza. Can I start?', a: 'Yes, with Pizza launch or Opening, side by side: no prerequisite. The one-day Diagnosis is for those who already make pizza.' },
      { q: 'And if I need to postpone?', a: 'Cancellation is free up to 7 days before the training. After that, the deposit is kept.' },
      { q: 'Do I get a certificate?', a: 'Yes, a signed training certificate for each participant, with the dates, the length and the content.' },
      { q: 'Where do you travel?', a: 'Around Lyon and Roanne, and further on request: €0.40/km beyond 50 km, accommodation at your expense beyond 100 km.' },
    ],
  },
  /** Below the questions: the way back to the other half of the work */
  web: {
    label: 'Also',
    heading: 'A website and photos for your restaurant?',
    text: 'The same person, for the rest: a website, photos of your dishes and your Google listing, in one package.',
    cta: { label: 'See the website packages', href: '/en/#services' },
  },
  /** The contact at the foot of the page, about the training: the email carries the questionnaire */
  contact: {
    label: 'Contact',
    heading: 'Let’s talk about your oven.',
    subject: 'Pizza training',
    body: [
      'Hi Alessio,',
      '',
      'my name is … and I run … in … .',
      '',
      'My oven (wood / gas / electric, brand, size): …',
      'My mixer: …',
      'Flours and dough recipe today: …',
      'Pizzas per service (average / maximum): …',
      'People to train, and their level: …',
      'My goal (opening, consistency, speed, new menu, Neapolitan or Roman style): …',
      '',
      'I’m interested in: Diagnosis / Pizza launch / Opening, side by side.',
      '(If you can, attach 3 photos: your oven, your station, one of your pizzas.)',
      '',
      'Thanks!',
    ].join('\n'),
    message: 'Hi Alessio, I’d like to talk about pizza training.',
  },
}

export type Step = {
  name: string
  note?: string
  /** One line shown when the layer is lit in the exploded view */
  detail: string
}

/**
 * The scroll sequence between "Services" and "Contact": the way of working,
 * as four stacked layers, from the first call down to launch day.
 */
export const stack = {
  label: '04 — How I work',
  /** Bottom right while the stack plays: straight down to the contact section */
  skip: 'Skip the animation',
  intro: {
    heading: 'Four steps, no surprises.',
    text: 'From our first call to launch day, you always know where we are and what comes next.',
  },
  skills: [
    {
      name: 'Listen',
      note: 'Call, needs, goals',
      detail: 'We talk about your business, your customers and what your site needs to do. No jargon, no commitment.',
    },
    {
      name: 'Plan',
      note: 'Options, structure, concept',
      detail: 'We weigh the options together and agree on the structure and the key ideas before a single pixel is drawn.',
    },
    {
      name: 'Design',
      note: 'Mockups, revisions included',
      detail: 'You see your site before it’s built, and we refine it until it feels like yours.',
    },
    {
      name: 'Build & launch',
      note: 'Development, launch, care',
      detail: 'I build it fast, accessible and easy to find on Google, put it online, and can keep it up to date afterwards.',
    },
  ] satisfies Step[],
  outro: {
    heading: 'From first call to launch day.',
    text: 'One person you can talk to, all the way through.',
  },
  /** The four steps of the stack sequence, shown bottom left while it plays */
  phases: ['1/4 · The steps', '2/4 · One by one', '3/4 · All together', '4/4 · The method'],
  /** Words drawn inside the layer illustrations (LayerArt) */
  art: {
    /** The notes taken during the first call */
    brief: {
      title: 'First call',
      questions: ['Who are your customers?', 'What should the site do?', 'What do you love, what not?'],
      answer: 'More bookings, less phone',
    },
    /** The site map drawn while planning */
    flow: ['Home', 'Services', 'Contact'],
    /** Sample switch label and input value in the design plate */
    toggle: 'on',
    email: 'name@studio.com',
    /** The launch badge on the last plate */
    live: 'Live',
  },
}

export const contact = {
  label: '05 — Contact',
  heading: 'Let’s talk about your website.',
  cta: 'Write to me',
  reply: 'I’ll get back to you quickly.',
  // TODO: switch to an address on your own domain when you have one
  email: 'contact@alessiomura.fr',
  /** Fill in the email that opens from the button: a subject and a short form to complete */
  subject: 'A website for my business',
  body: [
    'Hi Alessio,',
    '',
    'my name is … and I run a … business in … .',
    '',
    'I’m interested in: a new website / redoing my current site / photos and video.',
    '',
    'The project in short:',
    '',
    '',
    'My current website (if any):',
    '',
    'Thanks!',
  ].join('\n'),
  /** The WhatsApp button beside the email one: the chat opens with this message already typed
   *  (the number itself is in Contact.tsx, the same for every language) */
  whatsapp: {
    label: 'WhatsApp',
    message: 'Hi Alessio, I’d like to talk about a project for my business.',
  },
  /** Profiles next to the buttons: a link with an empty href stays hidden */
  links: [
    // TODO: add your Instagram profile when it is ready
    { label: 'Instagram', href: '' },
  ],
  /** Smaller links in the footer, for the curious */
  footerLinks: [{ label: 'GitHub', href: 'https://github.com/ale-lded' }],
  backToTop: 'Back to top',
  /** The legal notice is in French only: it is the version French law asks for */
  legal: 'Legal notice (FR)',
}

export const backstage = {
  /** Accessible name of the bug hidden in the hero */
  bug: 'A pixel out of place',
  label: 'Backstage',
  back: 'Back to the stage',
}

/** The minigame behind the stage: a 3-lap time trial. */
export const race = {
  title: 'Backstage GP',
  subtitle: '// 1 lap · time trial',
  tyresLabel: 'Tyres',
  setupLabel: 'Setup',
  tyres: {
    soft: { name: 'Soft', text: 'Most grip. Fades before the line.' },
    medium: { name: 'Medium', text: 'A bit of everything.' },
    hard: { name: 'Hard', text: 'Less grip, lasts the race.' },
  },
  setups: {
    speed: { name: 'Top speed', text: 'Flies on the straights, lazy in the turns.' },
    balanced: { name: 'Balanced', text: 'No surprises.' },
    corner: { name: 'Cornering', text: 'Sharp in the turns, short on top speed.' },
  },
  stats: { grip: 'Grip', life: 'Life', speed: 'Speed', handling: 'Handling' },
  start: 'Start race',
  controls: [
    ['W A S D · ↑ ← ↓ →', 'drive'],
    ['Space', 'handbrake'],
    ['Esc', 'pause'],
    ['R', 'restart'],
  ],
  board: 'Top 3',
  local: 'Saved in this browser',
  lap: 'Lap',
  time: 'Time',
  best: 'Best',
  record: 'Record',
  yourBest: 'Your best',
  beaten: 'New record',
  toRecord: 'to the record',
  savedAs: 'Saved as',
  wear: 'Tyres',
  speedUnit: 'km/h',
  go: 'Go',
  paused: 'Paused',
  resume: 'Resume',
  restart: 'Restart',
  change: 'Change car',
  quit: 'Back to the stage',
  finish: 'Finish',
  podium: 'You made the podium',
  initials: 'Your initials',
  save: 'Save',
  again: 'Race again',
}

/** The cipher terminal, opened by a dead pixel: top right in the hero, and after the copyright in the footer. */
export const terminal = {
  /** Accessible name of the hidden trigger */
  trigger: 'A dead pixel',
  title: 'cipher.sys',
  label: 'Cipher terminal',
  intro: 'Write a secret message, send the code to a friend, they open it here.',
  modeLabel: 'Mode',
  modes: { encrypt: 'Encrypt', decrypt: 'Decrypt' },
  keyLabel: 'Key (optional)',
  keyPlaceholder: 'a word you both know',
  keyHint: 'Leave it empty and anyone with this site can open the message.',
  inputLabel: { encrypt: 'Your message', decrypt: 'Code to decrypt' },
  inputPlaceholder: {
    encrypt: 'Type a secret message…',
    decrypt: 'Paste a code that starts with AM:',
  },
  run: { encrypt: 'Encrypt message', decrypt: 'Decrypt code' },
  runHint: '⌘ ↵',
  clear: 'Clear',
  output: 'Result',
  idle: 'The result will appear here.',
  copy: 'Copy',
  copied: 'Copied ✓',
  copyFailed: 'Selected: press ⌘C',
  /** Encrypt mode only: puts the code back in, in decrypt mode, to check it opens */
  check: 'Test it',
  /** Shown in place of the result when something goes wrong */
  errors: {
    empty: 'Nothing to process yet.',
    format: 'Not a valid code: codes start with AM:',
    key: 'Access denied: wrong key.',
  },
  /** Status line when a pasted code switches the mode by itself */
  detected: 'Code detected: switched to Decrypt.',
  disclaimer: 'A toy cipher for notes between friends. Not for passwords.',
  close: 'Close',
}

/** The language dial in the top bar (LangDial) */
export const dial = {
  label: 'Language',
  switchTo: 'Switch to',
}
