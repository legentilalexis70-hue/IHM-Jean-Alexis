'use client';

import { useState, type FormEvent } from 'react';
import posthog from 'posthog-js';
import type {
  AlimentData,
  AlimentType,
  ListeAlimentHistorique,
} from '@/app/lib/aliments';
import {
  ajouterAlimentDéposé,
  estAlimentPublié,
  enregistrerModificationsHistorique,
  publierAlimentsDéposés,
} from '@/app/lib/aliments-store';
import AlimentCorbeille from '@/app/ui/aliment-corbeille';
import ActionAvecConfirmationConnexion from '@/app/ui/action-avec-confirmation-connexion';
import useAlimentsState from '@/app/ui/use-aliments-state';
import AlimentInput from '@/app/echange/ajout/aliment-input';

type AjoutAlimentProps = {
  alimentsConnus: Pick<AlimentData, 'name' | 'type'>[];
  typesAliment: AlimentType[];
};

export default function AjoutAliment({
  alimentsConnus,
  typesAliment,
}: AjoutAlimentProps) {
  const { état, erreur: erreurChargement, actualiser } = useAlimentsState();
  const [nom, setNom] = useState('');
  const [type, setType] = useState<AlimentType | ''>('');
  const [erreur, setErreur] = useState('');
  const [erreurSuppression, setErreurSuppression] = useState('');
  const [erreurPublication, setErreurPublication] = useState('');
  const alimentsÀPublier = état
    ? état.déposés.filter((aliment) => !estAlimentPublié(état, aliment))
    : [];
  const alimentsEnregistrés = [
    ...alimentsConnus,
    ...(état
      ? [...état.disponibles, ...état.déposés, ...état.réservés].map(
          ({ name, type }) => ({ name, type }),
        )
      : []),
  ];

  function modifierNom(nouveauNom: string) {
    setNom(nouveauNom);
    setType('');
  }

  function sélectionnerAliment(aliment: Pick<AlimentData, 'name' | 'type'>) {
    setNom(aliment.name);
    setType(aliment.type ?? '');
  }

  function supprimerAliment(id: number, liste: ListeAlimentHistorique) {
    setErreurSuppression('');
    try {
      enregistrerModificationsHistorique([{ id, liste }]);
      posthog.capture('aliment_removed', { aliment_id: id });
      actualiser();
    } catch (error) {
      setErreurSuppression(
        error instanceof Error ? error.message : 'Impossible de supprimer cet aliment.',
      );
    }
  }

  function posterAliments() {
    setErreurPublication('');
    try {
      publierAlimentsDéposés();
      posthog.capture('aliments_published', {
        aliments_count: alimentsÀPublier.length,
        after_login: false,
      });
      actualiser();
    } catch (error) {
      setErreurPublication(
        error instanceof Error ? error.message : 'Impossible de publier ces aliments.',
      );
    }
  }

  function ajouter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErreur('');

    const données = new FormData(event.currentTarget);
    const nomSaisi = données.get('aliment');
    const typeSaisi = données.get('type');
    const type = typesAliment.find((option) => option === typeSaisi);

    if (typeof nomSaisi !== 'string' || !nomSaisi.trim() || !type) {
      setErreur('Renseignez le nom de l’aliment et sélectionnez son type.');
      return;
    }

    try {
      ajouterAlimentDéposé({
        name: nomSaisi,
        type,
        peremption: String(données.get('peremption') ?? ''),
        quantite: String(données.get('quantite') ?? ''),
        etat: String(données.get('etat') ?? ''),
      });
      posthog.capture('aliment_added', { aliment_type: type });
      actualiser();
      event.currentTarget.reset();
      setNom('');
      setType('');
    } catch (error) {
      setErreur(
        error instanceof Error ? error.message : 'Impossible d’ajouter cet aliment.',
      );
    }
  }

  return (
    <div className="mt-12 grid grow grid-cols-1 md:grid-cols-2">
      <section className="border-green-800 px-6 md:border-r-4 md:px-10">
        <form
          onSubmit={ajouter}
          className="flex flex-col gap-4 border-2 border-green-800 bg-white p-6"
        >
          <div className="flex flex-col gap-1">
            <label htmlFor="aliment" className="text-base font-semibold text-green-800">
              Aliment
            </label>
            <AlimentInput
              alimentsConnus={alimentsEnregistrés}
              nom={nom}
              onNomChange={modifierNom}
              onSelect={sélectionnerAliment}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="type" className="text-base font-semibold text-green-800">
              Type
            </label>
            <select
              id="type"
              name="type"
              required
              className="w-full border-2 border-green-800 bg-white px-4 py-2 text-green-900"
              value={type}
              onChange={(event) => {
                const nouveauType = typesAliment.find(
                  (option) => option === event.target.value,
                );
                setType(nouveauType ?? '');
              }}
            >
              <option value="" disabled className="text-gray-400">
                Sélectionner un type
              </option>
              {typesAliment.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="peremption" className="text-base font-semibold text-green-800">
              Péremption
            </label>
            <input
              id="peremption"
              name="peremption"
              type="text"
              placeholder="Exemples : DLC, date d'achat"
              className="w-full border-2 border-green-800 bg-white px-4 py-2 text-green-900 placeholder:text-gray-400"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="quantite" className="text-base font-semibold text-green-800">
              Quantité
            </label>
            <input
              id="quantite"
              name="quantite"
              type="text"
              placeholder="Exemples : masse, avancement"
              className="w-full border-2 border-green-800 bg-white px-4 py-2 text-green-900 placeholder:text-gray-400"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="etat" className="text-base font-semibold text-green-800">
              État
            </label>
            <input
              id="etat"
              name="etat"
              type="text"
              placeholder="Exemples : ouvert, pas d'imperfections"
              className="w-full border-2 border-green-800 bg-white px-4 py-2 text-green-900 placeholder:text-gray-400"
            />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-base font-semibold text-green-800">Image</span>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                className="rounded-full bg-gray-300 px-4 py-2 text-black"
              >
                Ajouter photo
              </button>
              <button
                type="submit"
                className="rounded-full bg-green-800 px-6 py-2 font-semibold text-white"
              >
                Ajouter
              </button>
            </div>
          </div>
          {erreur && (
            <p role="alert" className="text-sm text-red-700">
              {erreur}
            </p>
          )}
        </form>
      </section>
      <section
        aria-labelledby="aliments-ajoutes-titre"
        className="px-6 py-8 md:px-10 md:py-0"
      >
        <div className="rounded-2xl bg-gray-50 p-6">
          <h2
            id="aliments-ajoutes-titre"
            className="mb-5 text-2xl font-semibold text-gray-900"
          >
            Aliments déposés
          </h2>
          {erreurSuppression && (
            <p role="alert" className="mb-4 text-sm text-red-700">
              {erreurSuppression}
            </p>
          )}
          {erreurChargement ? (
            <p role="alert" className="text-red-700">
              {erreurChargement}
            </p>
          ) : !état ? (
            <p className="text-gray-600">Chargement des aliments...</p>
          ) : alimentsÀPublier.length === 0 ? (
            <p className="text-gray-600">Aucun aliment en attente de publication.</p>
          ) : (
            <div className="flex flex-col gap-4">
              {alimentsÀPublier.map((aliment) => (
                <AlimentCorbeille
                  key={aliment.id}
                  aliment={aliment}
                  liste="déposés"
                  enAttente={false}
                  onToggle={supprimerAliment}
                />
              ))}
            </div>
          )}
          {erreurPublication && (
            <p role="alert" className="mt-4 text-sm text-red-700">
              {erreurPublication}
            </p>
          )}
          <div className="mt-6 flex justify-center">
            <ActionAvecConfirmationConnexion
              action={{ type: 'poster' }}
              typeCompte="1"
              label="Poster"
              message="Pour poster ces aliments, vous devez vous connecter. Cela confirmera l'ajout de ces aliments. Voulez-vous continuer ?"
              messageSiConnecté="Voulez-vous confirmer la publication de ces aliments ?"
              onAction={posterAliments}
              disabled={!état || alimentsÀPublier.length === 0}
              className="rounded-full bg-green-800 px-6 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
