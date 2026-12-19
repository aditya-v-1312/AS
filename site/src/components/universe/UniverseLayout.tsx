import React from 'react';
import { ScrapbookNavigation } from './ScrapbookNavigation';
import { DustParticles } from './DustParticles';

interface UniverseLayoutProps {
  children: React.ReactNode;
  showNav?: boolean;
  showDust?: boolean;
  className?: string;
}

export const UniverseLayout: React.FC<UniverseLayoutProps> = ({
  children,
  showNav = true,
  showDust = true,
  className = '',
}) => {
  return (
    <div className={`universe-theme universe-paper-bg film-grain min-h-screen overflow-x-clip ${className}`}>
      {showDust && <DustParticles />}
      {showNav && <ScrapbookNavigation />}
      <div className="relative z-20">{children}</div>
    </div>
  );
};
