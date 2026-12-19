import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';
import { DustParticles } from '../components/universe/DustParticles';

export const EnvelopeIntroPage: React.FC = () => {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'opened'>('sealed');
  const navigate = useNavigate();

  const handleOpenEnvelope = () => {
    if (stage !== 'sealed') return;
    setStage('opening');
    window.setTimeout(() => {
      setStage('opened');
    }, 650);
  };

  const handleEnter = () => {
    navigate('/home');
  };

  return (
    <div className="universe-theme universe-paper-bg film-grain relative flex min-h-screen flex-col items-center justify-center overflow-x-clip px-4 py-12">
      <DustParticles />

      {/* Subtle corner archive mark */}
      <div className="pointer-events-none fixed left-5 top-5 z-20 hidden sm:block">
        <span className="date-stamp inline-block px-3 py-1 text-[10px] font-medium -rotate-2">
          Est. 19 Aug 2026
        </span>
      </div>

      <div className="relative z-20 flex w-full max-w-xl flex-col items-center text-center">
        {/* Handwritten Label */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-handwriting text-3xl text-diary-mocha sm:text-4xl"
        >
          A little something for you
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.78 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-1 mb-10 text-xs uppercase tracking-[0.22em] text-diary-mocha"
        >
          Addy &amp; Shruti
        </motion.p>

        <AnimatePresence mode="wait">
          {stage !== 'opened' ? (
            <motion.div
              key="envelope-shell"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18, scale: 0.96 }}
              transition={{ duration: 0.45 }}
              className="flex w-full flex-col items-center"
            >
              {/* Interactive Vintage Envelope */}
              <div
                style={{ perspective: '1200px' }}
                className="relative mx-auto w-full max-w-[360px] sm:max-w-[420px]"
              >
                <button
                  type="button"
                  onClick={handleOpenEnvelope}
                  aria-label="Open the envelope"
                  className="universe-focus group relative block aspect-[16/10] w-full cursor-pointer rounded-sm text-left transition-transform duration-300 hover:-translate-y-1"
                >
                  {/* Envelope Back Body */}
                  <div className="absolute inset-0 rounded-sm border border-diary-mocha/25 bg-[#EADFCE] shadow-[0_18px_40px_-14px_rgba(40,34,31,0.3)]" />

                  {/* Peek of Letter Rising Inside */}
                  <motion.div
                    initial={false}
                    animate={{
                      y: stage === 'opening' ? -46 : 0,
                      opacity: stage === 'opening' ? 1 : 0.85,
                    }}
                    transition={{ duration: 0.6, ease: 'easeOut', delay: 0.18 }}
                    className="absolute inset-x-5 top-4 bottom-4 rounded-[2px] border border-diary-sand bg-diary-cream shadow-sm"
                  >
                    <div className="flex h-full flex-col items-center justify-center px-4 text-center">
                      <span className="font-handwriting text-xl text-diary-mocha">
                        Hey, you...
                      </span>
                    </div>
                  </motion.div>

                  {/* Envelope Side & Bottom Flaps (SVG for crisp vintage geometry) */}
                  <svg
                    viewBox="0 0 420 262"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    {/* Left flap */}
                    <polygon points="0,0 210,145 0,262" fill="#EDE3D3" stroke="#CBB79B" strokeWidth="0.8" />
                    {/* Right flap */}
                    <polygon points="420,0 210,145 420,262" fill="#E9DEC9" stroke="#CBB79B" strokeWidth="0.8" />
                    {/* Bottom flap */}
                    <polygon points="0,262 210,126 420,262" fill="#F2E8D8" stroke="#CBB79B" strokeWidth="1" />
                  </svg>

                  {/* Small vintage postage stamp */}
                  <div className="pointer-events-none absolute bottom-4 right-5 hidden h-11 w-9 flex-col items-center justify-center border border-dashed border-diary-mocha/40 bg-diary-cream/65 text-[7px] uppercase tracking-wider text-diary-mocha sm:flex rotate-3">
                    <span>19 Aug</span>
                    <span className="font-semibold">2026</span>
                  </div>

                  {/* Top Animated Flap */}
                  <motion.div
                    initial={false}
                    animate={{ rotateX: stage === 'opening' ? -170 : 0 }}
                    transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                    style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
                    className="pointer-events-none absolute inset-x-0 top-0 h-[56%] z-10"
                  >
                    <svg
                      viewBox="0 0 420 148"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="h-full w-full drop-shadow-[0_3px_4px_rgba(40,34,31,0.12)]"
                    >
                      <polygon
                        points="0,0 420,0 210,144"
                        fill="#EFE5D5"
                        stroke="#CBB79B"
                        strokeWidth="1"
                      />
                    </svg>
                  </motion.div>

                  {/* Wax Seal with subtle heart */}
                  <motion.div
                    initial={false}
                    animate={{
                      scale: stage === 'opening' ? 0.6 : 1,
                      opacity: stage === 'opening' ? 0 : 1,
                      rotate: stage === 'opening' ? -18 : 0,
                    }}
                    transition={{ duration: 0.35 }}
                    className="absolute left-1/2 top-[53%] z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#532329] bg-diary-wine text-diary-paper shadow-[0_6px_16px_rgba(40,34,31,0.35),inset_0_2px_4px_rgba(255,255,255,0.18)] transition-transform duration-200 group-hover:scale-105"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-diary-sand/40">
                      <Heart className="h-5 w-5 fill-diary-sand/90 text-diary-sand/90" />
                    </div>
                  </motion.div>
                </button>
              </div>

              {/* Invitation Text */}
              <div className="mt-8 flex flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={handleOpenEnvelope}
                  className="universe-focus rounded-full border border-diary-sand bg-diary-cream/85 px-5 py-2 text-xs uppercase tracking-[0.18em] text-diary-mocha transition-colors hover:border-diary-wine hover:text-diary-wine"
                >
                  {stage === 'opening' ? 'Opening...' : 'Click the seal to open'}
                </button>
              </div>
            </motion.div>
          ) : (
            /* Revealed Welcome Card */
            <motion.div
              key="welcome-letter"
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="diary-note-card relative w-full max-w-md rounded-sm px-7 py-9 text-left sm:px-10 sm:py-11"
            >
              {/* Decorative top tape */}
              <div className="diary-tape-sand absolute -top-2.5 left-1/2 h-5 w-24 -translate-x-1/2 -rotate-1 rounded-[1px]" />

              <div className="mb-5 flex items-center justify-between border-b border-diary-sand/60 pb-3">
                <span className="font-handwriting text-xl text-diary-mocha">
                  For Shruti
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-diary-mocha/80">
                  19 Aug 2026
                </span>
              </div>

              <div className="space-y-4 font-diary text-xl leading-relaxed text-diary-ink sm:text-[22px]">
                <p className="font-semibold text-diary-wine">Hey, you.</p>
                <p>
                  I made a little place for us.
                  <br />
                  For the memories, the little things, the moments,
                  <br />
                  and everything that makes this ours.
                </p>
                <p className="pt-1 font-medium italic text-diary-mocha">
                  Welcome to our little universe.
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between pt-2">
                <span className="font-handwriting text-2xl text-diary-mocha">— Addy</span>
                <button
                  type="button"
                  onClick={handleEnter}
                  className="universe-focus group inline-flex items-center gap-2 rounded-sm bg-diary-wine px-6 py-2.5 text-sm font-medium tracking-wide text-diary-paper shadow-sm transition-all hover:bg-[#5A262D]"
                >
                  <span>Enter</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
