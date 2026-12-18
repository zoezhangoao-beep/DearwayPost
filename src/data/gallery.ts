export type PostcardStyle =
  | 'Vintage'
  | 'Romantic'
  | 'Minimal'
  | 'Travel Journal'
  | 'Botanical'
  | 'Elegant';

export const GALLERY_FILTERS: readonly ('All' | PostcardStyle)[] = [
  'All',
  'Vintage',
  'Romantic',
  'Minimal',
  'Travel Journal',
  'Botanical',
  'Elegant',
] as const;

export type SceneId =
  | 'sunset-beach'
  | 'paris-street'
  | 'santorini'
  | 'mountain-lake'
  | 'cozy-cafe'
  | 'italian-countryside'
  | 'tropical-island'
  | 'swiss-alps';

export interface GalleryPostcard {
  id: string;
  sceneId: SceneId;
  title: string;
  location: string;
  dateLabel: string;
  style: PostcardStyle;
  orientation: 'landscape' | 'portrait';
  salutation: string;
  message: string;
  closing: string;
  signature: string;
  postmarkColor: string;
  postmarkCode: string;
  stampFaceValue: string;
  stampSubtext: string;
  /** Fixed desktop tabletop layout coordinates (percentages & tilt) */
  desktopPos: {
    left: number;
    top: number;
    width: number;
    rotate: number;
    zIndex: number;
  };
  /** Fixed mobile subtle offset/tilt for scattered collection feel */
  mobileTilt: number;
}

