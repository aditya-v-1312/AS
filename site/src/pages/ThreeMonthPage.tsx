import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ALL_PHOTOS } from '../data/memories';
import { PhotoMemory } from '../types';
import { LoadingScreen } from '../components/LoadingScreen';
import { HeartCursor } from '../components/HeartCursor';
import { BackToTop } from '../components/BackToTop';
import { Lightbox } from '../components/Lightbox';
import { HeroSection } from '../sections/HeroSection';
import { StorySection } from '../sections/StorySection';
import { GallerySection } from '../sections/GallerySection';
import { LetterSection } from '../sections/LetterSection';
import { LittleThingsSection } from '../sections/LittleThingsSection';
import { EnvelopeSection } from '../sections/EnvelopeSection';
import { ForeverSection } from '../sections/ForeverSection';

/**
 * Preserved original 3-month anniversary website.
 * Renders the untouched original components, layout, styling, content,
 * gallery, and relationship counter (audio player removed).
 */
export const ThreeMonthPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activePhoto, setActivePhoto] = useState<PhotoMemory | null>(null);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'For Shruti, With Love ❤️';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const handleOpenSurprise = () => {
    const storyElem = document.getElementById('our-story');
    if (storyElem) {
      storyElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePhotoSrcClick = (src: string) => {
    const found = ALL_PHOTOS.find((p) => p.src === src);
    if (found) {
      setActivePhoto(found);
    } else {
      setActivePhoto({
        id: 'lightbox-temp',
        src,
        title: 'Us ♡',
        caption: 'A precious moment of us',
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-paper font-sans text-[#783F50] selection:bg-[#F6DDE3] selection:text-[#783F50]">
      {/* Unobtrusive return tag to navigate back to the archive */}
      <Link
        to="/anniversaries"
        aria-label="Back to Anniversary Archive"
        className="fixed left-4 top-4 z-40 inline-flex items-center gap-1.5 rounded-full border border-[#D99AA8]/50 bg-white/85 px-3 py-1.5 text-xs font-serif text-[#783F50] shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Archive</span>
      </Link>

      {/* 1. Loading Screen */}
      {isLoading && <LoadingScreen onLoaded={() => setIsLoading(false)} />}

      {/* 2. Delicate Heart Cursor on Desktop */}
      <HeartCursor />

      {/* 3. Back To Top Button */}
      <BackToTop />

      {/* 4. Main Sections */}
      <main className="relative z-10">
        <HeroSection onOpenSurprise={handleOpenSurprise} />
        <StorySection onPhotoClick={handlePhotoSrcClick} />
        <GallerySection
          photos={ALL_PHOTOS}
          onPhotoClick={(photo) => setActivePhoto(photo)}
        />
        <LetterSection onPhotoClick={handlePhotoSrcClick} />
        <LittleThingsSection onPhotoClick={handlePhotoSrcClick} />
        <EnvelopeSection />
        <ForeverSection onPhotoClick={handlePhotoSrcClick} />
      </main>

      {/* 5. Interactive Lightbox Modal */}
      <Lightbox
        photo={activePhoto}
        photos={ALL_PHOTOS}
        onClose={() => setActivePhoto(null)}
        onNavigate={(photo) => setActivePhoto(photo)}
      />
    </div>
  );
};
