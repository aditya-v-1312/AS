import React, { useState } from 'react';
import { RotateCcw, BookOpen } from 'lucide-react';

interface ProgressTrackerProps {
  total: number;
  openedCount: number;
  showAllMode: boolean;
  onToggleShowAll: () => void;
  onResetConfirmed: () => void;
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({
  total,
  openedCount,
  showAllMode,
  onToggleShowAll,
  onResetConfirmed,
}) => {
  const [confirmingReset, setConfirmingReset] = useState(false);
  const remaining = Math.max(0, total - openedCount);
  const percent = total > 0 ? Math.round((openedCount / total) * 100) : 0;

  return (
    <div className="diary-note-card relative rounded-sm p-5 sm:p-6">
      <div className="diary-tape-sand absolute -top-2.5 left-8 h-4 w-20 -rotate-1 rounded-[1px]" />

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-handwriting text-3xl leading-tight text-diary-wine sm:text-[34px]">
            {openedCount} / {total} little things discovered
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-diary-mocha">
            <span>Total: {total}</span>
            <span>Opened: {openedCount}</span>
            <span>Remaining: {remaining}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleShowAll}
            className={`universe-focus inline-flex items-center gap-1.5 rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors ${
              showAllMode
                ? 'border-diary-wine bg-diary-wine text-diary-paper'
                : 'border-diary-sand bg-diary-paper text-diary-ink hover:border-diary-wine hover:text-diary-wine'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            {showAllMode ? 'Progressive view' : 'Revisit all entries'}
          </button>

          {!confirmingReset ? (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              disabled={openedCount === 0}
              className="universe-focus inline-flex items-center gap-1.5 rounded-sm border border-diary-sand bg-diary-cream px-3.5 py-2 text-xs text-diary-mocha transition-colors hover:border-diary-wine hover:text-diary-wine disabled:cursor-not-allowed disabled:opacity-45"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset progress
            </button>
          ) : (
            <div className="flex items-center gap-2 rounded-sm border border-diary-wine/40 bg-diary-paper px-3 py-1.5 text-xs">
              <span className="text-diary-ink">Reset all {openedCount}?</span>
              <button
                type="button"
                onClick={() => {
                  onResetConfirmed();
                  setConfirmingReset(false);
                }}
                className="universe-focus font-semibold text-diary-wine hover:underline"
              >
                Yes, reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="universe-focus text-diary-mocha hover:text-diary-ink"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Handwritten-style progress bar */}
      <div className="mt-5">
        <div
          role="progressbar"
          aria-valuenow={openedCount}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-label="100 things discovered progress"
          className="relative h-2.5 w-full overflow-hidden rounded-full border border-diary-mocha/20 bg-diary-paper"
        >
          <div
            className="h-full rounded-full bg-diary-wine transition-all duration-500 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>
        <div className="mt-1.5 flex items-center justify-between text-[11px] uppercase tracking-[0.15em] text-diary-mocha/80">
          <span>Start</span>
          <span>{percent}% read</span>
          <span>100</span>
        </div>
      </div>
    </div>
  );
};
