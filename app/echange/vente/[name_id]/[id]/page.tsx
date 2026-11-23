import Image from 'next/image';
import aliments from '@/app/lib/aliments';
import Reservation from '@/app/ui/reservation';
import { intelOneMono } from '@/app/ui/fonts';
import { getAlimentTextClass } from '@/app/ui/aliment-bordure';
import { notFound } from 'next/navigation';

export default async function Page({
  params,
}: {
  params: Promise<{ name_id: string; id: string }>;
}) {
  const { name_id, id } = await params;
  const aliment = aliments.find(
    (item) =>
      item.id === Number(id) &&
      item.name.toLowerCase().replace(/\s+/g, '-') === name_id.toLowerCase(),
  );

  if (!aliment) {
    notFound();
  }

  const location = aliment.attributes.find(
    (attribute) => attribute.label === 'Location',
  )?.value;
  const produitsAssocies = aliments
    .filter(
      (item) =>
        item.id !== aliment.id &&
        item.attributes.find((attribute) => attribute.label === 'Location')?.value === location,
    )
    .map(({ id, name, type }) => ({ id, name, type }));

  return (
    <main className="min-h-screen p-6">
      <div className="flex flex-col items-start gap-10">
        <h1 className={`${intelOneMono.className} text-4xl font-bold uppercase md:text-5xl ${getAlimentTextClass(aliment.type)}`}>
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
                  <dt className="inline font-bold text-2xl text-black-800">{label}:</dt>{' '}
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
