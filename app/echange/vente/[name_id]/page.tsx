import Aliment from '@/app/ui/aliment';
import aliments from '@/app/lib/aliments';
import AlimentBandeau from '@/app/ui/aliment-bandeau';

export default async function Page({
  params,
}: {
  params: Promise<{ name_id: string }>;
}) {
  const { name_id } = await params;
  const alimentsCorrespondants = aliments.filter(
    (aliment) =>
      aliment.name.toLowerCase().replace(/\s+/g, '-') === name_id.toLowerCase(),
  );
  const nomAffiche =
    alimentsCorrespondants[0]?.name ?? name_id.replaceAll('-', ' ');
  const typeAliment = alimentsCorrespondants[0]?.type;

  return (
    <main className="min-h-screen p-6">
      <div className="flex flex-col items-start gap-6">
        <AlimentBandeau name={nomAffiche} type={typeAliment} />
        {alimentsCorrespondants.map((aliment) => (
          <div
            key={aliment.id}
            className="flex w-full flex-col items-start gap-6"
          >
            <Aliment
              id={aliment.id}
              name={aliment.name}
              type={aliment.type}
              attributes={aliment.attributes}
            />
          </div>
        ))}
      </div>
    </main>
  );
}
