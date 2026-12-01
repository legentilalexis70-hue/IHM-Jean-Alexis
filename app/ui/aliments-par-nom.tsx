'use client';

import Aliment from '@/app/ui/aliment';
import { getAlimentTextClass } from '@/app/ui/aliment-bordure';
import useAlimentsState from '@/app/ui/use-aliments-state';

interface AlimentsParNomProps {
  nameId: string;
}

export default function AlimentsParNom({ nameId }: AlimentsParNomProps) {
  const { état, erreur } = useAlimentsState();
  if (erreur) {
    return <p role="alert" className="p-6 text-red-700">{erreur}</p>;
  }
  if (!état) {
    return <p className="p-6 text-gray-600">Chargement des aliments...</p>;
  }

  const alimentsCorrespondants = état.disponibles.filter(
    (aliment) =>
      aliment.name.toLowerCase().replace(/\s+/g, '-') === nameId.toLowerCase(),
  );
  const nomAffiche =
    alimentsCorrespondants[0]?.name ?? nameId.replaceAll('-', ' ');
  const typeAliment = alimentsCorrespondants[0]?.type;

  return (
    <main className="min-h-screen p-6">
      <div className="flex flex-col items-start gap-10">
        <h1 className={`text-4xl text-green-800 font-bold uppercase md:text-5xl ${getAlimentTextClass(typeAliment)}`}>
          {nomAffiche}
        </h1>
        <div className="flex w-full flex-wrap items-start gap-6">
          {alimentsCorrespondants.map((aliment) => (
            <div
              key={aliment.id}
              className="flex w-full max-w-72 flex-col items-start"
            >
              <Aliment
                id={aliment.id}
                name={aliment.name}
                type={aliment.type}
                imageSrc={aliment.imageSrc}
                imageAlt={aliment.imageAlt}
                attributes={aliment.attributes}
              />
            </div>
          ))}
          {alimentsCorrespondants.length === 0 && (
            <p className="text-gray-600">Aucun aliment disponible sous ce nom.</p>
          )}
        </div>
      </div>
    </main>
  );
}
