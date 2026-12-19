import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, MapPin, Calendar, Heart } from 'lucide-react';

export interface LightboxPhoto {
  id: string;
  src: string;
  alt?: string;
  caption: string;
  note?: string;
  date?: string;
  location?: string;
  isFavourite?: boolean;
}

interface PhotoLightboxProps {
  photo: LightboxPhoto | null;
  photos: LightboxPhoto[];
  onClose: () => void;
  onNavigate: (photo: LightboxPhoto) => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  photo,
  photos,
  onClose,
  onNavigate,
}) => {
  const currentIndex = photo ? photos.findIndex((p) => p.id === photo.id) : -1;

  const handleNext = () => {
    if (photos.length <= 1 || currentIndex === -1) return;
    onNavigate(photos[(currentIndex + 1) % photos.length]);
  };

  const handlePrev = () => {
    if (photos.length <= 1 || currentIndex === -1) return;
    onNavigate(photos[(currentIndex - 1 + photos.length) % photos.length]);
  };

  useEffect(() => {
    if (!photo) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  });

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={photo.caption}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-diary-ink/85 p-3 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photograph viewer"
              className="universe-focus absolute -top-11 right-0 inline-flex h-9 w-9 items-center justify-center rounded-full bg-diary-paper/20 text-diary-paper transition-colors hover:bg-diary-paper/35 sm:-right-2"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Polaroid Lightbox Card */}
            <div className="diary-polaroid relative flex w-full max-w-2xl flex-col items-center rounded-sm p-3 pb-5 sm:p-5 sm:pb-6">
              {/* Top Decorative Tape */}
              <div className="diary-tape-sand absolute -top-2.5 left-1/2 h-5 w-24 -translate-x-1/2 rotate-[1deg] rounded-[1px]" />

              <div className="relative flex max-h-[65vh] w-full items-center justify-center overflow-hidden rounded-[2px] bg-diary-paper">
                <img
                  src={photo.src}
                  alt={photo.alt || photo.caption}
                  className="max-h-[65vh] w-auto max-w-full object-contain select-none"
                />
              </div>

              <div className="mt-4 w-full px-2 text-center">
                <p className="font-handwriting text-2xl leading-snug text-diary-ink sm:text-3xl flex items-center justify-center gap-2">
                  <span>{photo.caption}</span>
                  {photo.isFavourite && (
                    <Heart className="h-4 w-4 shrink-0 fill-diary-wine text-diary-wine" />
                  )}
                </p>

                {photo.note && (
                  <p className="mx-auto mt-1.5 max-w-lg font-diary text-base italic text-diary-mocha">
                    {photo.note}
                  </p>
                )}

                {(photo.date || photo.location) && (
                  <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-diary-mocha">
                    {photo.date && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-diary-wine/70" />
                        {photo.date}
                      </span>
                    )}
                    {photo.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-diary-wine/70" />
                        {photo.location}
                      </span>
                    )}
                  </div>
                )}

                {currentIndex !== -1 && (
                  <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-diary-mocha/70">
                    Frame {currentIndex + 1} of {photos.length}
                  </p>
                )}
              </div>
            </div>

            {/* Navigation Controls */}
            {photos.length > 1 && currentIndex !== -1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous photograph"
                  className="universe-focus absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-diary-cream/90 p-2.5 text-diary-ink shadow-md transition-transform hover:scale-105 hover:bg-diary-cream md:-left-14"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photograph"
                  className="universe-focus absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-diary-cream/90 p-2.5 text-diary-ink shadow-md transition-transform hover:scale-105 hover:bg-diary-cream md:-right-14"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
