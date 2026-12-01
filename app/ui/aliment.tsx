import Image from 'next/image';
import Link from 'next/link';
import type { AlimentType } from '@/app/lib/aliments';
import { getAlimentBorderClass } from '@/app/ui/aliment-bordure';

export interface AlimentAttribute {
  label: string;
  value: string;
}

interface AlimentProps {
  id: number;
  name: string;
  type?: AlimentType;
  imageSrc?: string;
  imageAlt?: string;
  attributes: AlimentAttribute[];
}

export default function Aliment({
  id,
  name,
  type,
  imageSrc,
  imageAlt,
  attributes,
}: AlimentProps) {
  const nameId = name.trim().replace(/\s+/g, '-');

  return (
    <Link
      href={`/echange/vente/${encodeURIComponent(nameId)}/${id}`}
      id={`aliment-${id}`}
      className={`flex h-auto w-full max-w-72 flex-col overflow-hidden rounded-xl border-2 ${getAlimentBorderClass(type)} bg-white shadow-sm transition hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`}
    >
      <div className="relative aspect-square w-full shrink-0 bg-gray-100">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt ?? name}
            fill
            sizes="(max-width: 768px) 100vw, 288px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center px-4 text-center text-sm text-gray-500">
            Photo non disponible
          </div>
        )}
      </div>
      <div className="shrink-0 p-4">
        <dl className="space-y-2">
          {attributes.map(({ label, value }) => (
            <div key={label} className="flex justify-between gap-3 text-lg">
              
              <dd className="text-right font-medium text-gray-800">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Link>
  );
}
