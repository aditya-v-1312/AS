import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { UniverseLayout } from '../components/universe/UniverseLayout';
import { ProgressTracker } from '../components/things/ProgressTracker';
import { CategoryNavigation } from '../components/things/CategoryNavigation';
import { ThingCard } from '../components/things/ThingCard';
import {
  HUNDRED_THINGS,
  THING_CATEGORIES,
  HUNDRED_THINGS_FINAL_MESSAGE,
} from '../data/hundredThings';

const STORAGE_KEY = 'our-little-universe:100-things-opened';

function loadOpenedIds(): number[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((n): n is number => typeof n === 'number' && n >= 1 && n <= 100);
  } catch {
    return [];
  }
}

export const ThingsILovePage: React.FC = () => {
  const [openedIds, setOpenedIds] = useState<number[]>(() => loadOpenedIds());
  const [activeCategoryId, setActiveCategoryId] = useState<string>(THING_CATEGORIES[0].id);
  const [expandedIds, setExpandedIds] = useState<number[]>([]);
  const [showAllMode, setShowAllMode] = useState(false);

  // Track how many entries are currently revealed per category in progressive mode
  const [revealedCountByCat, setRevealedCountByCat] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    THING_CATEGORIES.forEach((cat) => {
      initial[cat.id] = 1;
    });
    return initial;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(openedIds));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [openedIds]);

  const activeCategory = useMemo(
    () => THING_CATEGORIES.find((c) => c.id === activeCategoryId) || THING_CATEGORIES[0],
    [activeCategoryId]
  );

  const entriesByCategory = useMemo(() => {
    const map: Record<string, typeof HUNDRED_THINGS> = {};
    THING_CATEGORIES.forEach((cat) => {
      map[cat.id] = HUNDRED_THINGS.filter((e) => e.categoryId === cat.id);
    });
    return map;
  }, []);

  const currentEntries = entriesByCategory[activeCategoryId] || [];
  const revealedLimit = showAllMode
    ? currentEntries.length
    : Math.max(1, revealedCountByCat[activeCategoryId] || 1);
  const visibleEntries = showAllMode ? HUNDRED_THINGS : currentEntries.slice(0, revealedLimit);
  const hasMoreInCategory = !showAllMode && revealedLimit < currentEntries.length;

  const markOpened = (id: number) => {
    setOpenedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleToggleOpenCard = (id: number) => {
    setExpandedIds((prev) => {
      const isAlreadyExpanded = prev.includes(id);
      if (!isAlreadyExpanded) {
        markOpened(id);
        return [...prev, id];
      }
      return prev.filter((item) => item !== id);
    });
  };

  const handleToggleDiscovered = (id: number) => {
    setOpenedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleRevealNext = () => {
    setRevealedCountByCat((prev) => ({
      ...prev,
      [activeCategoryId]: Math.min(currentEntries.length, (prev[activeCategoryId] || 1) + 1),
    }));
  };

  const handleToggleShowAll = () => {
    setShowAllMode((prev) => {
      const next = !prev;
      if (next) {
        // Keep cards easy to browse — unfold nothing automatically unless clicked
        setExpandedIds((exp) => exp);
      }
      return next;
    });
  };

  const handleResetConfirmed = () => {
    setOpenedIds([]);
    setExpandedIds([]);
    const resetRevealed: Record<string, number> = {};
    THING_CATEGORIES.forEach((cat) => {
      resetRevealed[cat.id] = 1;
    });
    setRevealedCountByCat(resetRevealed);
    setShowAllMode(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const getCounts = (catId: string) => {
    const items = entriesByCategory[catId] || [];
    const opened = items.filter((i) => openedIds.includes(i.id)).length;
    return { total: items.length, opened };
  };

  const currentCatIndex = THING_CATEGORIES.findIndex((c) => c.id === activeCategoryId);
  const nextCategory =
    currentCatIndex >= 0 && currentCatIndex < THING_CATEGORIES.length - 1
      ? THING_CATEGORIES[currentCatIndex + 1]
      : null;

  return (
    <UniverseLayout>
      <main className="mx-auto max-w-4xl px-4 pb-24 pt-12 sm:px-6 md:pt-16">
        {/* Header */}
        <header className="text-center">
          <span className="date-stamp inline-block px-3 py-1 text-[10px] font-medium -rotate-1">
            7 Chapters · 100 Notes
          </span>
          <h1 className="mt-4 font-diary text-5xl font-semibold leading-tight text-diary-ink sm:text-6xl">
            100 Things I Love About You
          </h1>
          <p className="mx-auto mt-3 max-w-xl font-handwriting text-2xl text-diary-mocha sm:text-3xl">
            &ldquo;A hundred little reasons, and somehow still not enough.&rdquo;
          </p>
        </header>

        {/* Progress Tracker */}
        <section className="mt-10" aria-label="Reading progress">
          <ProgressTracker
            total={HUNDRED_THINGS.length}
            openedCount={openedIds.length}
            showAllMode={showAllMode}
            onToggleShowAll={handleToggleShowAll}
            onResetConfirmed={handleResetConfirmed}
          />
        </section>

        {/* Category Navigation */}
        {!showAllMode && (
          <section className="mt-9" aria-label="Choose a category">
            <p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-diary-mocha">
              Browse by chapter
            </p>
            <CategoryNavigation
              categories={THING_CATEGORIES}
              activeCategoryId={activeCategoryId}
              onSelect={(id) => {
                setActiveCategoryId(id);
                setShowAllMode(false);
              }}
              getCounts={getCounts}
            />
          </section>
        )}

        {/* Active Category Section or Full Revisit Mode */}
        {!showAllMode ? (
          <section className="mt-10">
            <div className="mb-6 border-b border-diary-sand/70 pb-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[11px] uppercase tracking-[0.2em] text-diary-wine">
                  Category {activeCategory.number} of {THING_CATEGORIES.length}
                </span>
                <span className="text-xs text-diary-mocha">
                  {currentEntries.length} entries
                </span>
              </div>
              <h2 className="mt-1 font-diary text-3xl font-semibold text-diary-ink sm:text-4xl">
                {activeCategory.title}
              </h2>
              {activeCategory.subtitle && (
                <p className="mt-1.5 font-handwriting text-2xl text-diary-mocha">
                  {activeCategory.subtitle}
                </p>
              )}
            </div>

            {/* Progressive Note Cards */}
            <div className="space-y-4">
              {visibleEntries.map((entry) => (
                <ThingCard
                  key={entry.id}
                  entry={entry}
                  isExpanded={expandedIds.includes(entry.id)}
                  isDiscovered={openedIds.includes(entry.id)}
                  onToggleOpen={handleToggleOpenCard}
                  onToggleDiscovered={handleToggleDiscovered}
                />
              ))}
            </div>

            {/* Progressive Reveal Controls */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
              {hasMoreInCategory ? (
                <button
                  type="button"
                  onClick={handleRevealNext}
                  className="universe-focus inline-flex items-center gap-2 rounded-sm bg-diary-wine px-5 py-2.5 text-sm font-medium text-diary-paper transition-colors hover:bg-[#5A262D]"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>
                    Reveal next note ({revealedLimit + 1} of {currentEntries.length})
                  </span>
                </button>
              ) : (
                <span className="font-handwriting text-2xl text-diary-mocha">
                  All {currentEntries.length} notes in this chapter are on the desk.
                </span>
              )}

              {hasMoreInCategory && (
                <button
                  type="button"
                  onClick={() =>
                    setRevealedCountByCat((prev) => ({
                      ...prev,
                      [activeCategoryId]: currentEntries.length,
                    }))
                  }
                  className="universe-focus rounded-sm border border-diary-sand bg-diary-cream px-4 py-2 text-xs text-diary-mocha transition-colors hover:border-diary-wine hover:text-diary-wine"
                >
                  Lay out all {currentEntries.length} in this chapter
                </button>
              )}

              {!hasMoreInCategory && nextCategory && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategoryId(nextCategory.id);
                    window.scrollTo({ top: 220, behavior: 'smooth' });
                  }}
                  className="universe-focus inline-flex items-center gap-2 rounded-sm border border-diary-wine/50 bg-diary-cream px-4 py-2 text-sm font-medium text-diary-wine transition-colors hover:bg-diary-wine hover:text-diary-paper"
                >
                  <span>Next: {nextCategory.title}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </section>
        ) : (
          /* Revisit All 100 Entries Mode (grouped by category) */
          <section className="mt-12 space-y-14">
            {THING_CATEGORIES.map((cat) => {
              const catItems = entriesByCategory[cat.id] || [];
              return (
                <div key={cat.id}>
                  <div className="mb-5 border-b border-diary-sand/70 pb-3">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-diary-wine">
                      Category {cat.number} · {catItems.length} entries
                    </span>
                    <h2 className="mt-1 font-diary text-3xl font-semibold text-diary-ink">
                      {cat.title}
                    </h2>
                    {cat.subtitle && (
                      <p className="mt-1 font-handwriting text-xl text-diary-mocha">
                        {cat.subtitle}
                      </p>
                    )}
                  </div>
                  <div className="space-y-3.5">
                    {catItems.map((entry) => (
                      <ThingCard
                        key={entry.id}
                        entry={entry}
                        isExpanded={expandedIds.includes(entry.id)}
                        isDiscovered={openedIds.includes(entry.id)}
                        onToggleOpen={handleToggleOpenCard}
                        onToggleDiscovered={handleToggleDiscovered}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </section>
        )}

        {/* Final Message */}
        <section className="mt-16 border-t border-diary-sand/70 pt-12 text-center">
          <div className="diary-note-card mx-auto max-w-2xl rounded-sm p-8 sm:p-10">
            <span className="font-handwriting text-2xl text-diary-wine">— 100 —</span>
            <p className="mt-4 font-diary text-2xl italic leading-relaxed text-diary-ink sm:text-[26px]">
              &ldquo;{HUNDRED_THINGS_FINAL_MESSAGE}&rdquo;
            </p>
          </div>
        </section>
      </main>
    </UniverseLayout>
  );
};
