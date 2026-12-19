import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MailOpen, X } from 'lucide-react';
import { LetterItem } from '../../data/universeContent';

interface LetterCardProps {
  letter: LetterItem;
  defaultOpen?: boolean;
  accentLabel?: string;
}

export const LetterCard: React.FC<LetterCardProps> = ({
  letter,
  defaultOpen = false,
  accentLabel,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.button
            key="closed"
            type="button"
            onClick={() => setIsOpen(true)}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="universe-focus diary-note-card group relative flex w-full flex-col items-start rounded-sm p-6 text-left transition-transform duration-200 hover:-translate-y-0.5 sm:p-7"
          >
            <div className="diary-tape-sand absolute -top-2.5 left-8 h-4 w-20 -rotate-1 rounded-[1px]" />
            <div className="flex w-full items-center justify-between gap-3">
              <span className="date-stamp inline-block px-2.5 py-0.5 text-[10px]">
                {accentLabel || letter.label}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-diary-sand bg-diary-paper text-diary-wine transition-colors group-hover:border-diary-wine group-hover:bg-diary-wine group-hover:text-diary-paper">
                <Mail className="h-4 w-4" />
              </span>
            </div>

            <h3 className="mt-4 font-diary text-2xl font-semibold text-diary-ink sm:text-[26px]">
              {letter.title}
            </h3>
            <p className="mt-2 font-handwriting text-xl text-diary-mocha leading-snug">
              {letter.preview}
            </p>
            <div className="mt-5 flex w-full items-center justify-between border-t border-diary-sand/50 pt-3 text-xs text-diary-mocha">
              <span>{letter.dateLabel}</span>
              <span className="font-medium text-diary-wine group-hover:underline">
                Open envelope →
              </span>
            </div>
          </motion.button>
        ) : (
          <motion.article
            key="open"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="diary-note-card relative rounded-sm bg-[#FBF8F2] p-7 sm:p-10"
          >
            <div className="diary-tape-blush absolute -top-2.5 left-10 h-4 w-24 rotate-1 rounded-[1px]" />

            <div className="flex items-start justify-between gap-4 border-b border-diary-sand/60 pb-4">
              <div>
                <div className="flex items-center gap-2 text-diary-mocha">
                  <MailOpen className="h-4 w-4 text-diary-wine" />
                  <span className="text-[11px] uppercase tracking-[0.18em]">
                    {letter.dateLabel}
                  </span>
                </div>
                <h3 className="mt-1 font-diary text-3xl font-semibold text-diary-ink">
                  {letter.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Fold letter back"
                className="universe-focus rounded-full border border-diary-sand p-1.5 text-diary-mocha transition-colors hover:border-diary-wine hover:text-diary-wine"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-4 font-diary text-xl leading-relaxed text-diary-ink">
              <p className="text-2xl font-semibold text-diary-wine">{letter.salutation}</p>
              {letter.paragraphs.map((para, idx) => {
                const styleClass =
                  para.style === 'bold'
                    ? 'font-semibold text-diary-ink'
                    : para.style === 'italic'
                      ? 'italic text-diary-mocha'
                      : para.style === 'highlight'
                        ? 'font-semibold text-diary-wine'
                        : 'text-diary-ink';
                return (
                  <p key={idx} className={styleClass}>
                    {para.text}
                  </p>
                );
              })}
            </div>

            <div className="mt-8 flex items-end justify-between border-t border-diary-sand/50 pt-4">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="universe-focus text-xs uppercase tracking-[0.16em] text-diary-mocha hover:text-diary-wine"
              >
                Fold &amp; keep closed
              </button>
              <div className="text-right">
                <p className="font-diary text-base italic text-diary-mocha">
                  {letter.signOffLabel}
                </p>
                <p className="font-handwriting text-3xl font-semibold text-diary-ink leading-tight">
                  {letter.signOff}
                </p>
              </div>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  );
};
