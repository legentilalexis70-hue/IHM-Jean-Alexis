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
      <div className="relative min-h-40 w-1/3 min-w-32 shrink-0 bg-gray-100">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt ?? name}
            fill
            sizes="(max-width: 768px) 33vw, 384px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center px-4 text-center text-sm text-gray-500">
            Image non disponible
          </div>
        )}
      </div>
      <div className="flex min-w-0 flex-1 items-center p-5">
        <h2 className="text-xl font-semibold text-gray-900">Réservez {name} de {location}</h2>
      </div>
    </article>
  );
}
