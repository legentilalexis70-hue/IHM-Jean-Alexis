import Aliment from '@/app/ui/aliment';
import aliments from '@/app/lib/aliments';
import { intelOneMono } from '@/app/ui/fonts';
import { getAlimentTextClass } from '@/app/ui/aliment-bordure';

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
      <div className="flex flex-col items-start gap-10">
        <h1 className={`${intelOneMono.className} text-4xl font-bold uppercase md:text-5xl ${getAlimentTextClass(typeAliment)}`}>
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
                attributes={aliment.attributes}
              />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
