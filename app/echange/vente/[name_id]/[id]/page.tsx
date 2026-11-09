import Aliment from '@/app/ui/aliment';
import aliments from '@/app/lib/aliments';
import AlimentBandeauPres from '@/app/ui/aliment-bandeau-pres';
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

  return (
    <main className="min-h-screen p-6">
      <div className="flex flex-col items-start gap-6">
        <AlimentBandeauPres
          name={aliment.name}
          type={aliment.type}
          location={location ?? 'emplacement inconnu'}
        />
        <Aliment
          id={aliment.id}
          name={aliment.name}
          type={aliment.type}
          attributes={aliment.attributes}
        />
      </div>
    </main>
  );
}
