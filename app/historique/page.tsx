import { aliments_déposés, aliments_réservés } from '@/app/lib/aliments';
import AlimentCorbeille from '@/app/ui/aliment-corbeille';

export default function Page() {
  return (
    <main className="min-h-screen p-6">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">Historique</h1>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <section
          aria-labelledby="aliments-deposes-titre"
          className="rounded-2xl bg-gray-50 p-6"
        >
          <h2
            id="aliments-deposes-titre"
            className="mb-5 text-2xl font-semibold text-gray-900"
          >
            Aliments déposés
          </h2>
          <div className="flex flex-col gap-4">
            {aliments_déposés.map((aliment) => (
              <AlimentCorbeille key={aliment.id} aliment={aliment} liste="déposés" />
            ))}
            {aliments_déposés.length === 0 && (
              <p className="text-gray-600">Aucun aliment déposé pour le moment.</p>
            )}
          </div>
        </section>
        <section
          aria-labelledby="aliments-reserves-titre"
          className="rounded-2xl bg-gray-50 p-6"
        >
          <h2
            id="aliments-reserves-titre"
            className="mb-5 text-2xl font-semibold text-gray-900"
          >
            Aliments réservés
          </h2>
          <div className="flex flex-col gap-4">
            {aliments_réservés.map((aliment) => (
              <AlimentCorbeille key={aliment.id} aliment={aliment} liste="réservés" />
            ))}
            {aliments_réservés.length === 0 && (
              <p className="text-gray-600">Aucun aliment réservé pour le moment.</p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
