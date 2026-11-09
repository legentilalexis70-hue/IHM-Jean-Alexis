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

export function getAlimentBackgroundClass(type?: AlimentType): string {
  switch (type) {
    case 'Fruit et Légume':
      return 'bg-green-500 text-white';
    case 'Féculent':
      return 'bg-yellow-500 text-gray-900';
    case 'Viande':
      return 'bg-red-500 text-white';
    case 'Autre':
    default:
      return 'bg-black text-white';
  }
}

export function getAlimentTextClass(type?: AlimentType): string {
  switch (type) {
    case 'Fruit et Légume':
      return 'text-green-500';
    case 'Féculent':
      return 'text-yellow-500';
    case 'Viande':
      return 'text-red-500';
    case 'Autre':
    default:
      return 'text-black';
  }
}
