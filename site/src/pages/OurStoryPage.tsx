import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { UniverseLayout } from '../components/universe/UniverseLayout';
import { PhotoLightbox, LightboxPhoto } from '../components/universe/PhotoLightbox';
import { STORY_MILESTONES, RELATIONSHIP_DATES } from '../data/universeContent';

export const OurStoryPage: React.FC = () => {
  const [activePhoto, setActivePhoto] = useState<LightboxPhoto | null>(null);

  const storyPhotos: LightboxPhoto[] = STORY_MILESTONES.filter((m) => m.photoSrc).map((m) => ({
    id: m.id,
    src: m.photoSrc!,
    caption: m.photoCaption || m.title,
    date: m.dateLabel,
  }));

  return (
    <UniverseLayout>
      <main className="mx-auto max-w-4xl px-4 pb-24 pt-12 sm:px-6 md:pt-16">
        <header className="text-center">
          <span className="date-stamp inline-block px-3 py-1 text-[10px] font-medium -rotate-1">
            Since {RELATIONSHIP_DATES.startDate}
          </span>
          <h1 className="mt-4 font-diary text-5xl font-semibold text-diary-ink sm:text-6xl">
            Our Story
          </h1>
          <p className="mx-auto mt-3 max-w-xl font-handwriting text-2xl text-diary-mocha sm:text-3xl">
            The milestones we have kept along the way.
          </p>
        </header>

        <div className="mt-12 space-y-10 border-l border-diary-sand pl-6 sm:pl-10">
          {STORY_MILESTONES.map((milestone, idx) => (
            <motion.article
              key={milestone.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4 }}
              className="relative"
            >
              {/* Timeline Pin */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-2 h-3.5 w-3.5 rounded-full border-2 border-diary-paper bg-diary-wine sm:-left-[47px]"
              />

              <div className="diary-note-card grid gap-6 rounded-sm p-6 sm:grid-cols-12 sm:p-7">
                <div className={milestone.photoSrc ? 'sm:col-span-7' : 'sm:col-span-12'}>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-diary-wine">
                    {milestone.dateLabel}
                  </span>
                  <h2 className="mt-2 font-diary text-3xl font-semibold text-diary-ink">
                    {milestone.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-diary-ink/90">
                    {milestone.body}
                  </p>

                  {milestone.id === 'story-4' && (
                    <Link
                      to="/anniversaries/3-months"
                      className="universe-focus mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-diary-wine hover:underline"
                    >
                      Revisit the 3-month website <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                  {milestone.id === 'story-5' && (
                    <Link
                      to="/anniversaries/4-months"
                      className="universe-focus mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-diary-wine hover:underline"
                    >
                      Open the 4-month gallery <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>

                {milestone.photoSrc && (
                  <div className="flex justify-center sm:col-span-5 sm:justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        setActivePhoto({
                          id: milestone.id,
                          src: milestone.photoSrc!,
                          caption: milestone.photoCaption || milestone.title,
                          date: milestone.dateLabel,
                        })
                      }
                      className={`universe-focus diary-polaroid relative w-full max-w-[230px] rounded-sm p-2 pb-4 transition-transform duration-300 hover:rotate-0 ${
                        idx % 2 === 0 ? 'rotate-1' : '-rotate-2'
                      }`}
                    >
                      <div className="diary-tape-sand absolute -top-2 left-1/2 h-3.5 w-14 -translate-x-1/2 rounded-[1px]" />
                      <div className="aspect-[4/3] overflow-hidden rounded-[2px] bg-diary-paper">
                        <img
                          src={milestone.photoSrc}
                          alt={milestone.photoCaption || milestone.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      {milestone.photoCaption && (
                        <p className="mt-2 truncate text-center font-handwriting text-base text-diary-ink">
                          {milestone.photoCaption}
                        </p>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </main>

      <PhotoLightbox
        photo={activePhoto}
        photos={storyPhotos}
        onClose={() => setActivePhoto(null)}
        onNavigate={(photo) => setActivePhoto(photo)}
      />
    </UniverseLayout>
  );
};
