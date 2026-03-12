'use client';

import Link from 'next/link';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { formatDexId, TYPE_COLORS } from '@/lib/pokemon';

type Props = {
  id: number;
  name: string;
  image: string;
  types?: string[];
};

export const HolographicPokemonCard = ({ id, name, image, types = [] }: Props) => {
  const x = useMotionValue(50);
  const y = useMotionValue(50);
  const glow = useMotionTemplate`radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.28), transparent 42%)`;
  const tint = TYPE_COLORS[types[0] ?? 'normal'];

  return (
    <Link href={`/pokemon/${id}`}>
      <motion.article
        className="grid-fade relative overflow-hidden rounded-2xl border border-white/10 bg-black/30 p-4"
        style={{ backgroundImage: glow }}
        whileHover={{ scale: 1.02, rotateX: 5, rotateY: -5 }}
        transition={{ type: 'spring', stiffness: 150, damping: 16 }}
        onMouseMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          x.set(((event.clientX - rect.left) / rect.width) * 100);
          y.set(((event.clientY - rect.top) / rect.height) * 100);
        }}
      >
        <div className="absolute inset-0 opacity-20" style={{ background: `linear-gradient(135deg, ${tint}, transparent)` }} />
        <div className="relative z-10">
          <p className="font-mono text-xs tracking-widest text-cyan-300">{formatDexId(id)}</p>
          <img src={image} alt={name} className="mx-auto h-24 w-24 object-contain" />
          <h3 className="font-semibold capitalize text-white">{name}</h3>
          <div className="mt-2 flex gap-2">
            {types.map((type) => (
              <span key={type} className="rounded px-2 py-1 text-[10px] uppercase" style={{ backgroundColor: TYPE_COLORS[type] }}>
                {type}
              </span>
            ))}
          </div>
        </div>
      </motion.article>
    </Link>
  );
};
