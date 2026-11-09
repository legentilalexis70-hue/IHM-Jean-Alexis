import aliments from '@/app/lib/aliments';
import AlimentDispo from '@/app/ui/aliment-dispo';
import TypeAliment from '@/app/ui/type-aliment';

export default function Page() {
  const nomsDejaAffiches = new Set<string>();
  const alimentsUniques = aliments.filter((aliment) => {
    if (nomsDejaAffiches.has(aliment.name)) {
      return false;
    }

    nomsDejaAffiches.add(aliment.name);
    return true;
  });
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
            {alimentsUniques
              .filter((aliment) => aliment.type === type)
              .map((aliment) => (
                <AlimentDispo
                  key={aliment.name}
                  name={aliment.name}
                  type={aliment.type}
                />
              ))}
          </section>
        ))}
      </div>
    </main>
  );
}
