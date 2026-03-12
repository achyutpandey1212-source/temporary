'use client';

import { Search } from 'lucide-react';
import { TYPE_COLORS } from '@/lib/pokemon';
import { useDexStore } from '@/store/useDexStore';

const types = Object.keys(TYPE_COLORS);

export const SearchMatrix = ({ search, onSearch }: { search: string; onSearch: (value: string) => void }) => {
  const { selectedTypes, toggleType } = useDexStore();

  return (
    <section className="boot-item mb-4 rounded-2xl border border-cyan-400/20 bg-black/30 p-4">
      <div className="mb-3 flex items-center gap-2 text-cyan-300">
        <Search size={16} />
        <span className="font-mono text-xs uppercase tracking-[0.2em]">Search Matrix (CMD+K style)</span>
      </div>
      <input
        value={search}
        onChange={(event) => onSearch(event.target.value)}
        placeholder="Search by name or #id"
        className="w-full rounded-lg border border-cyan-400/30 bg-black/60 p-2 font-mono text-sm outline-none focus:border-cyan-300"
      />
      <div className="mt-3 flex flex-wrap gap-2">
        {types.map((type) => {
          const active = selectedTypes.includes(type);
          return (
            <button
              type="button"
              key={type}
              onClick={() => toggleType(type)}
              className="rounded-full border px-2 py-1 text-[10px] uppercase tracking-wide"
              style={{
                borderColor: active ? TYPE_COLORS[type] : 'rgba(255,255,255,0.2)',
                backgroundColor: active ? `${TYPE_COLORS[type]}66` : 'transparent'
              }}
            >
              {type}
            </button>
          );
        })}
      </div>
    </section>
  );
};
