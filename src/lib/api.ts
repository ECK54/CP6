import type { PokemonSearchResponse } from '@/types/pokemon';

const BASE_URL = 'https://api.pokemontcg.io/v2/cards';

export async function fetchCards(query: string): Promise<PokemonSearchResponse> {
  const params = new URLSearchParams();
  if (query.trim()) {
    params.set('q', `name:${query}`);
  }
  params.set('orderBy', 'number,name');
  params.set('pageSize', '15');

  const url = `${BASE_URL}?${params.toString()}`;
  const res = await fetch(url, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error('Falha ao buscar cartas');
  return res.json();
}


