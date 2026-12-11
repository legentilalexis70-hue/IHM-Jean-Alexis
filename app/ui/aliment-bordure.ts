import type { AlimentType } from '@/app/lib/aliments';

export function getAlimentBorderClass(type?: AlimentType): string {
  switch (type) {
    case 'Fruits et Légumes':
      return 'border-green-500';
    case 'Féculents':
      return 'border-yellow-500';
    case 'Viandes':
      return 'border-red-500';
    case 'Autre':
    default:
      return 'border-black';
  }
}

export function getAlimentBackgroundClass(type?: AlimentType): string {
  switch (type) {
    case 'Fruits et Légumes':
      return 'bg-green-500 text-white';
    case 'Féculents':
      return 'bg-yellow-500 text-gray-900';
    case 'Viandes':
      return 'bg-red-500 text-white';
    case 'Autre':
    default:
      return 'bg-black text-white';
  }
}

export function getAlimentTextClass(type?: AlimentType): string {
  switch (type) {
    case 'Fruits et Légumes':
      return 'text-green-500';
    case 'Féculents':
      return 'text-yellow-600';
    case 'Viandes':
      return 'text-red-500';
    case 'Autre':
    default:
      return 'text-black';
  }
}
