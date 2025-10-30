'use client';

import { useEffect, useState } from 'react';
import { fetchCards } from '@/lib/api';
import type { PokemonCard } from '@/types/pokemon';
import Card from './Card';

export default function CardsGrid() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cards, setCards] = useState<PokemonCard[]>([]);

  async function load(q: string) {
    setLoading(true);
    setError('');
    try {
      const res = await fetchCards(q);
      setCards(res.data);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load('');
  }, []);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    load(query);
  }

  return (
    <section>
      <h2 className="text-lg font-semibold mb-3">Lista de Pokémon</h2>
      <form onSubmit={onSubmit} className="flex gap-2 mb-6">
        <input
          className="flex-1 border rounded px-3 py-2"
          placeholder="Busque um Pokémon..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="bg-blue-600 text-white px-4 rounded">Buscar</button>
      </form>
      {error && <p className="text-red-600 mb-4">{error}</p>}
      {loading ? (
        <p>Carregando...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {cards.slice(0, 15).map((c) => (
            <Card key={c.id} card={c} />
          ))}
        </div>
      )}
    </section>
  );
}


