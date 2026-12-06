/**
 * Data for the /journey/<city> travel guides.
 *
 * Each guide is a list of places grouped by what you are in the mood for.
 * `visited` marks the ones I actually went to; the rest are saved
 * recommendations I have not tried yet. Photos live in
 * public/journey/guides/ and are optional — a place without one gets a
 * typographic tile instead.
 */

export type Mood =
  | 'eat'
  | 'cafe'
  | 'coffee'
  | 'drinks'
  | 'views'
  | 'culture'
  | 'temples'
  | 'beach'
  | 'shopping'
  | 'wander'
  | 'history'
  | 'resort';

export const MOODS: Record<Mood, { label: string; emoji: string; local: string }> = {
  eat: { label: 'Cantonese food', emoji: '🥢', local: '粵菜' },
  cafe: { label: 'Local cafés', emoji: '🍳', local: '茶餐廳' },
  coffee: { label: 'Coffee, tea & sweets', emoji: '☕', local: '茶 · 甜品' },
  drinks: { label: 'Cocktail bars', emoji: '🍸', local: '酒吧' },
  views: { label: 'Views & harbour', emoji: '🌃', local: '睇景' },
  culture: { label: 'Museums & culture', emoji: '🎭', local: '文化' },
  temples: { label: 'Temples & gardens', emoji: '⛩️', local: '廟宇 · 園林' },
  beach: { label: 'Beach', emoji: '🏖️', local: '沙灘' },
  shopping: { label: 'Shopping', emoji: '🛍️', local: '買嘢' },
  wander: { label: 'Neighbourhoods', emoji: '🚶', local: '周圍行' },
  history: { label: 'Centro Histórico', emoji: '🏛️', local: '歷史城區' },
  resort: { label: 'Cotai', emoji: '🎰', local: '路氹' },
};

export type Place = {
  name: string;
  /** One line on what it is. */
  what: string;
  area: string;
  mood: Mood;
  visited?: boolean;
  /** File name in public/journey/guides/. */
  photo?: string;
  /** Google Maps place link (from my saved lists). Falls back to a search. */
  maps?: string;
};

export type Photo = {
  /** File name in public/journey/gallery/<slug>/. */
  src: string;
  caption: string;
  /** Pixel size, so the album can lay out before the images load. */
  w: number;
  h: number;
};

export type Guide = {
  slug: string;
  city: string;
  code: string;
  /** City name in Chinese characters. */
  local: string;
  /** Shown under the title. */
  intro: string;
  /** Human date range of the trip the ★ marks refer to. */
  trip: string;
  /** Other guide to cross-link at the bottom. */
  sibling?: string;
  places: Place[];
  /** Trip photos for the album at the bottom of the guide. */
  gallery: Photo[];
};

const cid = (id: string) => `https://maps.google.com/?cid=${id}`;

export const mapsUrl = (place: Place, city: string): string =>
  place.maps ??
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name} ${city}`)}`;

