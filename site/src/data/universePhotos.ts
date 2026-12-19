import { ALL_PHOTOS } from './memories';
import { FOUR_MONTH_PHOTOS } from './fourMonthPhotos';

export interface UniverseMemoryPhoto {
  id: string;
  src: string;
  caption: string;
  note?: string;
  date?: string;
  location?: string;
  collection: '3-months' | '4-months';
  category: 'festive' | 'cozy' | 'dates' | 'candid';
  isFavourite: boolean;
  rotation: string;
  aspect: 'portrait' | 'landscape';
}

const ROTATIONS = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', '-rotate-[1.5deg]', 'rotate-[1.5deg]'];

const fromThreeMonth: UniverseMemoryPhoto[] = ALL_PHOTOS.map((p, idx) => ({
  id: `m3-${p.id}`,
  src: p.src,
  caption: p.caption,
  note: p.note,
  collection: '3-months',
  category: p.category || 'candid',
  isFavourite: Boolean(p.featured),
  rotation: p.rotation || ROTATIONS[idx % ROTATIONS.length],
  aspect: p.aspect === 'landscape' ? 'landscape' : 'portrait',
}));

const fromFourMonth: UniverseMemoryPhoto[] = FOUR_MONTH_PHOTOS.map((p) => ({
  id: `m4-${p.id}`,
  src: p.src,
  caption: p.caption,
  note: p.note,
  date: p.date,
  location: p.location,
  collection: '4-months',
  category: p.category,
  isFavourite: p.isFavourite,
  rotation: p.rotation,
  aspect: p.aspect,
}));

/**
 * Evenly interleaves existing 3-month photos and new 4-month photos
 * so both sets appear spread out harmoniously across the Memory Wall.
 */
export const ALL_UNIVERSE_PHOTOS: UniverseMemoryPhoto[] = (() => {
  const mixed: UniverseMemoryPhoto[] = [];
  const step = Math.max(1, Math.floor(fromThreeMonth.length / Math.max(1, fromFourMonth.length)));
  let fourIdx = 0;

  fromThreeMonth.forEach((photo, idx) => {
    mixed.push(photo);
    if ((idx + 1) % step === 0 && fourIdx < fromFourMonth.length) {
      mixed.push(fromFourMonth[fourIdx]);
      fourIdx += 1;
    }
  });

  while (fourIdx < fromFourMonth.length) {
    mixed.push(fromFourMonth[fourIdx]);
    fourIdx += 1;
  }

  return mixed;
})();

/** Film strip preview highlights (even blend of original + new photos) */
export const HOMEPAGE_COLLAGE_PHOTOS: UniverseMemoryPhoto[] = [
  fromThreeMonth[0], // IMG_3259
  fromFourMonth[2],  // IMG_4719
  fromThreeMonth[3], // IMG_2300
  fromFourMonth[1],  // 2f61a5c5
  fromThreeMonth[6], // IMG_1042
  fromFourMonth[3],  // 57035080
  fromThreeMonth[8], // IMG_7804
  fromFourMonth[5],  // 38ad9748
];

export const HERO_FEATURE_PHOTO = fromFourMonth[0]; // IMG_4296 (warm indoor smile)
export const STORY_PREVIEW_PHOTOS = [fromThreeMonth[15], fromFourMonth[6]]; // IMG_0697 + d2a3e4a5
export const ARCHIVE_COVER_THREE_MONTH = fromThreeMonth[1]; // IMG_3950
export const ARCHIVE_COVER_FOUR_MONTH = fromFourMonth[1]; // 2f61a5c5
