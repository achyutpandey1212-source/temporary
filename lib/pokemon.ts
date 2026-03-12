export const TYPE_COLORS: Record<string, string> = {
  normal: '#A8A77A',
  fire: '#FF421C',
  water: '#2C9BE3',
  electric: '#F7D02C',
  grass: '#78C850',
  ice: '#96D9D6',
  fighting: '#C22E28',
  poison: '#A33EA1',
  ground: '#E2BF65',
  flying: '#A98FF3',
  psychic: '#F85888',
  bug: '#A6B91A',
  rock: '#B6A136',
  ghost: '#735797',
  dragon: '#6F35FC',
  dark: '#705746',
  steel: '#B7B7CE',
  fairy: '#D685AD'
};

export const formatDexId = (id: number) => `#${String(id).padStart(3, '0')}`;

export type PokemonListResult = {
  id: number;
  name: string;
  image: string;
};

export type PokemonDetail = {
  id: number;
  name: string;
  sprites: {
    default: string;
    shiny: string;
    artwork: string;
    artworkShiny: string;
  };
  types: string[];
  stats: Array<{ label: string; value: number }>;
  flavorText: string;
  evolutions: string[];
};

export const fetchPokemonBatch = async (offset = 0, limit = 24): Promise<PokemonListResult[]> => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`);
  const data = await response.json();

  return data.results.map((item: { name: string; url: string }) => {
    const id = Number(item.url.split('/').filter(Boolean).pop());
    return {
      id,
      name: item.name,
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
    };
  });
};

const statMap: Record<string, string> = {
  hp: 'HP',
  attack: 'ATK',
  defense: 'DEF',
  'special-attack': 'SpA',
  'special-defense': 'SpD',
  speed: 'SPD'
};

const flattenEvolutionChain = (node: any): string[] => {
  if (!node) return [];
  const names = [node.species.name];
  for (const next of node.evolves_to ?? []) {
    names.push(...flattenEvolutionChain(next));
  }
  return names;
};

export const fetchPokemonDetail = async (id: string): Promise<PokemonDetail> => {
  const [pokemonRes, speciesRes] = await Promise.all([
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`),
    fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`)
  ]);

  const pokemon = await pokemonRes.json();
  const species = await speciesRes.json();
  const evolutionRes = await fetch(species.evolution_chain.url);
  const evolutionData = await evolutionRes.json();

  const entry = species.flavor_text_entries.find(
    (text: { language: { name: string } }) => text.language.name === 'en'
  );

  return {
    id: pokemon.id,
    name: pokemon.name,
    sprites: {
      default: pokemon.sprites.front_default,
      shiny: pokemon.sprites.front_shiny,
      artwork: pokemon.sprites.other['official-artwork'].front_default,
      artworkShiny: pokemon.sprites.other['official-artwork'].front_shiny
    },
    types: pokemon.types.map((t: { type: { name: string } }) => t.type.name),
    stats: pokemon.stats.map((s: { stat: { name: string }; base_stat: number }) => ({
      label: statMap[s.stat.name] ?? s.stat.name,
      value: s.base_stat
    })),
    flavorText: (entry?.flavor_text ?? 'No data available.').replace(/\f|\n/g, ' '),
    evolutions: [...new Set(flattenEvolutionChain(evolutionData.chain))]
  };
};
