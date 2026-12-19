import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, MapPin, Calendar, Mail, ArrowRight } from 'lucide-react';
import { UniverseLayout } from '../components/universe/UniverseLayout';
import { PhotoLightbox, LightboxPhoto } from '../components/universe/PhotoLightbox';
import {
  FOUR_MONTH_CATEGORIES,
  FOUR_MONTH_PHOTOS,
  FourMonthCategory,
} from '../data/fourMonthPhotos';
import { RELATIONSHIP_DATES } from '../data/universeContent';

const FAVOURITES_STORAGE_KEY = 'our-little-universe:4-month-favourites';

function loadSavedFavourites(): string[] {
  try {
    const raw = window.localStorage.getItem(FAVOURITES_STORAGE_KEY);
    if (!raw) return FOUR_MONTH_PHOTOS.filter((p) => p.isFavourite).map((p) => p.id);
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return FOUR_MONTH_PHOTOS.filter((p) => p.isFavourite).map((p) => p.id);
    }
    return parsed.filter((id): id is string => typeof id === 'string');
  } catch {
    return FOUR_MONTH_PHOTOS.filter((p) => p.isFavourite).map((p) => p.id);
  }
}

export const FourMonthPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'favourites' | FourMonthCategory>('all');
  const [favouriteIds, setFavouriteIds] = useState<string[]>(() => loadSavedFavourites());
  const [activePhoto, setActivePhoto] = useState<LightboxPhoto | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVOURITES_STORAGE_KEY, JSON.stringify(favouriteIds));
    } catch {
      // Ignore storage errors
    }
  }, [favouriteIds]);

  const toggleFavourite = (id: string) => {
    setFavouriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredPhotos = useMemo(() => {
    return FOUR_MONTH_PHOTOS.filter((photo) => {
      if (activeFilter === 'all') return true;
      if (activeFilter === 'favourites') return favouriteIds.includes(photo.id);
      return photo.category === activeFilter;
    });
  }, [activeFilter, favouriteIds]);

  const lightboxItems: LightboxPhoto[] = useMemo(
    () =>
      filteredPhotos.map((photo) => ({
        id: photo.id,
        src: photo.src,
        alt: photo.alt,
        caption: photo.caption,
        note: photo.note,
        date: photo.date,
        location: photo.location,
        isFavourite: favouriteIds.includes(photo.id),
      })),
    [filteredPhotos, favouriteIds]
  );

  const renderTape = (variant: 'blush' | 'sand' | 'wine', position: string) => {
    const tapeClass =
      variant === 'blush'
        ? 'diary-tape-blush'
        : variant === 'wine'
          ? 'diary-tape-wine'
          : 'diary-tape-sand';

    if (position === 'top') {
      return (
        <div
          aria-hidden="true"
          className={`${tapeClass} absolute -top-2.5 left-1/2 h-4 w-20 -translate-x-1/2 rounded-[1px]`}
        />
      );
    }
    if (position === 'top-left') {
      return (
        <div
          aria-hidden="true"
          className={`${tapeClass} absolute -top-2.5 left-3 h-4 w-16 -rotate-6 rounded-[1px]`}
        />
      );
    }
    if (position === 'top-right') {
      return (
        <div
          aria-hidden="true"
          className={`${tapeClass} absolute -top-2.5 right-3 h-4 w-16 rotate-6 rounded-[1px]`}
        />
      );
    }
    return (
      <>
        <div
          aria-hidden="true"
          className="diary-tape-blush absolute -top-2.5 left-2 h-4 w-14 -rotate-12 rounded-[1px]"
        />
        <div
          aria-hidden="true"
          className="diary-tape-sand absolute -top-2.5 right-2 h-4 w-14 rotate-12 rounded-[1px]"
        />
      </>
    );
  };

  return (
    <UniverseLayout className="bg-[#FBF5EC]">
      <main className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 md:pt-16">
        {/* Minimal Opening Header — Photo Gallery Remains the Centerpiece */}
        <header className="mx-auto max-w-2xl text-center">
          <span className="date-stamp inline-block px-3 py-1 text-[10px] font-medium -rotate-1">
            {RELATIONSHIP_DATES.fourMonthDate}
          </span>
          <h1 className="mt-4 font-diary text-5xl font-semibold tracking-tight text-diary-ink sm:text-6xl">
            Four months of us.
          </h1>
          <p className="mt-2 font-handwriting text-2xl text-diary-mocha sm:text-3xl">
            Every picture tells a piece of our story ♡
          </p>
        </header>

        {/* Working Gallery Filters */}
        <div
          role="tablist"
          aria-label="Filter four-month memories"
          className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
        >
          {FOUR_MONTH_CATEGORIES.map((tab) => {
            const isActive = activeFilter === tab.key;
            const label =
              tab.key === 'all'
                ? `${tab.label} (${FOUR_MONTH_PHOTOS.length})`
                : tab.key === 'favourites'
                  ? `${tab.label} (${favouriteIds.length})`
                  : tab.label;

            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.key)}
                className={`universe-focus rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-all sm:text-sm ${
                  isActive
                    ? 'border-diary-wine bg-diary-wine text-diary-paper shadow-sm'
                    : 'border-diary-sand/90 bg-white/85 text-diary-mocha hover:border-diary-wine/50 hover:text-diary-ink'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Centerpiece Polaroid Scrapbook Gallery */}
        {filteredPhotos.length === 0 ? (
          <div className="diary-note-card mx-auto mt-12 max-w-md rounded-sm p-8 text-center">
            <p className="font-handwriting text-2xl text-diary-mocha">
              No photographs in this view yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className="universe-focus mt-4 text-xs uppercase tracking-[0.18em] text-diary-wine hover:underline"
            >
              Show all memories
            </button>
          </div>
        ) : (
          <section
            aria-label="Four month Polaroid gallery"
            className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredPhotos.map((photo, index) => {
              const isFav = favouriteIds.includes(photo.id);
              return (
                <motion.article
                  key={photo.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24) }}
                  className={`diary-polaroid group relative flex flex-col justify-between rounded-[3px] bg-white p-3.5 pb-5 transition-all duration-300 hover:z-20 hover:rotate-0 hover:-translate-y-1 ${photo.rotation}`}
                >
                  {renderTape(photo.tapeVariant, photo.tapePosition)}

                  {/* Clickable Photo Frame */}
                  <button
                    type="button"
                    onClick={() =>
                      setActivePhoto({
                        id: photo.id,
                        src: photo.src,
                        alt: photo.alt,
                        caption: photo.caption,
                        note: photo.note,
                        date: photo.date,
                        location: photo.location,
                        isFavourite: isFav,
                      })
                    }
                    className="universe-focus block w-full overflow-hidden rounded-[2px] bg-[#F3EBDD] text-left"
                  >
                    <div
                      className={`w-full overflow-hidden ${
                        photo.aspect === 'portrait' ? 'aspect-[4/5]' : 'aspect-[4/3]'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                  </button>

                  {/* Handwritten Caption & Metadata */}
                  <div className="mt-3.5 flex flex-col gap-2 px-0.5">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-handwriting text-2xl leading-snug text-diary-ink">
                        {photo.caption}
                      </p>

                      {/* Favourite Toggle */}
                      <button
                        type="button"
                        onClick={() => toggleFavourite(photo.id)}
                        aria-pressed={isFav}
                        aria-label={isFav ? 'Remove from favourites' : 'Mark as favourite'}
                        className="universe-focus mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-diary-mocha/70 transition-colors hover:bg-diary-paper hover:text-diary-wine"
                      >
                        <Heart
                          className={`h-4 w-4 transition-transform ${
                            isFav ? 'scale-110 fill-diary-wine text-diary-wine' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {(photo.date || photo.location) && (
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-diary-mocha/85">
                        {photo.date && (
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-diary-wine/65" />
                            {photo.date}
                          </span>
                        )}
                        {photo.location && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-diary-wine/65" />
                            {photo.location}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </section>
        )}

        {/* Finishing Handwritten Note */}
        <div className="mt-16 text-center">
          <p className="font-handwriting text-3xl text-diary-ink sm:text-4xl">
            &ldquo;Here&apos;s to all the little moments we never want to forget.&rdquo;
          </p>

          <Link
            to="/letters"
            className="universe-focus mt-8 inline-flex items-center gap-2 rounded-sm border border-diary-mocha/40 bg-diary-cream px-5 py-2.5 text-sm font-medium text-diary-ink transition-colors hover:border-diary-wine hover:text-diary-wine"
          >
            <Mail className="h-4 w-4 text-diary-wine" />
            <span>Read the four-month letter</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Closing Line */}
        <footer className="mt-16 border-t border-diary-sand/60 pt-10 text-center">
          <p className="font-diary text-2xl italic text-diary-ink sm:text-3xl">
            Four months down. A lifetime of little moments to go.
          </p>
        </footer>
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
