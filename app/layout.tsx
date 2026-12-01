import '@/app/ui/global.css';
import Link from 'next/link';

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
            <Link
              href="/connexion"
              aria-label="Connexion"
              title="Connexion"
              className="flex h-11 w-11 items-center justify-center rounded-full text-gray-700 transition hover:bg-gray-100 hover:text-gray-900"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-11 w-11"
              >
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="9" r="3" />
                <path strokeLinecap="round" d="M6.5 19a5.5 5.5 0 0 1 11 0" />
              </svg>
            </Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
