import CardsGrid from '@/components/CardsGrid';
import LogoutButton from '@/components/LogoutButton';

export const revalidate = 0;

export default function HomePage() {
  return (
    <main className="container py-10">
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Pokémon TCG Explorer</h1>
          <p className="text-sm text-slate-700">Descubra cartas e detalhes de Pokémon</p>
        </div>
        <LogoutButton />
      </header>
      <CardsGrid />
      <footer className="mt-12 text-center text-xs opacity-80">
        Coloque aqui os nomes completos e RAs do trio no rodapé.
      </footer>
    </main>
  );
}

'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import CardItem from '@/components/CardItem';
import type { PokemonCard, PokemonListResponse } from '@/types/pokemon';

const API_BASE = 'https://api.pokemontcg.io/v2/cards';

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [cards, setCards] = useState<PokemonCard[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const saved = localStorage.getItem('favorites');
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  function toggleFavorite(id: string) {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  async function loadInitial() {
    await searchCards('');
  }

  async function searchCards(text: string) {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (text.trim().length > 0) params.set('q', `name:${text}`);
      params.set('orderBy', 'number,name');
      params.set('pageSize', '15');
      const url = `${API_BASE}?${params.toString()}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Falha ao buscar cartas');
      const data = (await res.json()) as PokemonListResponse;
      setCards(data.data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadInitial(); }, []);
  // live search on typing (debounced)
  useEffect(() => {
    const t = setTimeout(() => { searchCards(query); }, 500);
    return () => clearTimeout(t);
  }, [query]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    searchCards(query);
  }

  return (
    <>
      <Header />
      <div className="container">
        <h2 className="title">Lista de Pokémon</h2>
        <form onSubmit={onSubmit} className="toolbar">
          <input
            className="input"
            placeholder="Busque um Pokémon..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="button">Buscar</button>
        </form>
        {error && <div className="muted" style={{ color: '#b91c1c', textAlign: 'center' }}>{error}</div>}
        {loading ? (
          <p className="muted" style={{ textAlign: 'center' }}>Carregando...</p>
        ) : (
          <div className="card-grid">
            {cards.map((card) => (
              <CardItem key={card.id} card={card} favorites={favorites} toggleFavorite={toggleFavorite} />)
            )}
          </div>
        )}

        <div className="footer">
          Kaiky de Oliveira Silva RM566067 • Erick Bernardes Bradaschia RM565733 • Gabriel Santos Claudino RM564054
        </div>
      </div>
    </>
  );
}


