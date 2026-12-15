import type { AlimentType } from '@/app/lib/aliments';
import { getAlimentTextClass } from '@/app/ui/aliment-bordure';

interface TypeAlimentProps {
  type?: AlimentType;
}

export default function TypeAliment({ type }: TypeAlimentProps) {
  return (
    <h2
      className={`text-3xl font-semibold ${getAlimentTextClass(type)}`}
    >
      {type ?? 'Type non défini'}
    </h2>
  );
}