export const GALLERY_POSTCARDS: GalleryPostcard[] = [
  {
    id: 'seaside-sunset',
    sceneId: 'sunset-beach',
    title: 'Seaside Sunset',
    location: 'Amalfi Coast, Italy',
    dateLabel: 'DEC 15, 2026',
    style: 'Romantic',
    orientation: 'landscape',
    salutation: 'Dear Maya,',
    message:
      'I watched the sun melt into the sea, and somehow, the world felt a little softer.',
    closing: 'Thinking of you,',
    signature: 'Claire',
    postmarkColor: '#A85D3B',
    postmarkCode: 'COASTAL POST',
    stampFaceValue: '04',
    stampSubtext: 'SUNSET MAIL',
    desktopPos: { left: 1, top: 4, width: 24, rotate: -3.2, zIndex: 2 },
    mobileTilt: -1.4,
  },
  {
    id: 'paris-streets',
    sceneId: 'paris-street',
    title: 'Parisian Street',
    location: 'Paris, France',
    dateLabel: 'OCT 08, 2026',
    style: 'Vintage',
    orientation: 'portrait',
    salutation: 'Dearest Leo,',
    message:
      'A little café, a quiet afternoon, and a city that makes you fall in love with every corner.',
    closing: 'Warmly,',
    signature: 'Hannah',
    postmarkColor: '#9E473B',
    postmarkCode: 'RUE DU MATIN',
    stampFaceValue: '07',
    stampSubtext: 'CITY AIRMAIL',
    desktopPos: { left: 26.8, top: 1, width: 19, rotate: 2.6, zIndex: 3 },
    mobileTilt: 1.3,
  },
  {
    id: 'santorini-greece',
    sceneId: 'santorini',
    title: 'Santorini, Greece',
    location: 'Oia, Greece',
    dateLabel: 'SEP 21, 2026',
    style: 'Romantic',
    orientation: 'landscape',
    salutation: 'Dear Sophie,',
    message:
      'Somewhere between the blue sea and the white rooftops, I found a moment I wanted to share with you.',
    closing: 'With love,',
    signature: 'Elena',
    postmarkColor: '#3B6E8C',
    postmarkCode: 'AEGEAN SEA',
    stampFaceValue: '12',
    stampSubtext: 'ISLAND POST',
    desktopPos: { left: 47.5, top: 6, width: 24.5, rotate: -2.1, zIndex: 4 },
    mobileTilt: -1.1,
  },
  {
    id: 'mountain-lake',
    sceneId: 'mountain-lake',
    title: 'Mountain Lake',
    location: 'Banff, Canada',
    dateLabel: 'AUG 14, 2026',
    style: 'Travel Journal',
    orientation: 'landscape',
    salutation: 'Hey Sam,',
    message:
      'The mountains were quiet, the water was still, and for once, I had nowhere else to be.',
    closing: 'Until soon,',
    signature: 'Noah',
    postmarkColor: '#486B53',
    postmarkCode: 'ALPINE TRAIL',
    stampFaceValue: '09',
    stampSubtext: 'FIELD LOG',
    desktopPos: { left: 73.5, top: 2, width: 25, rotate: 2.8, zIndex: 2 },
    mobileTilt: 1.1,
  },
  {
    id: 'cozy-cafe',
    sceneId: 'cozy-cafe',
    title: 'Cozy Café',
    location: 'Vienna, Austria',
    dateLabel: 'NOV 03, 2026',
    style: 'Elegant',
    orientation: 'portrait',
    salutation: 'Dear Nora,',
    message:
      'Found a little place that reminded me of our conversations. Saving you a seat for next time.',
    closing: 'Always,',
    signature: 'Olivia',
    postmarkColor: '#7A543E',
    postmarkCode: 'CAFE HOUSE',
    stampFaceValue: '05',
    stampSubtext: 'QUIET HOUR',
    desktopPos: { left: 6, top: 47, width: 19.5, rotate: 2.4, zIndex: 5 },
    mobileTilt: -1.3,
  },
  {
    id: 'italian-countryside',
    sceneId: 'italian-countryside',
    title: 'Italian Countryside',
    location: 'Tuscany, Italy',
    dateLabel: 'JUN 19, 2026',
    style: 'Botanical',
    orientation: 'landscape',
    salutation: 'Dear Tessa,',
    message:
      'Slow mornings, warm sunshine, and little flowers along the road. I wish this afternoon could last a little longer.',
    closing: 'Sending warmth,',
    signature: 'Liam',
    postmarkColor: '#6E856B',
    postmarkCode: 'MEADOW POST',
    stampFaceValue: '06',
    stampSubtext: 'BOTANICA',
    desktopPos: { left: 26, top: 53, width: 25.5, rotate: -1.8, zIndex: 4 },
    mobileTilt: 1.4,
  },
  {
    id: 'tropical-island',
    sceneId: 'tropical-island',
    title: 'Tropical Island',
    location: 'Kauai, Hawaii',
    dateLabel: 'JUL 28, 2026',
    style: 'Minimal',
    orientation: 'landscape',
    salutation: 'Dear Alex,',
    message:
      'A little sunshine from far away. Hope your days are just as bright.',
    closing: 'Take care,',
    signature: 'Mina',
    postmarkColor: '#3E7B7A',
    postmarkCode: 'PALM BREEZE',
    stampFaceValue: '03',
    stampSubtext: 'COAST MAIL',
    desktopPos: { left: 52.5, top: 50, width: 24.5, rotate: 1.9, zIndex: 3 },
    mobileTilt: -1.0,
  },
  {
    id: 'swiss-alpine-village',
    sceneId: 'swiss-alps',
    title: 'Swiss Alpine Village',
    location: 'Lauterbrunnen, Switzerland',
    dateLabel: 'DEC 02, 2026',
    style: 'Travel Journal',
    orientation: 'portrait',
    salutation: 'Dear Owen,',
    message:
      'I found a little corner of the world that feels like a dream. One day, I hope you get to see it too.',
    closing: 'Yours truly,',
    signature: 'Grace',
    postmarkColor: '#5B6E82',
    postmarkCode: 'VALLEY POST',
    stampFaceValue: '11',
    stampSubtext: 'WINTER PEAK',
    desktopPos: { left: 77.5, top: 45, width: 19.5, rotate: -2.9, zIndex: 5 },
    mobileTilt: 1.2,
  },
];

export interface InspirationCardData {
  slug: string;
  title: string;
  description: string;
  styleLabel: string;
  sceneId: SceneId;
}

export const INSPIRATION_CARDS: InspirationCardData[] = [
  {
    slug: 'a-view-to-remember',
    title: 'A View to Remember',
    description:
      'See a breathtaking horizon and think of someone who would love this exact view.',
    styleLabel: 'Scenic Photo · Romantic Script · Travel Postmark',
    sceneId: 'sunset-beach',
  },
  {
    slug: 'a-moment-together',
    title: 'A Moment Together',
    description:
      'Hold onto a shared afternoon, a quiet table, or a memory made side by side.',
    styleLabel: 'Warm Tones · Classic Frame · Handwritten Note',
    sceneId: 'cozy-cafe',
  },
  {
    slug: 'a-little-hello-from-afar',
    title: 'A Little Hello from Afar',
    description:
      'Send a thoughtful hello across the miles to a friend or family member you miss.',
    styleLabel: 'Minimal Layout · Warm Greeting · Vintage Stamp',
    sceneId: 'tropical-island',
  },
  {
    slug: 'a-memory-for-later',
    title: 'A Memory for Later',
    description:
      'Keep a quiet travel moment safe so you can return to how it felt years from now.',
    styleLabel: 'Travel Journal · Date Stamp · Keepsake Details',
    sceneId: 'mountain-lake',
  },
];
