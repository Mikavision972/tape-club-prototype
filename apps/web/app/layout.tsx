import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Tape Club Admin',
  description: 'Back-office admin pour Tape Club'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-slate-950 text-slate-50">
        <div className="min-h-screen flex items-center justify-center">{children}</div>
      </body>
    </html>
  );
}


