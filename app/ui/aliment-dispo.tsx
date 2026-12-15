import Link from 'next/link';
import type { AlimentType } from '@/app/lib/aliments';
import { getAlimentBorderClass } from '@/app/ui/aliment-bordure';

interface AlimentDispoProps {
  name: string;
  type?: AlimentType;
  nombreDisponible: number;
}

export default function AlimentDispo({
  name,
  type,
  nombreDisponible,
}: AlimentDispoProps) {
  const nameId = name.trim().replace(/\s+/g, '-');

  return (
    <Link
      href={`/echange/vente/${encodeURIComponent(nameId)}`}
      className={`flex w-full max-w-4xl flex-wrap items-center justify-between gap-x-8 gap-y-3 rounded-xl border-2 ${getAlimentBorderClass(type)} bg-white p-5 shadow-sm transition hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`}
    >
      <span className="text-lg font-semibold text-gray-900">{name}</span>
      <span className="text-lg text-gray-700">
        {nombreDisponible} offre{nombreDisponible === 1 ? '' : 's'} disponible{nombreDisponible === 1 ? '' : 's'}
      </span>
    </Link>
  );
}
