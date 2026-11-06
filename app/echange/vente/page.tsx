import aliments from '@/app/lib/aliments';
import AlimentDispo from '@/app/ui/aliment-dispo';

export default function Page() {
  const nomsDejaAffiches = new Set<string>();
  const alimentsUniques = aliments.filter((aliment) => {
    if (nomsDejaAffiches.has(aliment.name)) {
      return false;
    }

    nomsDejaAffiches.add(aliment.name);
    return true;
  });

  return (
    <main className="min-h-screen p-6">
      <div className="flex flex-col items-start gap-6">
        {alimentsUniques.map((aliment) => (
          <AlimentDispo
            key={aliment.name}
            name={aliment.name}
            type={aliment.type}
          />
        ))}
      </div>
    </main>
  );
}
