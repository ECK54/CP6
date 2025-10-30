'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo } from 'react';
import type { PokemonCard } from '@/types/pokemon';

type Props = {
  card: PokemonCard;
  favorites: Record<string, boolean>;
  toggleFavorite: (id: string) => void;
};

export default function CardItem({ card, favorites, toggleFavorite }: Props) {
  const isFav = favorites[card.id] === true;
  const dex = card.nationalPokedexNumbers?.[0];

  return (
    <div className="card">
      <Link href={`/card/${card.id}`} className="link">
        <Image src={card.images.large} alt={card.name} width={350} height={488} priority />
      </Link>
      <div className="space" />
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <div>
          <div className="muted">#{dex ?? '—'} - {card.name}</div>
          <div className="muted">HP: {card.hp ?? '—'}</div>
        </div>
        <button className="button" onClick={() => toggleFavorite(card.id)}>
          {isFav ? 'Remover' : 'Favoritar'}
        </button>
      </div>
      <div className="space" />
      <div>
        {(card.types ?? []).map((t) => (
          <span key={t} className="pill">{t}</span>
        ))}
      </div>
    </div>
  );
}


