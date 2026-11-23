'use client';

import { useState } from 'react';
import { TrashIcon } from '@heroicons/react/24/outline';
import type { AlimentData } from '@/app/lib/aliments';
import { traiterAlimentHistorique } from '@/app/lib/actions';

type ListeAliment = 'déposés' | 'réservés';

interface AlimentCorbeilleProps {
  aliment: AlimentData;
  liste: ListeAliment;
}

export default function AlimentCorbeille({ aliment, liste }: AlimentCorbeilleProps) {
  const [estEnCours, setEstEnCours] = useState(false);
  const [erreur, setErreur] = useState('');

  async function traiterAliment() {
    setEstEnCours(true);
    setErreur('');

    try {
      await traiterAlimentHistorique(aliment.id, liste);
    } catch (error) {
      setErreur(error instanceof Error ? error.message : 'La modification a échoué.');
    } finally {
      setEstEnCours(false);
    }
  }

  return (
    <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-semibold text-gray-900">{aliment.name}</h3>
          {aliment.type && <p className="mt-1 text-sm text-gray-600">{aliment.type}</p>}
          <dl className="mt-3 space-y-1">
            {aliment.attributes.map(({ label, value }) => (
              <div key={label} className="flex justify-between gap-4 text-sm">
                <dt className="text-gray-600">{label}</dt>
                <dd className="text-right font-medium text-gray-800">
                  {value || 'Non renseigné'}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <button
          type="button"
          onClick={traiterAliment}
          disabled={estEnCours}
          aria-label={
            liste === 'réservés'
              ? `Restaurer ${aliment.name} dans les aliments disponibles`
              : `Supprimer ${aliment.name}`
          }
          title={liste === 'réservés' ? 'Restaurer dans les aliments disponibles' : 'Supprimer'}
          className="shrink-0 rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <TrashIcon aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
      {erreur && (
        <p role="alert" className="mt-3 text-sm text-red-700">
          {erreur}
        </p>
      )}
    </article>
  );
}
