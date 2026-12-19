import React from 'react';

const DUST_SPECKS = [
  { left: '8%', top: '18%', size: 3, delay: '0s', duration: '11s' },
  { left: '22%', top: '64%', size: 2, delay: '2s', duration: '13s' },
  { left: '38%', top: '28%', size: 2.5, delay: '4s', duration: '10s' },
  { left: '54%', top: '76%', size: 2, delay: '1s', duration: '14s' },
  { left: '68%', top: '22%', size: 3, delay: '3s', duration: '12s' },
  { left: '81%', top: '55%', size: 2, delay: '5s', duration: '11s' },
  { left: '92%', top: '34%', size: 2.5, delay: '2.5s', duration: '15s' },
];

export const DustParticles: React.FC = () => {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {DUST_SPECKS.map((speck, idx) => (
        <span
          key={idx}
          className="dust-particle absolute rounded-full bg-diary-mocha/35"
          style={{
            left: speck.left,
            top: speck.top,
            width: `${speck.size}px`,
            height: `${speck.size}px`,
            animationDelay: speck.delay,
            animationDuration: speck.duration,
          }}
        />
      ))}
    </div>
  );
};
