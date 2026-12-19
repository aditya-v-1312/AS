import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';
import { ThingEntry } from '../../data/hundredThings';

interface ThingCardProps {
  entry: ThingEntry;
  isExpanded: boolean;
  isDiscovered: boolean;
  onToggleOpen: (id: number) => void;
  onToggleDiscovered: (id: number) => void;
}

export const ThingCard: React.FC<ThingCardProps> = ({
  entry,
  isExpanded,
  isDiscovered,
  onToggleOpen,
  onToggleDiscovered,
}) => {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`diary-note-card relative rounded-sm transition-all duration-300 ${
        isExpanded ? 'rotate-0 border-diary-mocha/35 bg-[#FBF8F2]' : `${entry.rotation} hover:rotate-0`
      }`}
    >
      {/* Subtle tape accent on top */}
      <div
        aria-hidden="true"
        className={`absolute -top-2 left-1/2 h-3.5 w-14 -translate-x-1/2 rounded-[1px] ${
          isDiscovered ? 'diary-tape-wine' : 'diary-tape-sand'
        }`}
      />

      <button
        type="button"
        onClick={() => onToggleOpen(entry.id)}
        aria-expanded={isExpanded}
        className="universe-focus flex w-full items-center justify-between gap-3 px-5 py-4 text-left sm:px-6"
      >
        <div className="flex items-baseline gap-3">
          <span className="font-handwriting text-2xl font-medium text-diary-wine tabular-nums">
            {entry.label}
          </span>
          <span className="text-sm text-diary-mocha">
            {isExpanded
              ? 'Opened note'
              : isDiscovered
                ? 'Discovered — tap to read again'
                : 'Sealed note — tap to unfold'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {isDiscovered && (
            <span
              className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-diary-wine/12 text-diary-wine"
              title="Discovered"
            >
              <Check className="h-3.5 w-3.5" />
            </span>
          )}
          <ChevronDown
            className={`h-4 w-4 text-diary-mocha transition-transform duration-200 ${
              isExpanded ? 'rotate-180 text-diary-wine' : ''
            }`}
          />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            key="body"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="border-t border-diary-sand/55 px-5 pb-5 pt-4 sm:px-6">
              <p className="font-diary text-2xl leading-relaxed text-diary-ink sm:text-[25px]">
                {entry.text}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-2">
                <span className="font-handwriting text-lg text-diary-mocha">
                  note no. {entry.label} of 100
                </span>

                <button
                  type="button"
                  onClick={() => onToggleDiscovered(entry.id)}
                  className={`universe-focus inline-flex items-center gap-1.5 rounded-sm border px-3 py-1 text-xs transition-colors ${
                    isDiscovered
                      ? 'border-diary-wine/40 bg-diary-wine/10 text-diary-wine font-medium'
                      : 'border-diary-sand bg-diary-paper text-diary-mocha hover:border-diary-wine hover:text-diary-wine'
                  }`}
                >
                  <Check className="h-3 w-3" />
                  {isDiscovered ? 'Marked as discovered' : 'Mark as read'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
};
