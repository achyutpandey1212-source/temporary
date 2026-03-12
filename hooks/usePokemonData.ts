'use client';

import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { fetchPokemonBatch, fetchPokemonDetail } from '@/lib/pokemon';

export const usePokemonList = () =>
  useInfiniteQuery({
    queryKey: ['pokemon', 'list'],
    queryFn: ({ pageParam }) => fetchPokemonBatch(pageParam, 24),
    initialPageParam: 0,
    getNextPageParam: (_lastPage, pages) => pages.length * 24
  });

export const usePokemonDetail = (id: string) =>
  useQuery({
    queryKey: ['pokemon', id],
    queryFn: () => fetchPokemonDetail(id),
    enabled: Boolean(id)
  });
