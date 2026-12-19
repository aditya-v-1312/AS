import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { EnvelopeIntroPage } from './pages/EnvelopeIntroPage';
import { HomePage } from './pages/HomePage';
import { OurStoryPage } from './pages/OurStoryPage';
import { MemoryWallPage } from './pages/MemoryWallPage';
import { ThingsILovePage } from './pages/ThingsILovePage';
import { LettersPage } from './pages/LettersPage';
import { AnniversaryArchivePage } from './pages/AnniversaryArchivePage';
import { ThreeMonthPage } from './pages/ThreeMonthPage';
import { FourMonthPage } from './pages/FourMonthPage';

const ScrollToTopOnRouteChange: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTopOnRouteChange />
        <Routes>
          <Route path="/" element={<EnvelopeIntroPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/our-story" element={<OurStoryPage />} />
          <Route path="/memory-wall" element={<MemoryWallPage />} />
          <Route path="/100-things" element={<ThingsILovePage />} />
          <Route path="/letters" element={<LettersPage />} />
          <Route path="/anniversaries" element={<AnniversaryArchivePage />} />
          <Route path="/anniversaries/3-months" element={<ThreeMonthPage />} />
          <Route path="/anniversaries/4-months" element={<FourMonthPage />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
};

export default App;