export const GUIDES: Guide[] = [
  {
    slug: 'hong-kong',
    city: 'Hong Kong',
    code: 'HKG',
    local: '香港',
    intro:
      'Places I have saved or been to, sorted by what you are in the mood for. Roast goose, cha chaan tengs, cocktail bars and the harbour at night.',
    trip: 'Aug – Sep 2026',
    sibling: 'macao',
    gallery: [
      { src: '08.jpg', caption: 'The skyline from The Peak', w: 1800, h: 2400 },
      { src: '35.jpg', caption: "Aqualuna's red sail", w: 1800, h: 2400 },
      { src: '29.jpg', caption: 'Lanterns on Lee Tung Avenue, Wan Chai', w: 1800, h: 2400 },
      { src: '03.jpg', caption: 'Victoria Harbour from Tsim Sha Tsui', w: 2400, h: 1800 },
      { src: '20.jpg', caption: 'Nan Lian Garden', w: 1800, h: 2400 },
      { src: '02.jpg', caption: 'Dim sum', w: 1800, h: 2400 },
      { src: '05.jpg', caption: 'The Peak by day', w: 1800, h: 2400 },
      { src: '32.jpg', caption: 'Kwun Yam statue, Repulse Bay', w: 1800, h: 2400 },
      { src: '40.jpg', caption: 'IFC and a junk at night', w: 1800, h: 2400 },
      { src: '11.jpg', caption: 'Glass lanterns at dinner', w: 1800, h: 2400 },
      { src: '13.jpg', caption: 'Wong Tai Sin Temple', w: 1800, h: 2400 },
      { src: '31.jpg', caption: 'Aqualuna on the harbour', w: 1800, h: 2400 },
      { src: '04.jpg', caption: 'Roast meats and greens', w: 1800, h: 2400 },
      { src: '21.jpg', caption: 'Nan Lian Garden pond', w: 1800, h: 2400 },
      { src: '01.jpg', caption: 'Tsim Sha Tsui, looking up', w: 1800, h: 2400 },
      { src: '37.jpg', caption: 'The skyline from the water', w: 1800, h: 2400 },
      { src: '15.jpg', caption: 'Housing estate, looking up', w: 1800, h: 2400 },
      { src: '07.jpg', caption: 'Dusk on The Peak', w: 1800, h: 2400 },
      { src: '36.jpg', caption: 'On board Aqualuna', w: 1800, h: 2400 },
      { src: '24.jpg', caption: 'Blue hour', w: 1800, h: 2400 },
      { src: '39.jpg', caption: 'Under sail', w: 1800, h: 2400 },
      { src: '25.jpg', caption: 'Harbour lights', w: 1800, h: 2400 },
      { src: '38.jpg', caption: 'On deck', w: 1800, h: 2400 },
    ],
    places: [
      // Cantonese food & roast meat
      {
        name: "Ki's Roasted Goose",
        what: 'Roast goose',
        area: 'Tsim Sha Tsui',
        mood: 'eat',
        maps: cid('14556447108682914668'),
      },
      {
        name: 'Chukfo Taipan',
        what: 'Cantonese BBQ (siu mei)',
        area: 'Wan Chai',
        mood: 'eat',
        maps: cid('8517563967692760053'),
      },
      {
        name: 'Log Ye Dim Sum',
        what: 'Dim sum',
        area: 'Tsim Sha Tsui',
        mood: 'eat',
        maps: cid('11079108866297056273'),
      },
      {
        name: "Pang's Kitchen",
        what: 'Cantonese restaurant',
        area: 'Happy Valley',
        mood: 'eat',
        visited: true,
        photo: 'pangs-kitchen.jpg',
        maps: cid('9682722937358005850'),
      },

      // Local cafés
      {
        name: 'Cheung Hing Coffee Shop',
        what: 'Classic cha chaan teng — pineapple bun and a hot drink',
        area: 'Happy Valley',
        mood: 'cafe',
        visited: true,
        photo: 'cheung-hing.jpg',
        maps: cid('360516057498639821'),
      },
      {
        name: 'Luen Wah Cafe',
        what: 'Classic cha chaan teng',
        area: 'Sai Ying Pun',
        mood: 'cafe',
        maps: cid('3606119208931530134'),
      },
      {
        name: 'Lam Yuan Restaurant',
        what: 'Cheap local spot in Fu Shan Estate — pair it with Nan Lian Garden',
        area: 'Hammer Hill',
        mood: 'cafe',
        maps: cid('8965883857358792495'),
      },

      // Coffee, tea & sweets
      {
        name: "Owl's Choux.Gelato.Coffee",
        what: 'Gelato, choux and coffee',
        area: 'Tsim Sha Tsui',
        mood: 'coffee',
        maps: cid('1225301395457782586'),
      },
      {
        name: 'Fukien Tea Co.',
        what: 'Tea shop',
        area: 'Sheung Wan',
        mood: 'coffee',
        visited: true,
        photo: 'fukien-tea.jpg',
        maps: cid('17824886878628684735'),
      },

      // Cocktail bars
      {
        name: 'Quinary',
        what: 'Cocktail bar',
        area: 'Central',
        mood: 'drinks',
        maps: cid('1423845259337857016'),
      },
      {
        name: 'COA',
        what: 'Cocktail bar',
        area: 'Central',
        mood: 'drinks',
        maps: cid('13320915357991974902'),
      },
      {
        name: "Dr. Fern's Gin Parlour",
        what: 'Gin bar',
        area: 'Central',
        mood: 'drinks',
        maps: cid('3764909649642611174'),
      },
      {
        name: 'Dragonfly',
        what: 'Bar inside Tai Kwun',
        area: 'Central',
        mood: 'drinks',
        maps: cid('5470985949073665052'),
      },
      {
        name: 'ARGO',
        what: 'Cocktail bar',
        area: 'Central',
        mood: 'drinks',
        maps: cid('9597339361603587108'),
      },
      {
        name: 'The Upper House',
        what: 'Hotel with a bar',
        area: 'Admiralty',
        mood: 'drinks',
        maps: cid('6647980070732850538'),
      },
      {
        name: 'DarkSide',
        what: 'Cocktail bar',
        area: 'Tsim Sha Tsui',
        mood: 'drinks',
        maps: cid('1714458505491935677'),
      },

      // Views & harbour
      {
        name: 'The Peak',
        what: 'Peak Tower and the walk around the top — go for the night view',
        area: 'The Peak',
        mood: 'views',
        visited: true,
        photo: 'the-peak.jpg',
      },
      {
        name: 'Aqualuna',
        what: 'Junk boat harbour cruise from TST Pier 1',
        area: 'Tsim Sha Tsui',
        mood: 'views',
        visited: true,
        photo: 'aqualuna.jpg',
        maps: cid('4105781637450222050'),
      },
      {
        name: 'Avenue of Stars & West Kowloon Promenade',
        what: 'Harbour-front walk with skyline views',
        area: 'Kowloon',
        mood: 'views',
        visited: true,
        photo: 'avenue-of-stars.jpg',
      },

      // Museums & culture
      {
        name: 'M+',
        what: 'Museum of visual culture',
        area: 'West Kowloon',
        mood: 'culture',
        visited: true,
        photo: 'm-plus.jpg',
      },
      {
        name: 'Xiqu Centre',
        what: 'Cantonese opera venue',
        area: 'West Kowloon',
        mood: 'culture',
        visited: true,
        photo: 'xiqu-centre.jpg',
        maps: cid('9936790713187353922'),
      },
      {
        name: 'Tai Kwun',
        what: 'Former police station turned arts centre — Dragonfly is inside',
        area: 'Central',
        mood: 'culture',
      },

      // Temples & gardens
      {
        name: 'Nan Lian Garden',
        what: 'Classical Chinese garden',
        area: 'Diamond Hill',
        mood: 'temples',
        visited: true,
        photo: 'nan-lian-garden.jpg',
      },
      {
        name: 'Wong Tai Sin Temple',
        what: 'Busy Taoist temple, a short walk from Nan Lian',
        area: 'Wong Tai Sin',
        mood: 'temples',
        visited: true,
        photo: 'wong-tai-sin.jpg',
      },

      // Beach
      {
        name: 'Repulse Bay',
        what: 'Beach, with the Kwun Yam statue at the far end',
        area: 'Southside',
        mood: 'beach',
        visited: true,
        photo: 'repulse-bay.jpg',
        maps: cid('13292409157537355630'),
      },

      // Shopping
      {
        name: 'To Summer',
        what: 'Perfume store',
        area: 'Causeway Bay',
        mood: 'shopping',
        maps: cid('2623882262824136884'),
      },
      {
        name: 'K11 MUSEA & K11 Art Mall',
        what: 'Design-led malls',
        area: 'Tsim Sha Tsui',
        mood: 'shopping',
        visited: true,
      },

      // Neighbourhoods
      {
        name: 'Sheung Wan',
        what: 'Bonham Strand, Mercer St, Jervois St',
        area: 'Hong Kong Island',
        mood: 'wander',
        visited: true,
        photo: 'sheung-wan.jpg',
      },
      {
        name: 'Wan Chai',
        what: "Lee Tung Avenue's lanterns, Tai Yuen St market, Ship St",
        area: 'Hong Kong Island',
        mood: 'wander',
        visited: true,
        photo: 'wan-chai.jpg',
      },
      {
        name: 'Happy Valley',
        what: 'Quiet streets around Yik Yam St',
        area: 'Hong Kong Island',
        mood: 'wander',
        visited: true,
      },
    ],
  },
  {
    slug: 'macao',
    city: 'Macao',
    code: 'MFM',
    local: '澳門',
    intro:
      'A day and a half between the old Portuguese centre and the casino strip. Nothing saved here yet, so these are all places I went.',
    trip: 'Aug 2026',
    sibling: 'hong-kong',
    gallery: [
      { src: '04.jpg', caption: "Ruins of St. Paul's", w: 1800, h: 2400 },
      { src: '08.jpg', caption: 'An old house in Santo António', w: 2400, h: 1800 },
      { src: '15.jpg', caption: 'Jardim de S. Francisco', w: 1800, h: 2400 },
      { src: '01.jpg', caption: 'Grand Lisboa', w: 1800, h: 2400 },
      { src: '03.jpg', caption: 'A lantern in the old town', w: 1800, h: 2400 },
      { src: '11.jpg', caption: 'Cannon at Mount Fortress', w: 1800, h: 2400 },
      { src: '19.jpg', caption: 'The Venetian, Cotai', w: 1800, h: 2400 },
      { src: '16.jpg', caption: 'São Francisco Garden', w: 1800, h: 2400 },
      { src: '12.jpg', caption: 'The view from Mount Fortress', w: 1800, h: 2400 },
      { src: '07.jpg', caption: 'Grand Lisboa from the old town', w: 1800, h: 2400 },
      { src: '17.jpg', caption: 'The Londoner, Cotai', w: 1800, h: 2400 },
      { src: '21.jpg', caption: 'The Parisian dome', w: 1800, h: 2400 },
    ],
    places: [
      {
        name: "Ruins of St. Paul's",
        what: 'Facade of the old Jesuit church, at the top of the steps',
        area: 'Santo António',
        mood: 'history',
        visited: true,
        photo: 'ruins-of-st-pauls.jpg',
      },
      {
        name: 'Mount Fortress',
        what: 'Old fort and gardens just above the ruins',
        area: 'Santo António',
        mood: 'history',
        visited: true,
        photo: 'mount-fortress.jpg',
      },
      {
        name: 'São Francisco Garden',
        what: 'Small garden near the old centre',
        area: 'Sé',
        mood: 'history',
        visited: true,
        photo: 'sao-francisco-garden.jpg',
      },
      {
        name: 'The Parisian Macao',
        what: 'Resort with the Eiffel Tower replica',
        area: 'Cotai',
        mood: 'resort',
        visited: true,
        photo: 'the-parisian.jpg',
      },
      {
        name: 'The Venetian Macao',
        what: 'Indoor canals, gondolas and a painted sky',
        area: 'Cotai',
        mood: 'resort',
        visited: true,
        photo: 'the-venetian.jpg',
      },
      {
        name: 'The Londoner Macao',
        what: 'Big Ben, lit up at night',
        area: 'Cotai',
        mood: 'resort',
        visited: true,
        photo: 'the-londoner.jpg',
      },
    ],
  },
];

export const guideBySlug = (slug: string): Guide | undefined =>
  GUIDES.find((guide) => guide.slug === slug);
