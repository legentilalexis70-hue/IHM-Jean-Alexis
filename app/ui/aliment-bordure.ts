import type { AlimentType } from '@/app/lib/aliments';

export function getAlimentBorderClass(type?: AlimentType): string {
  switch (type) {
    case 'Fruit et Légume':
      return 'border-green-500';
    case 'Féculent':
      return 'border-yellow-500';
    case 'Viande':
      return 'border-red-500';
    case 'Autre':
    default:
      return 'border-black';
  }
}
