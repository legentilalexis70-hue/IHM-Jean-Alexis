'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { AlimentType } from '@/app/lib/aliments';
import { réserverAliment } from '@/app/lib/aliments-store';
import { redirigerPourPremiereAction } from '@/app/lib/action-apres-connexion';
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
  const [estEnCours, setEstEnCours] = useState(false);
  const [erreur, setErreur] = useState('');

  function retournerAuxAliments() {
    window.location.assign('/echange/vente');
  }

  async function ouvrirReservation() {
    setEstEnCours(true);
    setErreur('');

    try {
      if (
        redirigerPourPremiereAction(
          { type: 'réserver', alimentId },
          '2',
        )
      ) {
        return;
      }
      if (!réserverAliment(alimentId)) {
        throw new Error('Cet aliment n’est plus disponible.');
      }
      setEstOuverte(true);
    } catch (error) {
      setErreur(error instanceof Error ? error.message : 'La réservation a échoué.');
    } finally {
      setEstEnCours(false);
    }
  }

  useEffect(() => {
    if (!estOuverte) return;

    function fermerAvecEchap(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        retournerAuxAliments();
      }
    }

    window.addEventListener('keydown', fermerAvecEchap);
    return () => window.removeEventListener('keydown', fermerAvecEchap);
  }, [estOuverte]);

  return (
    <>
      <button
        type="button"
        onClick={ouvrirReservation}
        disabled={estEnCours}
        className="rounded-xl bg-green-600 px-6 py-3 text-lg font-semibold text-white shadow-sm transition hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
      >
        Réserver
      </button>
      {erreur && (
        <p role="alert" className="mt-2 text-red-700">
          {erreur}
        </p>
      )}

      {estOuverte && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Fermer la fenêtre"
            onClick={retournerAuxAliments}
            className="absolute inset-0 bg-black/50"
          />
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="reservation-titre"
            className="relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
          >
            <button
              type="button"
              onClick={retournerAuxAliments}
              aria-label="Retourner aux aliments disponibles"
              className="absolute right-4 top-4 rounded-md px-2 py-1 text-xl text-gray-600 hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              ×
            </button>
            <h2 id="reservation-titre" className="pr-8 text-xl font-semibold text-gray-900">
              Bravo pour votre réservation
            </h2>
            <p className="mt-2 text-gray-700">
              Autres produits proposées par {location}
            </p>

            <div className="mt-5 flex flex-col gap-3">
              {produits.map((produit) => {
                const nameId = produit.name.trim().replace(/\s+/g, '-');

                return (
                  <Link
                    key={produit.id}
                    href={`/echange/vente/${encodeURIComponent(nameId)}/${produit.id}`}
                    className={`flex w-full items-center rounded-xl border-2 ${getAlimentBorderClass(produit.type)} bg-white p-4 text-lg font-semibold text-gray-900 shadow-sm transition hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`}
                  >
                    {produit.name}
                  </Link>
                );
              })}
              {produits.length === 0 && (
                <p className="rounded-xl bg-gray-50 p-4 text-gray-600">
                  Aucun autre aliment n’est proposé à cette localisation.
                </p>
              )}
            </div>
            <a
              href="/echange/vente"
              className="mt-6 inline-flex rounded-xl bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
            >
              Retour aux aliments disponibles
            </a>
          </section>
        </div>
      )}
    </>
  );
}
