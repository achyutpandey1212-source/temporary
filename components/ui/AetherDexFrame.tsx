'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const AetherDexFrame = ({ children }: { children: React.ReactNode }) => {
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scope.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.boot-item',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' }
      );
      gsap.fromTo('.screen', { filter: 'brightness(0.3)' }, { filter: 'brightness(1)', duration: 1.2 });
    }, scope);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={scope} className="mx-auto max-w-[1440px] p-4 md:p-6">
      <div className="glass neon relative overflow-hidden rounded-[24px] border border-red-500/40 p-4 md:p-6 screen scanlines">
        <div className="boot-item mb-4 flex items-center justify-between border-b border-cyan-400/30 pb-3">
          <h1 className="font-mono text-sm uppercase tracking-[0.3em] text-cyan-300">AetherDex :: Silph Co. Matrix</h1>
          <div className="h-3 w-3 animate-pulse rounded-full bg-red-500" />
        </div>
        {children}
      </div>
    </div>
  );
};
