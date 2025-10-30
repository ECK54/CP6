'use client';

import Image from 'next/image';
import type { PokemonCard } from '@/types/pokemon';
import { isFavorite, toggleFavorite } from '@/lib/favorites';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Card({ card }: { card: PokemonCard }) {
  const [fav, setFav] = useState(false);
  useEffect(() => setFav(isFavorite(card.id)), [card.id]);

  const num = card.nationalPokedexNumbers?.[0];

  return (
    <div className="bg-white/80 backdrop-blur rounded-lg shadow overflow-hidden flex flex-col">
      <div className="relative aspect-[3/4]">
        <Image src={card.images.large} alt={card.name} fill sizes="(max-width:768px) 50vw, 25vw" className="object-cover" />
      </div>
      <div className="p-3 flex-1 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold truncate">#{num ?? card.number ?? '—'} - {card.name}</h3>
          <button
            aria-label="Favoritar"
            onClick={() => setFav(toggleFavorite(card.id)[card.id] ?? false)}
            className={`text-sm px-2 py-1 rounded border ${fav ? 'bg-yellow-300 border-yellow-400' : 'bg-white hover:bg-slate-50'}`}
          >
            {fav ? '★' : '☆'}
          </button>
        </div>
        <div className="text-sm text-slate-700 flex flex-wrap gap-2">
          <span className="px-2 py-0.5 rounded bg-slate-100">HP: {card.hp ?? '—'}</span>
          {card.types?.map((t) => (
            <span key={t} className="px-2 py-0.5 rounded bg-slate-100">{t}</span>
          ))}
        </div>
        <Link href={`/card/${card.id}`} className="text-blue-700 text-sm hover:underline mt-auto">Mais detalhes</Link>
      </div>
    </div>
  );
}


