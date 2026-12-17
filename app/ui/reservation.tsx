'use client';

import { useState } from 'react';
import Link from 'next/link';
import posthog from 'posthog-js';
import type { AlimentType } from '@/app/lib/aliments';
import { réserverAliment } from '@/app/lib/aliments-store';
import ActionAvecConfirmationConnexion from '@/app/ui/action-avec-confirmation-connexion';
import { getAlimentBorderClass } from '@/app/ui/aliment-bordure';

interface ProduitAssocie {
  id: number;
  name: string;
  type?: AlimentType;
}

interface ReservationProps {
  alimentId: number;
  location: string;
  produits: ProduitAssocie[];
}

export default function Reservation({
  alimentId,
  location,
  produits,
}: ReservationProps) {
  const [estOuverte, setEstOuverte] = useState(false);
  const [erreur, setErreur] = useState('');

  function annulerReservation() {
    setEstOuverte(false);
  }

  function confirmerReservation() {
    setErreur('');
    try {
      if (!réserverAliment(alimentId)) {
        throw new Error('Cet aliment n’est plus disponible.');
      }
      posthog.capture('aliment_reserved', {
        aliment_id: alimentId,
        after_login: false,
      });
      return true;
    } catch (error) {
      setErreur(error instanceof Error ? error.message : 'La réservation a échoué.');
      return false;
    }
  }

  return (
    <>
      <ActionAvecConfirmationConnexion
        action={{ type: 'réserver', alimentId }}
        typeCompte="2"
        label="Réserver"
        message="Pour réserver cet aliment, vous devez vous connecter. Cela confirmera la réservation de cet aliment. Voulez-vous continuer ?"
        onAction={() => {
          setErreur('');
          setEstOuverte(true);
        }}
        className="rounded-xl bg-green-600 px-6 py-3 text-lg font-semibold text-white shadow-sm transition hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
      />
      {erreur && (
        <p role="alert" className="mt-2 text-red-700">
          {erreur}
        </p>
      )}

      {estOuverte && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div aria-hidden="true" className="absolute inset-0 bg-black/50" />
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="reservation-titre"
            className="relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
          >
            <h2 id="reservation-titre" className="pr-8 text-xl font-semibold text-gray-900">
              Bravo pour votre réservation
            </h2>
            {produits.length > 0 && (
              <p className="mt-2 text-gray-700">
                Autres produits proposées par {location}
              </p>
            )}

            {produits.length > 0 && (
              <div className="mt-5 flex flex-col gap-3">
                {produits.map((produit) => {
                  const nameId = produit.name.trim().replace(/\s+/g, '-');

                  return (
                    <Link
                      key={produit.id}
                      href={`/echange/vente/${encodeURIComponent(nameId)}/${produit.id}`}
                      onClick={(event) => {
                        if (!confirmerReservation()) event.preventDefault();
                      }}
                      className={`flex w-full items-center rounded-xl border-2 ${getAlimentBorderClass(produit.type)} bg-white p-4 text-lg font-semibold text-gray-900 shadow-sm transition hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`}
                    >
                      {produit.name}
                    </Link>
                  );
                })}
              </div>
            )}
            <div className="mt-6 flex justify-center gap-3">
              <a
                href="/echange/vente"
                onClick={(event) => {
                  if (!confirmerReservation()) event.preventDefault();
                }}
                className="rounded-xl bg-green-700 px-5 py-3 text-center font-semibold text-white transition hover:bg-green-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
              >
                Retour aux aliments disponibles
              </a>
              <button
                type="button"
                onClick={annulerReservation}
                className="rounded-xl border border-gray-300 px-5 py-3 font-semibold text-gray-800 transition hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Annuler
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
