'use client';

import { motion } from 'framer-motion';

export const StatRadarChart = ({ stats }: { stats: Array<{ label: string; value: number }> }) => {
  const size = 220;
  const center = size / 2;
  const max = 180;
  const points = stats
    .map((stat, index) => {
      const angle = (Math.PI * 2 * index) / stats.length - Math.PI / 2;
      const radius = (stat.value / max) * (size / 2 - 30);
      return `${center + Math.cos(angle) * radius},${center + Math.sin(angle) * radius}`;
    })
    .join(' ');

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="mx-auto">
      <circle cx={center} cy={center} r={size / 2 - 30} fill="none" stroke="rgba(0,242,255,0.3)" />
      <motion.polygon
        points={points}
        fill="rgba(0,242,255,0.22)"
        stroke="rgba(0,242,255,0.85)"
        strokeWidth="2"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: '50% 50%' }}
      />
    </svg>
  );
};
