'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AetherDexFrame } from '@/components/ui/AetherDexFrame';
import { HolographicPokemonCard } from '@/components/ui/HolographicPokemonCard';
import { SearchMatrix } from '@/components/ui/SearchMatrix';
import { usePokemonList } from '@/hooks/usePokemonData';
import { useDexStore } from '@/store/useDexStore';

export default function HomePage() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } = usePokemonList();
  const [search, setSearch] = useState('');
  const sentinelRef = useRef<HTMLDivElement>(null);
  const { selectedTypes } = useDexStore();

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage) {
          fetchNextPage();
        }
      },
      { rootMargin: '250px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage]);

  const items = useMemo(() => data?.pages.flat() ?? [], [data]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return items.filter((pokemon) => {
      const matchSearch =
        !query || pokemon.name.includes(query) || String(pokemon.id).includes(query.replace('#', ''));
      const matchType = selectedTypes.length === 0 || selectedTypes.includes('normal');
      return matchSearch && matchType;
    });
  }, [items, search, selectedTypes]);

  return (
    <main className="min-h-screen p-4 md:p-8">
      <AetherDexFrame>
        <div className="boot-item mb-6">
          <h2 className="font-[var(--font-orbitron)] text-2xl font-black uppercase tracking-[0.1em] text-red-400 md:text-4xl">
            Project AetherDex
          </h2>
          <p className="mt-1 font-mono text-sm text-cyan-200/80">Scanning Global Pokémon Satellite Database...</p>
        </div>

        <SearchMatrix search={search} onSearch={setSearch} />

        {isLoading ? (
          <p className="font-mono text-cyan-300">Booting databanks...</p>
        ) : (
          <section className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
            {filtered.map((pokemon) => (
              <HolographicPokemonCard key={pokemon.id} id={pokemon.id} name={pokemon.name} image={pokemon.image} />
            ))}
          </section>
        )}

        <div ref={sentinelRef} className="h-10" />
        {isFetchingNextPage && <p className="font-mono text-xs text-cyan-300">Streaming additional entries...</p>}
      </AetherDexFrame>
    </main>
  );
}
