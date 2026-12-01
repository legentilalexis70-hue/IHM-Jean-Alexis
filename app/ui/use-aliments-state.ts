'use client';

import { useCallback, useEffect, useState } from 'react';
import { lireEtatAliments, type EtatAliments } from '@/app/lib/aliments-store';

export default function useAlimentsState() {
  const [état, setÉtat] = useState<EtatAliments | null>(null);
  const [erreur, setErreur] = useState('');

  const actualiser = useCallback(() => {
    try {
      setÉtat(lireEtatAliments());
      setErreur('');
    } catch (error) {
      setErreur(error instanceof Error ? error.message : 'Impossible de charger les aliments.');
    }
  }, []);

  useEffect(() => {
    actualiser();
    window.addEventListener('storage', actualiser);
    return () => window.removeEventListener('storage', actualiser);
  }, [actualiser]);

  return { état, erreur, actualiser };
}
