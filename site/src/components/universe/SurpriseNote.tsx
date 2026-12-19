import React, { useState } from 'react';
import { Shuffle, Eye, EyeOff, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SURPRISE_NOTES } from '../../data/universeContent';

export const SurpriseNote: React.FC = () => {
  const [noteIndex, setNoteIndex] = useState(0);
  const [secretOpen, setSecretOpen] = useState(false);

  const handleRandomNote = () => {
    if (SURPRISE_NOTES.length <= 1) return;
    let next = noteIndex;
    while (next === noteIndex) {
      next = Math.floor(Math.random() * SURPRISE_NOTES.length);
    }
    setNoteIndex(next);
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* 1. Random Love Note */}
      <div className="diary-note-card relative flex flex-col justify-between rounded-sm p-6 sm:p-7">
        <div className="diary-tape-sand absolute -top-2.5 left-6 h-4 w-16 -rotate-2 rounded-[1px]" />
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-diary-mocha">
            Little Extra 01
          </span>
          <h3 className="mt-1 font-diary text-2xl font-semibold text-diary-ink sm:text-[26px]">
            Pick a random note
          </h3>
          <div className="mt-4 min-h-[88px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={noteIndex}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="font-handwriting text-2xl leading-snug text-diary-wine sm:text-[26px]"
              >
                &ldquo;{SURPRISE_NOTES[noteIndex]}&rdquo;
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <button
          type="button"
          onClick={handleRandomNote}
          className="universe-focus mt-5 inline-flex w-fit items-center gap-2 rounded-sm border border-diary-sand bg-diary-paper px-3.5 py-2 text-xs font-medium text-diary-ink transition-colors hover:border-diary-wine hover:text-diary-wine"
        >
          <Shuffle className="h-3.5 w-3.5" />
          Another note
        </button>
      </div>

      {/* 2. Hidden Message Reveal */}
      <div className="diary-note-card relative flex flex-col justify-between rounded-sm p-6 sm:p-7">
        <div className="diary-tape-blush absolute -top-2.5 right-6 h-4 w-16 rotate-2 rounded-[1px]" />
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-diary-mocha">
            Little Extra 02
          </span>
          <h3 className="mt-1 font-diary text-2xl font-semibold text-diary-ink sm:text-[26px]">
            Tucked away
          </h3>

          <div className="mt-4 min-h-[88px] flex items-center">
            <AnimatePresence mode="wait">
              {secretOpen ? (
                <motion.div
                  key="revealed"
                  initial={{ opacity: 0, scaleY: 0.72, y: 8 }}
                  animate={{ opacity: 1, scaleY: 1, y: 0 }}
                  exit={{ opacity: 0, scaleY: 0.85, y: 4 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'top center' }}
                  className="w-full rounded-sm border border-[#D4B9A5] bg-[#FDF9F2] px-5 py-5 text-center shadow-[0_6px_18px_-8px_rgba(40,34,31,0.18)]"
                >
                  <Heart className="mx-auto mb-2 h-4 w-4 fill-red-600 text-red-600" aria-hidden="true" />
                  <p className="font-handwriting text-3xl font-semibold tracking-wide text-diary-wine sm:text-[34px] leading-tight">
                    I LOVE YOU MERI SHRU CHAI ❤️
                  </p>
                </motion.div>
              ) : (
                <motion.p
                  key="folded"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="w-full rounded-sm border border-dashed border-diary-sand bg-diary-paper/70 px-4 py-5 text-center font-handwriting text-2xl text-diary-mocha"
                >
                  Folded shut until you tap below.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSecretOpen((prev) => !prev)}
          className="universe-focus mt-5 inline-flex w-fit items-center gap-2 rounded-sm border border-diary-sand bg-diary-paper px-3.5 py-2 text-xs font-medium text-diary-ink transition-colors hover:border-diary-wine hover:text-diary-wine"
        >
          {secretOpen ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          {secretOpen ? 'Fold it back' : 'Reveal hidden message'}
        </button>
      </div>
    </div>
  );
};
