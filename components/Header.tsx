'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Header() {
  const router = useRouter();

  async function handleLogout() {
    try {
      await fetch('/api/auth', { method: 'DELETE' });
    } finally {
      localStorage.removeItem('favorites');
      router.push('/login');
    }
  }

  return (
    <div className="header">
      <div className="container">
        <div className="topbar">
          <strong>Pokémon TCG Explorer</strong>
          <button className="button secondary" onClick={handleLogout}>Sair</button>
        </div>
        <p className="subtitle">Descubra cartas e detalhe suas favoritas</p>
      </div>
    </div>
  );
}


