import '@/app/ui/global.css';
import Link from 'next/link';
import BoutonConnexion from '@/app/ui/bouton-connexion';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-green-200">
        <header className="sticky top-0 z-50 border-b border-green-300 bg-green-100/95 shadow-sm backdrop-blur">
          <nav
            aria-label="Navigation principale"
            className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-6 py-2"
          >
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
              <Link href="/" className="font-semibold text-gray-800 transition hover:text-green-700">
                Accueil
              </Link>
              
              <Link href="/echange/vente" className="font-semibold text-gray-800 transition hover:text-green-700">
                Aliments disponibles
              </Link>
              <Link href="/echange/ajout" className="font-semibold text-gray-800 transition hover:text-green-700">
                Ajouter un aliment
              </Link>
              <Link href="/historique" className="font-semibold text-gray-800 transition hover:text-green-700">
                Historique
              </Link>
            </div>
            <BoutonConnexion />
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
