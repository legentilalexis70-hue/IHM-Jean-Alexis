'use server';

import { revalidatePath } from 'next/cache';
import {
  reserverAliment as deplacerAliment,
  traiterAlimentHistorique as modifierAlimentHistorique,
} from '@/app/lib/aliments';

export async function reserverAliment(id: number) {
  if (!deplacerAliment(id)) {
    throw new Error('Cet aliment n’est plus disponible.');
  }

  revalidatePath('/echange/vente');
  revalidatePath('/echange/vente/[name_id]', 'page');
}

export async function traiterAlimentHistorique(
  id: number,
  liste: 'déposés' | 'réservés',
) {
  if (!modifierAlimentHistorique(id, liste)) {
    throw new Error('Cet aliment ne figure plus dans cette liste.');
  }

  revalidatePath('/historique');
  revalidatePath('/echange/vente');
  revalidatePath('/echange/vente/[name_id]', 'page');
}
