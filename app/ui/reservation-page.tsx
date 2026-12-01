'use client';

import Image from 'next/image';
import Link from 'next/link';
import useAlimentsState from '@/app/ui/use-aliments-state';
import Reservation from '@/app/ui/reservation';
import { getAlimentTextClass } from '@/app/ui/aliment-bordure';

interface ReservationPageProps {
  id: number;
  nameId: string;
}

export default function ReservationPage({ id, nameId }: ReservationPageProps) {
  const { état, erreur } = useAlimentsState();
  if (erreur) {
    return <p role="alert" className="p-6 text-red-700">{erreur}</p>;
  }
  if (!état) {
    return <p className="p-6 text-gray-600">Chargement des aliments...</p>;
  }

  const aliment = état.disponibles.find(
    (item) =>
      item.id === id &&
      item.name.toLowerCase().replace(/\s+/g, '-') === nameId.toLowerCase(),
  );

  if (!aliment) {
    return (
      <main className="min-h-screen p-6">
        <p role="status" className="text-gray-700">
          Cet aliment n’est plus disponible.
        </p>
        <Link
          href="/echange/vente"
          className="mt-4 inline-flex rounded-xl bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800"
        >
          Voir les aliments disponibles
        </Link>
      </main>
    );
  }

  const location = aliment.attributes.find(
    (attribute) => attribute.label === 'Location',
  )?.value;
  const produitsAssocies = état.disponibles
    .filter(
      (item) =>
        item.id !== aliment.id &&
        item.attributes.find((attribute) => attribute.label === 'Location')?.value === location,
    )
    .map(({ id: produitId, name, type }) => ({
      id: produitId,
      name,
      type,
    }));

  return (
    <main className="min-h-screen p-6">
      <div className="flex flex-col items-start gap-10">
        <h1 className={`text-4xl text-green-800 font-bold uppercase md:text-5xl ${getAlimentTextClass(aliment.type)}`}>
          Réservez {aliment.name} de {location ?? 'emplacement inconnu'}
        </h1>
        <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-gray-100 lg:aspect-auto lg:min-h-[65vh]">
            {aliment.imageSrc ? (
              <Image
                src={aliment.imageSrc}
                alt={aliment.imageAlt ?? aliment.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain"
              />
            ) : (
              <div className="flex h-full min-h-72 items-center justify-center text-lg text-gray-500">
                Image non disponible
              </div>
            )}
          </div>
          <div className="flex flex-col items-start justify-center gap-8">
            <dl className="space-y-5">
              {aliment.attributes.map(({ label, value }) => (
                <div key={label} className="text-xl font-medium text-gray-900 md:text-2xl">
                  <dt className="inline text-2xl font-bold text-black-800">{label}:</dt>{' '}
                  <dd className="inline">{value || 'Non renseigné'}</dd>
                </div>
              ))}
            </dl>
            <Reservation
              alimentId={aliment.id}
              location={location ?? 'emplacement inconnu'}
              produits={produitsAssocies}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
