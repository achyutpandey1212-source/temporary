'use client';

import Link from 'next/link';
import { ArrowLeft, RefreshCcw, Volume2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { AetherDexFrame } from '@/components/ui/AetherDexFrame';
import { StatRadarChart } from '@/components/ui/StatRadarChart';
import { usePokemonDetail } from '@/hooks/usePokemonData';
import { usePokedexVoice } from '@/hooks/usePokedexVoice';
import { formatDexId, TYPE_COLORS } from '@/lib/pokemon';
import { useDexStore } from '@/store/useDexStore';

export default function PokemonDetailPage({ params }: { params: { id: string } }) {
  const { data, isLoading } = usePokemonDetail(params.id);
  const { shiny, toggleShiny, volume, setVolume } = useDexStore();
  const { speak, isSupported } = usePokedexVoice(data?.flavorText ?? '');

  if (isLoading || !data) {
    return (
      <main className="min-h-screen p-4 md:p-8">
        <AetherDexFrame>
          <p className="font-mono text-cyan-300">Syncing classified Pokémon profile...</p>
        </AetherDexFrame>
      </main>
    );
  }

  const primary = TYPE_COLORS[data.types[0]] ?? '#00F2FF';

  return (
    <main className="min-h-screen p-4 md:p-8">
      <AetherDexFrame>
        <Link href="/" className="boot-item mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
          <ArrowLeft size={14} /> Back to Grid
        </Link>

        <motion.section
          layoutId={`pokemon-${data.id}`}
          className="rounded-[24px] border p-4 md:p-6"
          style={{ borderColor: `${primary}77`, background: `linear-gradient(160deg, ${primary}33, rgba(0,0,0,0.3))` }}
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-xs tracking-[0.25em] text-cyan-300">{formatDexId(data.id)}</p>
              <h1 className="font-[var(--font-orbitron)] text-3xl font-black capitalize">{data.name}</h1>
              <div className="mt-2 flex gap-2">
                {data.types.map((type) => (
                  <span key={type} className="rounded px-2 py-1 text-xs uppercase" style={{ backgroundColor: TYPE_COLORS[type] }}>
                    {type}
                  </span>
                ))}
              </div>
            </div>
            <button onClick={toggleShiny} className="rounded-lg border border-yellow-400/50 bg-yellow-300/10 px-3 py-2 text-xs uppercase tracking-widest">
              {shiny ? 'Default View' : 'Shiny Toggle'}
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="glass rounded-2xl p-4">
              <img
                src={shiny ? data.sprites.artworkShiny ?? data.sprites.shiny : data.sprites.artwork ?? data.sprites.default}
                alt={data.name}
                className="mx-auto h-64 w-64 object-contain"
              />
              <p className="mt-3 text-sm leading-relaxed text-slate-100">{data.flavorText}</p>
              <div className="mt-4 rounded-lg border border-cyan-400/20 bg-black/20 p-3">
                <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">Evolution Chain</p>
                <div className="flex flex-wrap items-center gap-2 text-sm capitalize">
                  {data.evolutions.map((name, index) => (
                    <span key={name}>
                      {name}
                      {index < data.evolutions.length - 1 ? ' → ' : ''}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button onClick={speak} className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/40 px-3 py-2 text-xs uppercase tracking-wider">
                  <RefreshCcw size={14} /> Replay Voice
                </button>
                <label className="inline-flex items-center gap-2 text-xs uppercase tracking-wider">
                  <Volume2 size={14} />
                  <input type="range" min={0} max={1} step={0.1} value={volume} onChange={(e) => setVolume(Number(e.target.value))} />
                </label>
                <span className="text-xs text-cyan-200/70">{isSupported ? 'Vox Engine online' : 'Vox unavailable'}</span>
              </div>
            </div>

            <div className="glass rounded-2xl p-4">
              <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">Combat Signature (Radar)</h2>
              <StatRadarChart stats={data.stats} />
              <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
                {data.stats.map((stat) => (
                  <li key={stat.label} className="flex justify-between rounded bg-black/20 px-2 py-1">
                    <span>{stat.label}</span>
                    <strong>{stat.value}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>
      </AetherDexFrame>
    </main>
  );
}
