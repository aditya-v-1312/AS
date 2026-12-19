/**
 * EDITABLE 4-MONTH ANNIVERSARY GALLERY DATA
 *
 * Add new photos to `site/public/photos-new/` and add/update entries below.
 * This collection is completely separate from the preserved 3-month gallery.
 *
 * Categories supported by the filter bar:
 *   'festive' | 'cozy' | 'dates'
 * (You can rename the display labels in `FOUR_MONTH_CATEGORIES` below.)
 */

export type FourMonthCategory = 'festive' | 'cozy' | 'dates';

export interface FourMonthPhoto {
  id: string;
  src: string;
  alt: string;
  /** Handwritten caption shown beneath the Polaroid — edit freely! */
  caption: string;
  /** Optional short reflection shown inside the lightbox */
  note?: string;
  category: FourMonthCategory;
  isFavourite: boolean;
  /** Optional date string (e.g. "December 2026") */
  date?: string;
  /** Optional location string */
  location?: string;
  /** Slight Polaroid tilt class */
  rotation: string;
  tapeVariant: 'blush' | 'sand' | 'wine';
  tapePosition: 'top' | 'top-left' | 'top-right' | 'both';
  /** Portrait photos use taller frames when helpful */
  aspect: 'portrait' | 'landscape';
}

export const FOUR_MONTH_CATEGORIES: { key: 'all' | 'favourites' | FourMonthCategory; label: string }[] = [
  { key: 'all', label: 'All Memories' },
  { key: 'favourites', label: 'Favourites' },
  { key: 'festive', label: 'Festive & Traditional' },
  { key: 'cozy', label: 'Cozy Moments' },
  { key: 'dates', label: 'Dates & Cafes' },
];

export const FOUR_MONTH_PHOTOS: FourMonthPhoto[] = [
  {
    id: 'fm-1',
    src: '/photos-new/IMG_4296.jpg',
    alt: 'Addy and Shruti smiling together indoors',
    caption: 'All smiles & the sweetest laugh',
    note: 'Caught mid-laugh in our favourite kind of quiet afternoon.',
    category: 'cozy',
    isFavourite: true,
    rotation: '-rotate-2',
    tapeVariant: 'blush',
    tapePosition: 'top',
    aspect: 'portrait',
  },
  {
    id: 'fm-2',
    src: '/photos-new/2f61a5c5-9ef9-40ca-ad61-3e8aa6b4a943.jpg',
    alt: 'Addy and Shruti laughing together at night',
    caption: 'Caught mid-laugh under the night flash',
    note: 'Her playful mischief and his brightest grin.',
    category: 'cozy',
    isFavourite: true,
    rotation: 'rotate-1',
    tapeVariant: 'sand',
    tapePosition: 'top-right',
    aspect: 'landscape',
  },
  {
    id: 'fm-3',
    src: '/photos-new/IMG_4719.jpg',
    alt: 'Addy and Shruti under warm string lights',
    caption: 'Under a sky of warm lights',
    note: 'Soft smiles, cozy hoodies, and glowing lights overhead.',
    category: 'festive',
    isFavourite: true,
    rotation: '-rotate-1',
    tapeVariant: 'blush',
    tapePosition: 'top-left',
    aspect: 'landscape',
  },
  {
    id: 'fm-4',
    src: '/photos-new/57035080-293a-4095-80ad-73fc15c1a747.jpg',
    alt: 'Addy and Shruti smiling together on a ride',
    caption: 'Wide smiles on the ride',
    note: 'Night breeze and the happiest grins.',
    category: 'dates',
    isFavourite: true,
    rotation: 'rotate-2',
    tapeVariant: 'sand',
    tapePosition: 'both',
    aspect: 'landscape',
  },
  {
    id: 'fm-5',
    src: '/photos-new/067cfc3e-9268-4ff7-bb1d-0139ffd3d423.jpg',
    alt: 'Addy and Shruti standing together at night',
    caption: 'Late-night flash & quiet smiles',
    note: 'A little out of focus, completely us.',
    category: 'cozy',
    isFavourite: false,
    rotation: '-rotate-[1.5deg]',
    tapeVariant: 'blush',
    tapePosition: 'top',
    aspect: 'landscape',
  },
  {
    id: 'fm-6',
    src: '/photos-new/38ad9748-55f9-4f44-963f-c0a8ab1510f3.jpg',
    alt: 'Close-up selfie of Addy and Shruti smiling',
    caption: 'Cheek to cheek, always',
    note: 'That cute little squint-smile that gets me every time.',
    category: 'dates',
    isFavourite: true,
    rotation: 'rotate-1',
    tapeVariant: 'wine',
    tapePosition: 'top-left',
    aspect: 'landscape',
  },
  {
    id: 'fm-7',
    src: '/photos-new/d2a3e4a5-9a99-4bb1-a7b1-108b0560b068.jpg',
    alt: 'Addy and Shruti smiling outdoors at night',
    caption: 'Standing close after dark',
    note: 'Right beside each other, no posing needed.',
    category: 'festive',
    isFavourite: false,
    rotation: '-rotate-2',
    tapeVariant: 'sand',
    tapePosition: 'top-right',
    aspect: 'landscape',
  },
  {
    id: 'fm-8',
    src: '/photos-new/87017855-f1fb-452d-82e6-db6211a78b0b.jpg',
    alt: 'Addy and Shruti smiling outside at night',
    caption: 'Wandering into the night together',
    note: 'Easy laughs, streetlights, and the best company.',
    category: 'dates',
    isFavourite: false,
    rotation: 'rotate-[1.5deg]',
    tapeVariant: 'blush',
    tapePosition: 'top',
    aspect: 'landscape',
  },
  {
    id: 'fm-9',
    src: '/photos-new/lp_image.jpg',
    alt: 'Playful candid selfie',
    caption: "The world's finest mustache",
    note: 'Proof that we never take ourselves too seriously.',
    category: 'cozy',
    isFavourite: false,
    rotation: '-rotate-1',
    tapeVariant: 'sand',
    tapePosition: 'both',
    aspect: 'portrait',
  },
];
