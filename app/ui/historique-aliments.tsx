'use client';

import { useState } from 'react';
import Link from 'next/link';
import posthog from 'posthog-js';
import type {
  AlimentData,
  ListeAlimentHistorique,
  ModificationAlimentHistorique,
} from '@/app/lib/aliments';
import { enregistrerModificationsHistorique } from '@/app/lib/aliments-store';
import AlimentCorbeille from '@/app/ui/aliment-corbeille';
import useAlimentsState from '@/app/ui/use-aliments-state';

export default function HistoriqueAliments() {
  const { état, erreur: erreurChargement } = useAlimentsState();
  const [modifications, setModifications] = useState<ModificationAlimentHistorique[]>([]);
  const [estEnregistrement, setEstEnregistrement] = useState(false);
  const [erreur, setErreur] = useState('');

  function basculerModification(id: number, liste: ListeAlimentHistorique) {
    setModifications((actuelles) => {
      const existe = actuelles.some(
        (modification) => modification.id === id && modification.liste === liste,
      );
      return existe
        ? actuelles.filter(
            (modification) => modification.id !== id || modification.liste !== liste,
          )
        : [...actuelles, { id, liste }];
    });
  }

  async function enregistrerEtRevenir(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    if (estEnregistrement) return;

    setEstEnregistrement(true);
    setErreur('');

    try {
      if (modifications.length > 0) {
        enregistrerModificationsHistorique(modifications);
        posthog.capture('history_changes_saved', {
          changes_count: modifications.length,
          removed_count: modifications.filter((m) => m.liste === 'déposés').length,
          restored_count: modifications.filter((m) => m.liste === 'réservés').length,
        });
      }

      const referent = document.referrer;
      const destination =
        referent && new URL(referent).origin === window.location.origin
          ? referent
          : '/echange/vente';
      window.location.assign(destination);
    } catch (error) {
      setErreur(error instanceof Error ? error.message : 'L’enregistrement a échoué.');
      setEstEnregistrement(false);
    }
  }

  if (erreurChargement) {
    return <p role="alert" className="p-6 text-red-700">{erreurChargement}</p>;
  }
  if (!état) {
    return <p className="p-6 text-gray-600">Chargement de l’historique...</p>;
  }

  function afficherListe(
    aliments: AlimentData[],
    liste: ListeAlimentHistorique,
  ) {
    return (
      <div className="flex flex-col gap-4">
        {aliments.map((aliment) => {
          const enAttente = modifications.some(
            (modification) => modification.id === aliment.id && modification.liste === liste,
          );
          return (
            <AlimentCorbeille
              key={aliment.id}
              aliment={aliment}
              liste={liste}
              enAttente={enAttente}
              onToggle={basculerModification}
            />
          );
        })}
        {aliments.length === 0 && (
          <p className="text-gray-600">
            {liste === 'déposés'
              ? 'Aucun aliment déposé pour le moment.'
              : 'Aucun aliment réservé pour le moment.'}
          </p>
        )}
      </div>
    );
  }

  return (
    <main className="min-h-screen p-6">
      <h1 className="mb-8 text-4xl font-bold text-green-800">Historique</h1>
      {erreur && (
        <p role="alert" className="mb-6 text-red-700">
          {erreur}
        </p>
      )}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <section
          aria-labelledby="aliments-deposes-titre"
          className="rounded-2xl bg-gray-50 p-6"
        >
          <h2
            id="aliments-deposes-titre"
            className="mb-5 text-2xl font-semibold text-gray-900"
          >
            Aliments déposés
          </h2>
          {afficherListe(état.déposés, 'déposés')}
        </section>
        <section
          aria-labelledby="aliments-reserves-titre"
          className="rounded-2xl bg-gray-50 p-6"
        >
          <h2
            id="aliments-reserves-titre"
            className="mb-5 text-2xl font-semibold text-gray-900"
          >
            Aliments réservés
          </h2>
          {afficherListe(état.réservés, 'réservés')}
        </section>
      </div>
      <div className="mt-8 flex justify-center">
        <Link
          href="/"
          onClick={enregistrerEtRevenir}
          aria-disabled={estEnregistrement}
          className={`rounded-xl bg-green-600 px-6 py-3 text-lg font-semibold text-white shadow-sm transition hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 ${
            estEnregistrement ? 'pointer-events-none opacity-60' : ''
          }`}
        >
          {estEnregistrement ? 'Enregistrement...' : 'Enregistrer'}
        </Link>
      </div>
    </main>
  );
}
