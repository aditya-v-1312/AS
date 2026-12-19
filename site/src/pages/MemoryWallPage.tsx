import React, { useMemo, useState } from 'react';
import { Heart } from 'lucide-react';
import { UniverseLayout } from '../components/universe/UniverseLayout';
import { PhotoLightbox, LightboxPhoto } from '../components/universe/PhotoLightbox';
import { ALL_UNIVERSE_PHOTOS, HOMEPAGE_COLLAGE_PHOTOS } from '../data/universePhotos';

type WallFilter = 'all' | 'favourites' | '3-months' | '4-months';

export const MemoryWallPage: React.FC = () => {
  const [filter, setFilter] = useState<WallFilter>('all');
  const [activePhoto, setActivePhoto] = useState<LightboxPhoto | null>(null);

  const filteredPhotos = useMemo(() => {
    if (filter === 'all') return ALL_UNIVERSE_PHOTOS;
    if (filter === 'favourites') return ALL_UNIVERSE_PHOTOS.filter((p) => p.isFavourite);
    return ALL_UNIVERSE_PHOTOS.filter((p) => p.collection === filter);
  }, [filter]);

  const lightboxItems: LightboxPhoto[] = useMemo(
    () =>
      filteredPhotos.map((p) => ({
        id: p.id,
        src: p.src,
        caption: p.caption,
        note: p.note,
        date: p.date,
        location: p.location,
        isFavourite: p.isFavourite,
      })),
    [filteredPhotos]
  );

  const filmStripFrames = HOMEPAGE_COLLAGE_PHOTOS.slice(0, 5);

  return (
    <UniverseLayout>
      <main className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 md:pt-16">
        <header className="text-center">
          <span className="date-stamp inline-block px-3 py-1 text-[10px] font-medium rotate-1">
            {ALL_UNIVERSE_PHOTOS.length} Photographs
          </span>
          <h1 className="mt-4 font-diary text-5xl font-semibold text-diary-ink sm:text-6xl">
            Memory Wall
          </h1>
          <p className="mx-auto mt-3 max-w-xl font-handwriting text-2xl text-diary-mocha sm:text-3xl">
            Every roll together — original 3-month frames and newer prints spread side by side.
          </p>
        </header>

        {/* Vintage Film-Strip Highlight Band */}
        <section className="mt-12 overflow-hidden rounded-sm shadow-md" aria-label="Featured film strip">
          <div className="film-strip-track">
            <div className="film-strip-holes mb-3" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
              {filmStripFrames.map((photo, idx) => (
                <button
                  key={`strip-${photo.id}`}
                  type="button"
                  onClick={() =>
                    setActivePhoto({
                      id: photo.id,
                      src: photo.src,
                      caption: photo.caption,
                      note: photo.note,
                      date: photo.date,
                      location: photo.location,
                      isFavourite: photo.isFavourite,
                    })
                  }
                  className="universe-focus group overflow-hidden rounded-[2px] border border-diary-paper/20 bg-black text-left"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-90 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
                    />
                  </div>
                  <p className="px-2 py-1 text-[9px] uppercase tracking-[0.2em] text-diary-sand/80">
                    Frame 0{idx + 1}A
                  </p>
                </button>
              ))}
            </div>
            <div className="film-strip-holes mt-3" />
          </div>
        </section>

        {/* Filter Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {(
            [
              { key: 'all', label: `All (${ALL_UNIVERSE_PHOTOS.length})` },
              { key: 'favourites', label: 'Favourites' },
              { key: '3-months', label: '3-Month Roll (19)' },
              { key: '4-months', label: 'New Prints (9)' },
            ] as const
          ).map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                aria-pressed={active}
                className={`universe-focus rounded-sm border px-4 py-2 text-xs font-medium tracking-wide transition-colors sm:text-sm ${
                  active
                    ? 'border-diary-wine bg-diary-wine text-diary-paper'
                    : 'border-diary-sand bg-diary-cream text-diary-mocha hover:border-diary-mocha hover:text-diary-ink'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Polaroid Collage Grid */}
        <section className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredPhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() =>
                setActivePhoto({
                  id: photo.id,
                  src: photo.src,
                  caption: photo.caption,
                  note: photo.note,
                  date: photo.date,
                  location: photo.location,
                  isFavourite: photo.isFavourite,
                })
              }
              className={`universe-focus diary-polaroid group relative flex flex-col justify-between rounded-sm p-3 pb-5 text-left transition-all duration-300 hover:z-10 hover:rotate-0 hover:-translate-y-1 ${photo.rotation}`}
            >
              <div
                aria-hidden="true"
                className={`absolute -top-2.5 left-1/2 h-4 w-20 -translate-x-1/2 rounded-[1px] ${
                  idx % 3 === 0
                    ? 'diary-tape-blush'
                    : idx % 3 === 1
                      ? 'diary-tape-sand'
                      : 'diary-tape-wine'
                }`}
              />

              <div
                className={`w-full overflow-hidden rounded-[2px] bg-diary-paper ${
                  photo.aspect === 'landscape' ? 'aspect-[4/3]' : 'aspect-[4/5]'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="mt-3 text-center">
                <p className="font-handwriting text-xl leading-snug text-diary-ink line-clamp-2">
                  {photo.caption}
                </p>
                <div className="mt-1.5 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.16em] text-diary-mocha/80">
                  <span>{photo.collection === '3-months' ? '3 Months' : '4 Months'}</span>
                  {photo.isFavourite && (
                    <Heart className="h-3 w-3 fill-diary-wine text-diary-wine" />
                  )}
                </div>
              </div>
            </button>
          ))}
        </section>
      </main>

      <PhotoLightbox
        photo={activePhoto}
        photos={lightboxItems}
        onClose={() => setActivePhoto(null)}
        onNavigate={(photo) => setActivePhoto(photo)}
      />
    </UniverseLayout>
  );
};
