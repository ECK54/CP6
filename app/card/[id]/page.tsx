'use client';

import { useEffect, useState } from 'react';
import type { PokemonCard } from '@/types/pokemon';
import Image from 'next/image';
import { isFavorite, toggleFavorite } from '@/lib/favorites';
import Link from 'next/link';

async function getCard(id: string): Promise<PokemonCard> {
  const res = await fetch(`https://api.pokemontcg.io/v2/cards/${id}`);
  const json = await res.json();
  return json.data as PokemonCard;
}

export default function CardDetails({ params }: { params: { id: string } }) {
  const [card, setCard] = useState<PokemonCard | null>(null);
  const [fav, setFav] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getCard(params.id)
      .then((c) => {
        setCard(c);
        setFav(isFavorite(c.id));
      })
      .catch(() => setError('Falha ao carregar carta'));
  }, [params.id]);

  if (error) return <div className="container py-10">{error}</div>;
  if (!card) return <div className="container py-10">Carregando...</div>;

  const num = card.nationalPokedexNumbers?.[0];

  return (
    <main className="container py-8">
      <Link href="/" className="text-blue-700 hover:underline">← Voltar</Link>
      <div className="mt-4 grid md:grid-cols-2 gap-6 bg-white/80 rounded-lg p-6 shadow">
        <div className="relative aspect-[3/4]">
          <Image src={card.images.large} alt={card.name} fill className="object-contain" />
        </div>
        <div>
          <h1 className="text-2xl font-bold mb-2">#{num ?? card.number ?? '—'} - {card.name}</h1>
          <div className="text-sm text-slate-700 flex flex-wrap gap-2 mb-4">
            <span className="px-2 py-0.5 rounded bg-slate-100">HP: {card.hp ?? '—'}</span>
            {card.types?.map((t) => (
              <span key={t} className="px-2 py-0.5 rounded bg-slate-100">{t}</span>
            ))}
          </div>
          <button
            onClick={() => setFav(toggleFavorite(card.id)[card.id] ?? false)}
            className={`text-sm px-3 py-2 rounded border ${fav ? 'bg-yellow-300 border-yellow-400' : 'bg-white hover:bg-slate-50'}`}
          >
            {fav ? '★ Remover favorito' : '☆ Favoritar'}
          </button>
        </div>
      </div>
    </main>
  );
}

'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Header from '@/components/Header';
import type { PokemonCard, PokemonSingleResponse } from '@/types/pokemon';

const API_BASE = 'https://api.pokemontcg.io/v2/cards';

export default function CardDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const [card, setCard] = useState<PokemonCard | null>(null);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const saved = localStorage.getItem('favorites');
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  useEffect(() => {
    if (!id) return;
    (async () => {
      const res = await fetch(`${API_BASE}/${id}`);
      const data = (await res.json()) as PokemonSingleResponse;
      setCard(data.data);
    })();
  }, [id]);

  function toggleFavorite() {
    if (!id) return;
    const next = { ...favorites, [id]: !favorites[id] };
    setFavorites(next);
    localStorage.setItem('favorites', JSON.stringify(next));
  }

  if (!card) return (
    <div className="container"><p className="muted">Carregando...</p></div>
  );

  const dex = card.nationalPokedexNumbers?.[0];

  return (
    <>
      <Header />
      <div className="container" style={{ maxWidth: 900 }}>
        <div className="row" style={{ gap: 24 }}>
          <Image src={card.images.large} alt={card.name} width={350} height={488} />
          <div>
            <h2 className="title" style={{ textAlign: 'left' }}>{card.name}</h2>
            <p className="muted">#{dex ?? '—'} • HP {card.hp ?? '—'}</p>
            <div className="space" />
            <div>{(card.types ?? []).map((t) => (<span key={t} className="pill">{t}</span>))}</div>
            <div className="space" />
            <button className="button" onClick={toggleFavorite}>
              {favorites[card.id] ? 'Remover dos favoritos' : 'Favoritar'}
            </button>
            <div className="space" />
            <p className="muted">ID: {card.id}</p>
            <p className="muted">Número: {card.number ?? '—'}</p>
          </div>
        </div>
        <div className="footer">
          Kaiky de Oliveira Silva RM566067 • Erick Bernardes Bradaschia RM565733 • Gabriel Santos Claudino RM564054
        </div>
      </div>
    </>
  );
}


