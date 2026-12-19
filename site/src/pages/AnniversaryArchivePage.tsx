import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { UniverseLayout } from '../components/universe/UniverseLayout';
import { ARCHIVE_COVER_THREE_MONTH, ARCHIVE_COVER_FOUR_MONTH } from '../data/universePhotos';
import { RELATIONSHIP_DATES } from '../data/universeContent';

export const AnniversaryArchivePage: React.FC = () => {
  return (
    <UniverseLayout>
      <main className="mx-auto max-w-5xl px-4 pb-24 pt-12 sm:px-6 md:pt-16">
        <header className="text-center">
          <span className="date-stamp inline-block px-3 py-1 text-[10px] font-medium rotate-1">
            Chapters in Time
          </span>
          <h1 className="mt-4 font-diary text-5xl font-semibold text-diary-ink sm:text-6xl">
            Anniversary Archive
          </h1>
          <p className="mx-auto mt-3 max-w-xl font-handwriting text-2xl text-diary-mocha sm:text-3xl">
            Each milestone kept as its own little chapter inside the scrapbook.
          </p>
        </header>

        <div className="mt-14 grid gap-9 md:grid-cols-2">
          {/* Chapter I — Preserved Original 3-Month Site */}
          <article className="group flex flex-col overflow-hidden rounded-sm border border-[#D99AA8]/65 bg-[#FFF8F0] shadow-[0_14px_34px_-12px_rgba(120,63,80,0.28)] transition-transform duration-300 hover:-translate-y-1">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6DDE3]/40">
              <img
                src={ARCHIVE_COVER_THREE_MONTH.src}
                alt="Three month anniversary chapter cover"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#783F50] shadow-sm">
                Chapter I · Preserved
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-7 text-[#783F50]">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#8D746B]">
                  {RELATIONSHIP_DATES.threeMonthDate}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold">3 Months</h2>
                <p className="mt-3 font-handwriting text-2xl text-[#8D746B]">
                  Our original 3-month anniversary website, preserved intact — every photo,
                  letter, animation, and counter just as it was built.
                </p>
              </div>

              <Link
                to="/anniversaries/3-months"
                className="universe-focus mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-[#783F50] px-5 py-2.5 text-sm font-medium text-[#FFF8F0] transition-colors hover:bg-[#613240]"
              >
                <span>Open 3-Month Site</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>

          {/* Chapter II — New 4-Month Experience */}
          <article className="group flex flex-col overflow-hidden rounded-sm border border-diary-mocha/35 bg-diary-cream shadow-[0_14px_34px_-12px_rgba(40,34,31,0.22)] transition-transform duration-300 hover:-translate-y-1">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-diary-paper">
              <img
                src={ARCHIVE_COVER_FOUR_MONTH.src}
                alt="Four month anniversary chapter cover"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 rounded-sm border border-diary-sand bg-diary-cream/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-diary-wine shadow-sm">
                Chapter II · New
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-7 text-diary-ink">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-diary-mocha">
                  {RELATIONSHIP_DATES.fourMonthDate}
                </p>
                <h2 className="mt-2 font-diary text-4xl font-semibold">4 Months</h2>
                <p className="mt-3 font-handwriting text-2xl text-diary-mocha">
                  A Polaroid scrapbook gallery dedicated to month four, complete with filters,
                  favourites, and lightbox notes.
                </p>
              </div>

              <Link
                to="/anniversaries/4-months"
                className="universe-focus mt-7 inline-flex w-fit items-center gap-2 rounded-sm bg-diary-wine px-5 py-2.5 text-sm font-medium text-diary-paper transition-colors hover:bg-[#5A262D]"
              >
                <span>Open 4-Month Gallery</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        </div>

        <p className="mt-14 text-center font-handwriting text-2xl text-diary-mocha">
          More chapters to be tucked in here as the months go by.
        </p>
      </main>
    </UniverseLayout>
  );
};
