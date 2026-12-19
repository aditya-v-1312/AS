import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUp, Mail, Sparkles } from 'lucide-react';
import { UniverseLayout } from '../components/universe/UniverseLayout';
import { PhotoLightbox, LightboxPhoto } from '../components/universe/PhotoLightbox';
import { SurpriseNote } from '../components/universe/SurpriseNote';
import {
  HERO_FEATURE_PHOTO,
  HOMEPAGE_COLLAGE_PHOTOS,
  STORY_PREVIEW_PHOTOS,
  ARCHIVE_COVER_THREE_MONTH,
  ARCHIVE_COVER_FOUR_MONTH,
} from '../data/universePhotos';
import { HUNDRED_THINGS, FEATURED_PREVIEW_IDS } from '../data/hundredThings';
import { RELATIONSHIP_DATES, FOUR_MONTH_LETTER } from '../data/universeContent';

export const HomePage: React.FC = () => {
  const [activePhoto, setActivePhoto] = useState<LightboxPhoto | null>(null);

  const featuredThings = FEATURED_PREVIEW_IDS.map((id) =>
    HUNDRED_THINGS.find((entry) => entry.id === id)
  ).filter(Boolean);

  const collageLightboxItems: LightboxPhoto[] = HOMEPAGE_COLLAGE_PHOTOS.map((p) => ({
    id: p.id,
    src: p.src,
    caption: p.caption,
    note: p.note,
    date: p.date,
    location: p.location,
    isFavourite: p.isFavourite,
  }));

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <UniverseLayout>
      <main className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        {/* A. WELCOME SECTION */}
        <section className="grid items-center gap-12 py-14 md:grid-cols-12 md:py-20 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-7"
          >
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="date-stamp inline-block px-3 py-1 text-[11px] font-medium -rotate-1">
                {RELATIONSHIP_DATES.startDate}
              </span>
              <span className="font-handwriting text-xl text-diary-mocha">
                a scrapbook kept with love
              </span>
            </div>

            <h1 className="font-diary text-5xl font-semibold leading-[1.06] tracking-tight text-diary-ink sm:text-6xl lg:text-7xl">
              Our Little Universe
            </h1>

            <p className="mt-5 max-w-xl font-handwriting text-2xl leading-relaxed text-diary-mocha sm:text-3xl">
              A quiet corner of the internet holding our photographs, little notes,
              half-finished thoughts, and the milestones worth remembering.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/100-things"
                className="universe-focus inline-flex items-center gap-2 rounded-sm bg-diary-wine px-5 py-2.5 text-sm font-medium text-diary-paper transition-colors hover:bg-[#5A262D]"
              >
                <span>Read 100 Things</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/anniversaries"
                className="universe-focus inline-flex items-center gap-2 rounded-sm border border-diary-mocha/40 bg-diary-cream px-5 py-2.5 text-sm font-medium text-diary-ink transition-colors hover:border-diary-wine hover:text-diary-wine"
              >
                <span>Anniversary Archive</span>
              </Link>
            </div>
          </motion.div>

          {/* Welcome Polaroid */}
          <motion.div
            initial={{ opacity: 0, y: 20, rotate: 1.5 }}
            animate={{ opacity: 1, y: 0, rotate: 1.5 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="flex justify-center md:col-span-5 md:justify-end"
          >
            <button
              type="button"
              onClick={() =>
                setActivePhoto({
                  id: HERO_FEATURE_PHOTO.id,
                  src: HERO_FEATURE_PHOTO.src,
                  caption: HERO_FEATURE_PHOTO.caption,
                  note: HERO_FEATURE_PHOTO.note,
                  date: HERO_FEATURE_PHOTO.date,
                  location: HERO_FEATURE_PHOTO.location,
                  isFavourite: HERO_FEATURE_PHOTO.isFavourite,
                })
              }
              className="universe-focus diary-polaroid group relative w-full max-w-[300px] rounded-sm p-3.5 pb-6 text-left transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 sm:max-w-[320px]"
            >
              <div className="diary-tape-sand absolute -top-3 left-1/2 h-5 w-24 -translate-x-1/2 -rotate-1 rounded-[1px]" />
              <div className="aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-diary-paper">
                <img
                  src={HERO_FEATURE_PHOTO.src}
                  alt="Addy and Shruti"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-3 text-center font-handwriting text-2xl text-diary-ink">
                Addy &amp; Shruti
              </p>
              <p className="text-center text-[10px] uppercase tracking-[0.2em] text-diary-mocha">
                Since 19 August 2026
              </p>
            </button>
          </motion.div>
        </section>

        <div className="torn-divider my-6" aria-hidden="true" />

        {/* B. OUR STORY PREVIEW */}
        <section className="py-14 md:py-20">
          <div className="grid items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-6">
              <span className="text-[11px] uppercase tracking-[0.22em] text-diary-mocha">
                Chapter I
              </span>
              <h2 className="mt-2 font-diary text-4xl font-semibold text-diary-ink sm:text-5xl">
                Our Story
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-diary-mocha">
                It started on <strong className="font-semibold text-diary-ink">19 August 2026</strong>.
                Every milestone since then lives inside its own little chapter here.
              </p>

              <ol className="mt-6 space-y-3 border-l border-diary-sand pl-5">
                <li className="relative">
                  <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-diary-wine" />
                  <p className="text-xs uppercase tracking-[0.16em] text-diary-mocha">
                    19 August 2026
                  </p>
                  <p className="font-diary text-xl font-medium text-diary-ink">
                    Where our story officially began
                  </p>
                </li>
                <li className="relative">
                  <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-diary-sand" />
                  <p className="text-xs uppercase tracking-[0.16em] text-diary-mocha">
                    19 November 2026
                  </p>
                  <p className="font-diary text-xl font-medium text-diary-ink">
                    Three months — preserved in the archive
                  </p>
                </li>
                <li className="relative">
                  <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-diary-mocha" />
                  <p className="text-xs uppercase tracking-[0.16em] text-diary-mocha">
                    19 December 2026
                  </p>
                  <p className="font-diary text-xl font-medium text-diary-ink">
                    Four months — a new Polaroid chapter
                  </p>
                </li>
              </ol>

              <Link
                to="/our-story"
                className="universe-focus mt-7 inline-flex items-center gap-2 font-diary text-lg font-semibold text-diary-wine hover:underline"
              >
                <span>Open Our Story</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex items-center justify-center gap-4 sm:gap-6 md:col-span-6">
              {STORY_PREVIEW_PHOTOS.map((photo, idx) => (
                <div
                  key={photo.id}
                  className={`diary-polaroid relative w-44 rounded-sm p-2.5 pb-5 sm:w-52 ${
                    idx === 0 ? '-rotate-3 mt-6' : 'rotate-2 -mt-6'
                  }`}
                >
                  <div
                    className={`${
                      idx === 0 ? 'diary-tape-sand' : 'diary-tape-blush'
                    } absolute -top-2.5 left-1/2 h-4 w-16 -translate-x-1/2 rounded-[1px]`}
                  />
                  <div className="aspect-[4/5] overflow-hidden rounded-[2px] bg-diary-paper">
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2 truncate text-center font-handwriting text-lg text-diary-ink">
                    {idx === 0 ? 'early frames' : 'newer frames'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="torn-divider my-6" aria-hidden="true" />

        {/* C. MEMORY WALL PREVIEW */}
        <section className="py-14 md:py-20">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-diary-mocha">
                Photographs
              </span>
              <h2 className="mt-2 font-diary text-4xl font-semibold text-diary-ink sm:text-5xl">
                Memory Wall
              </h2>
              <p className="mt-2 font-handwriting text-2xl text-diary-mocha">
                A mix of older rolls and recent prints — click any frame to take a closer look.
              </p>
            </div>
            <Link
              to="/memory-wall"
              className="universe-focus inline-flex shrink-0 items-center gap-2 rounded-sm border border-diary-sand bg-diary-cream px-4 py-2 text-sm text-diary-ink transition-colors hover:border-diary-wine hover:text-diary-wine"
            >
              <span>View all 28 photos</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {HOMEPAGE_COLLAGE_PHOTOS.map((photo, idx) => (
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
                className={`universe-focus diary-polaroid group relative flex flex-col rounded-sm p-2.5 pb-4 text-left transition-all duration-300 hover:z-10 hover:rotate-0 hover:-translate-y-1 ${photo.rotation}`}
              >
                <div
                  className={`${
                    idx % 2 === 0 ? 'diary-tape-sand' : 'diary-tape-blush'
                  } absolute -top-2 left-1/2 h-4 w-16 -translate-x-1/2 rounded-[1px]`}
                />
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-diary-paper">
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-2.5 line-clamp-1 text-center font-handwriting text-lg text-diary-ink">
                  {photo.caption}
                </p>
              </button>
            ))}
          </div>
        </section>

        <div className="torn-divider my-6" aria-hidden="true" />

        {/* D. 100 THINGS PREVIEW */}
        <section className="py-14 md:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] uppercase tracking-[0.22em] text-diary-mocha">
              Saved Notes
            </span>
            <h2 className="mt-2 font-diary text-4xl font-semibold text-diary-ink sm:text-5xl">
              100 Things I Love About You
            </h2>
            <p className="mt-3 font-handwriting text-2xl text-diary-mocha sm:text-3xl">
              &ldquo;A hundred little reasons, and somehow still not enough.&rdquo;
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredThings.map(
              (entry) =>
                entry && (
                  <div
                    key={entry.id}
                    className={`diary-note-card relative flex flex-col justify-between rounded-sm p-5 ${entry.rotation}`}
                  >
                    <div>
                      <span className="font-handwriting text-2xl text-diary-wine">
                        #{entry.label}
                      </span>
                      <p className="mt-2 font-diary text-lg leading-relaxed text-diary-ink">
                        {entry.text}
                      </p>
                    </div>
                  </div>
                )
            )}
          </div>

          <div className="mt-9 text-center">
            <Link
              to="/100-things"
              className="universe-focus inline-flex items-center gap-2 rounded-sm bg-diary-wine px-6 py-3 text-sm font-medium text-diary-paper transition-colors hover:bg-[#5A262D]"
            >
              <span>Discover all 100 things</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        <div className="torn-divider my-6" aria-hidden="true" />

        {/* E. ANNIVERSARY ARCHIVE */}
        <section className="py-14 md:py-20">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-diary-mocha">
                Milestones
              </span>
              <h2 className="mt-2 font-diary text-4xl font-semibold text-diary-ink sm:text-5xl">
                Anniversary Archive
              </h2>
            </div>
            <Link
              to="/anniversaries"
              className="universe-focus font-diary text-lg font-semibold text-diary-wine hover:underline"
            >
              See archive →
            </Link>
          </div>

          <div className="mt-9 grid gap-7 md:grid-cols-2">
            {/* 3 Months — Original Preserved Treatment */}
            <Link
              to="/anniversaries/3-months"
              className="universe-focus group flex flex-col overflow-hidden rounded-sm border border-[#D99AA8]/60 bg-[#FFF8F0] shadow-md transition-transform duration-300 hover:-translate-y-1 sm:flex-row"
            >
              <div className="aspect-[4/3] w-full overflow-hidden sm:aspect-auto sm:w-44">
                <img
                  src={ARCHIVE_COVER_THREE_MONTH.src}
                  alt="Three month anniversary cover"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 text-[#783F50]">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#8D746B]">
                    Original Edition · {RELATIONSHIP_DATES.threeMonthDate}
                  </span>
                  <h3 className="mt-1.5 font-serif text-2xl font-bold">3 Months</h3>
                  <p className="mt-2 font-handwriting text-xl text-[#8D746B]">
                    Our first anniversary website, preserved just as it was made.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#783F50] group-hover:underline">
                  Revisit 3 months <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>

            {/* 4 Months — Vintage Film Diary Treatment */}
            <Link
              to="/anniversaries/4-months"
              className="universe-focus group flex flex-col overflow-hidden rounded-sm border border-diary-mocha/35 bg-diary-cream shadow-md transition-transform duration-300 hover:-translate-y-1 sm:flex-row"
            >
              <div className="aspect-[4/3] w-full overflow-hidden sm:aspect-auto sm:w-44">
                <img
                  src={ARCHIVE_COVER_FOUR_MONTH.src}
                  alt="Four month anniversary cover"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 text-diary-ink">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-diary-wine">
                    New Scrapbook · {RELATIONSHIP_DATES.fourMonthDate}
                  </span>
                  <h3 className="mt-1.5 font-diary text-3xl font-semibold">4 Months</h3>
                  <p className="mt-2 font-handwriting text-xl text-diary-mocha">
                    A Polaroid scrapbook gallery of frames and moments from month four.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-diary-wine group-hover:underline">
                  Open 4 months <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </div>
        </section>

        <div className="torn-divider my-6" aria-hidden="true" />

        {/* F. LETTER PREVIEW */}
        <section className="py-14 md:py-20">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-diary-mocha">
                Envelope
              </span>
              <h2 className="mt-2 font-diary text-4xl font-semibold text-diary-ink sm:text-5xl">
                A Letter
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-diary-mocha">
                One dedicated letter tucked inside our scrapbook for four months of us.
              </p>
            </div>
            <Link
              to="/letters"
              className="universe-focus inline-flex shrink-0 items-center gap-2 font-diary text-lg font-semibold text-diary-wine hover:underline"
            >
              <span>Open letter</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 max-w-xl">
            <Link
              to="/letters"
              className="universe-focus diary-note-card group relative flex flex-col justify-between rounded-sm p-7 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="diary-tape-sand absolute -top-2.5 left-8 h-4 w-20 -rotate-1 rounded-[1px]" />
              <div className="flex items-center justify-between">
                <span className="date-stamp inline-block px-2.5 py-0.5 text-[10px]">
                  {FOUR_MONTH_LETTER.dateLabel}
                </span>
                <Mail className="h-4 w-4 text-diary-wine/80" />
              </div>
              <h3 className="mt-4 font-diary text-3xl font-semibold text-diary-ink">
                {FOUR_MONTH_LETTER.title}
              </h3>
              <p className="mt-2 font-handwriting text-2xl text-diary-mocha">
                {FOUR_MONTH_LETTER.preview}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-diary-wine group-hover:underline">
                Read the letter <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </section>

        <div className="torn-divider my-6" aria-hidden="true" />

        {/* G. LITTLE EXTRAS */}
        <section className="py-14 md:py-20">
          <div className="mb-8 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-diary-wine" />
            <h2 className="font-diary text-4xl font-semibold text-diary-ink">Little Extras</h2>
          </div>
          <SurpriseNote />
        </section>

        {/* H. CLOSING SECTION */}
        <footer className="mt-10 border-t border-diary-sand/70 pt-16 pb-10 text-center">
          <p className="mx-auto max-w-xl font-diary text-3xl italic text-diary-ink sm:text-4xl">
            &ldquo;To more memories, more laughter, and more of us.&rdquo;
          </p>
          <p className="mt-4 font-handwriting text-2xl text-diary-mocha">
            Addy &amp; Shruti · since {RELATIONSHIP_DATES.startDate}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="universe-focus mt-8 inline-flex items-center gap-2 rounded-full border border-diary-sand bg-diary-cream px-5 py-2 text-xs uppercase tracking-[0.18em] text-diary-mocha transition-colors hover:border-diary-wine hover:text-diary-wine"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to top
          </button>
        </footer>
      </main>

      <PhotoLightbox
        photo={activePhoto}
        photos={collageLightboxItems}
        onClose={() => setActivePhoto(null)}
        onNavigate={(photo) => setActivePhoto(photo)}
      />
    </UniverseLayout>
  );
};
