import type { AlimentType } from '@/app/lib/aliments';
import { getAlimentBackgroundClass } from '@/app/ui/aliment-bordure';

interface TypeAlimentProps {
  type?: AlimentType;
}

export default function TypeAliment({ type }: TypeAlimentProps) {
  return (
    <h2
      className={`w-half max-w-4xl rounded-xl p-4 text-xl font-semibold ${getAlimentBackgroundClass(type)}`}
    >
      {type ?? 'Type non défini'}
    </h2>
  );
}
