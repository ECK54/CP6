'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { clearFavorites } from '@/lib/favorites';

export default function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.message || 'Falha no login');
      }
      // safety: clear favorites on new session
      clearFavorites();
      const to = params.get('redirect') || '/';
      router.replace(to);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container py-16">
      <div className="max-w-md mx-auto bg-white/80 backdrop-blur rounded-lg shadow p-6">
        <h1 className="text-2xl font-semibold text-center mb-6">Acessar</h1>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Senha</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring"
              placeholder="Digite a senha"
              required
            />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white rounded py-2 hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
      </div>
      <footer className="mt-16 text-center text-xs opacity-80">
        Coloque aqui os nomes completos e RAs do trio no rodapé.
      </footer>
    </main>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.message || 'Erro ao autenticar');
      }
      router.push('/');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container" style={{ maxWidth: 420 }}>
      <h1 className="title">Acessar</h1>
      <p className="subtitle">Digite a senha para entrar</p>
      <form onSubmit={onSubmit} className="row" style={{ flexDirection: 'column', gap: 12 }}>
        <input
          className="input"
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <div className="muted" style={{ color: '#b91c1c' }}>{error}</div>}
        <button className="button" disabled={loading}>
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      <div className="footer">
        Kaiky de Oliveira Silva RM566067 • Erick Bernardes Bradaschia RM565733 • Gabriel Santos Claudino RM564054
      </div>
    </div>
  );
}


