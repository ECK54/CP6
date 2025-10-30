import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Pokémon TCG Explorer',
  description: 'Minhas cartas favoritas',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen text-slate-800">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pokémon TCG Explorer',
  description: 'Minhas cartas favoritas - CP6'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}


