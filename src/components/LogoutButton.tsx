'use client';

import { clearFavorites } from '@/lib/favorites';

export default function LogoutButton() {
  async function logout() {
    await fetch('/api/logout', { method: 'POST' });
    clearFavorites();
    window.location.href = '/login';
  }
  return (
    <button onClick={logout} className="text-sm px-3 py-2 rounded border bg-white hover:bg-slate-50">
      Sair
    </button>
  );
}


