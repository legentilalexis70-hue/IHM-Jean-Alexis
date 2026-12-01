'use client';

import { useState } from 'react';
import { ArrowUturnLeftIcon, TrashIcon } from '@heroicons/react/24/outline';
import type { AlimentData } from '@/app/lib/aliments';
import type { ListeAlimentHistorique } from '@/app/lib/aliments';

interface AlimentCorbeilleProps {
  aliment: AlimentData;
  liste: ListeAlimentHistorique;
  enAttente: boolean;
  onToggle?: (id: number, liste: ListeAlimentHistorique) => void;
}

export default function AlimentCorbeille({
  aliment,
  liste,
  enAttente,
  onToggle,
}: AlimentCorbeilleProps) {

  return (
    <article className={`rounded-xl border bg-white p-4 shadow-sm ${enAttente ? 'border-green-500' : 'border-gray-200'}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-semibold text-gray-900">{aliment.name}</h3>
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
        {onToggle && (
          <button
            type="button"
            onClick={() => onToggle(aliment.id, liste)}
            aria-label={
              enAttente
                ? `Annuler la modification en attente pour ${aliment.name}`
                : liste === 'réservés'
                  ? `Restaurer ${aliment.name} dans les aliments disponibles`
                  : `Supprimer ${aliment.name}`
            }
            title={
              enAttente
                ? 'Annuler la modification en attente'
                : liste === 'réservés'
                  ? 'Restaurer dans les aliments disponibles'
                  : 'Supprimer'
            }
            className="shrink-0 rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            {enAttente ? (
              <ArrowUturnLeftIcon aria-hidden="true" className="h-5 w-5" />
            ) : (
              <TrashIcon aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        )}
      </div>
      {enAttente && (
        <p className="mt-3 text-sm font-medium text-green-700">
          {liste === 'réservés'
            ? 'Cet aliment sera restauré après enregistrement.'
            : 'Cet aliment sera supprimé après enregistrement.'}
        </p>
      )}
    </article>
  );
}
