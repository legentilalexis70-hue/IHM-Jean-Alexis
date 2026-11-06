import Aliment from '@/app/ui/aliment';
import AlimentBandeau from '@/app/ui/aliment-bandeau';

export default function Page() {
  return (
    <main className="min-h-screen p-6">
      <div className="flex flex-col items-start gap-6">
        <AlimentBandeau name="Chou fleur" />
        <Aliment
          name="Chou fleur"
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
