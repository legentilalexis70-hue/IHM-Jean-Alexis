'use client';

import AlimentDispo from '@/app/ui/aliment-dispo';
import TypeAliment from '@/app/ui/type-aliment';
import useAlimentsState from '@/app/ui/use-aliments-state';

export default function AlimentsDisponibles() {
  const { état, erreur } = useAlimentsState();
  if (erreur) {
    return <p role="alert" className="p-6 text-red-700">{erreur}</p>;
  }
  if (!état) {
    return <p className="p-6 text-gray-600">Chargement des aliments...</p>;
  }

  const alimentsUniques = état.disponibles.filter(
    (aliment, index, liste) =>
      liste.findIndex((autre) => autre.name === aliment.name) === index,
  );
  const types = [...new Set(alimentsUniques.map((aliment) => aliment.type))].sort((a, b) => {
    if (a === 'Autre') return 1;
    if (b === 'Autre') return -1;

    const nombreAlimentsA = alimentsUniques.filter((aliment) => aliment.type === a).length;
    const nombreAlimentsB = alimentsUniques.filter((aliment) => aliment.type === b).length;
    return nombreAlimentsB - nombreAlimentsA || (a ?? '').localeCompare(b ?? '', 'fr');
  });

  return (
    <main className="min-h-screen p-6">
      <div className="flex flex-col items-start gap-6">
        {types.map((type) => (
          <section key={type ?? 'non-defini'} className="flex w-full flex-col items-start gap-4">
            <TypeAliment type={type} />
            <div className="flex w-full flex-wrap items-stretch gap-3">
              {alimentsUniques
                .filter((aliment) => aliment.type === type)
                .map((aliment) => (
                  <AlimentDispo
                    key={aliment.name}
                    name={aliment.name}
                    type={aliment.type}
                    nombreDisponible={
                      état.disponibles.filter((item) => item.name === aliment.name).length
                    }
                  />
                ))}
            </div>
          </section>
        ))}
        {alimentsUniques.length === 0 && (
          <p className="text-gray-600">Aucun aliment disponible pour le moment.</p>
        )}
      </div>
    </main>
  );
}
