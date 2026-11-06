import Aliment from '@/app/ui/aliment';
import AlimentBandeau from '@/app/ui/aliment-bandeau';

export default function Page() {
  return (
    <main className="min-h-screen p-6">
      <div className="flex flex-col items-start gap-6">
        <AlimentBandeau name="Chou fleur" type="Fruit et Légume" />
        <Aliment
          id={1}
          name="Chou fleur"
          type="Fruit et Légume"
          attributes={[
            { label: 'périmation', value: 'ouvert depuis 1 semaine' },
            { label: 'Pr', value: 'égé' },
            { label: 'Stock', value: 'À préciser' },
          ]}
        />
      </div>
    </main>
  );
}
