import React from 'react';
import { UniverseLayout } from '../components/universe/UniverseLayout';
import { LetterCard } from '../components/universe/LetterCard';
import { FOUR_MONTH_LETTER, RELATIONSHIP_DATES } from '../data/universeContent';

export const LettersPage: React.FC = () => {
  return (
    <UniverseLayout>
      <main className="mx-auto max-w-2xl px-4 pb-24 pt-12 sm:px-6 md:pt-16">
        <header className="text-center">
          <span className="date-stamp inline-block px-3 py-1 text-[10px] font-medium -rotate-1">
            {RELATIONSHIP_DATES.fourMonthDate}
          </span>
          <h1 className="mt-4 font-diary text-5xl font-semibold text-diary-ink sm:text-6xl">
            Letter
          </h1>
          <p className="mx-auto mt-3 max-w-lg font-handwriting text-2xl text-diary-mocha sm:text-3xl">
            One envelope, kept right here for four months of us.
          </p>
        </header>

        <section className="mt-12" aria-label="Four-month letter">
          <LetterCard
            letter={FOUR_MONTH_LETTER}
            accentLabel={RELATIONSHIP_DATES.fourMonthDate}
          />
        </section>
      </main>
    </UniverseLayout>
  );
};
