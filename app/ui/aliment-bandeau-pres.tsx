import Image from 'next/image';
import type { AlimentType } from '@/app/lib/aliments';
import { getAlimentBorderClass } from '@/app/ui/aliment-bordure';

interface AlimentBandeauProps {
  name: string;
  type?: AlimentType;
  imageSrc?: string;
  imageAlt?: string;
  location: string;
}

export default function AlimentBandeau({
  name,
  location,
  type,
  imageSrc,
  imageAlt,
}: AlimentBandeauProps) {
  return (
    <article
      className={`flex min-h-40 w-full max-w-4xl overflow-hidden rounded-xl border-2 ${getAlimentBorderClass(type)} bg-white shadow-sm`}
    >
      
      <div className="flex min-w-0 flex-1 items-center p-5">
        <h2 className="text-xl font-semibold text-gray-900">Réservez {name} de {location}</h2>
      </div>
    </article>
  );
}
