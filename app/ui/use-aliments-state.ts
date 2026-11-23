'use client';

import { useEffect, useState } from 'react';
import { lireEtatAliments, type EtatAliments } from '@/app/lib/aliments-store';

export default function useAlimentsState() {
  const [état, setÉtat] = useState<EtatAliments | null>(null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    function chargerÉtat() {
      try {
        setÉtat(lireEtatAliments());
        setErreur('');
      } catch (error) {
        setErreur(error instanceof Error ? error.message : 'Impossible de charger les aliments.');
      }
    }

    chargerÉtat();
    window.addEventListener('storage', chargerÉtat);
    return () => window.removeEventListener('storage', chargerÉtat);
  }, []);

  return { état, erreur };
}
