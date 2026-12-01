'use client';

import { useId, useState } from 'react';
import {
  estSessionConnectée,
  redirigerPourPremiereAction,
  type ActionApresConnexion,
} from '@/app/lib/action-apres-connexion';

interface ActionAvecConfirmationConnexionProps {
  action: ActionApresConnexion;
  typeCompte: '1' | '2';
  label: string;
  message: string;
  messageSiConnecté?: string;
  className: string;
  disabled?: boolean;
  onAction: () => void;
}

export default function ActionAvecConfirmationConnexion({
  action,
  typeCompte,
  label,
  message,
  messageSiConnecté,
  className,
  disabled = false,
  onAction,
}: ActionAvecConfirmationConnexionProps) {
  const [modeConfirmation, setModeConfirmation] = useState<
    'connexion' | 'action' | null
  >(null);
  const [erreur, setErreur] = useState('');
  const titreId = useId();
  const descriptionId = useId();
  const confirmationOuverte = modeConfirmation !== null;

  function demanderAction() {
    setErreur('');
    try {
      if (estSessionConnectée()) {
        if (messageSiConnecté) {
          setModeConfirmation('action');
        } else {
          onAction();
        }
      } else {
        setModeConfirmation('connexion');
      }
    } catch (error) {
      setErreur(error instanceof Error ? error.message : 'Une erreur est survenue.');
    }
  }

  function confirmer() {
    setErreur('');
    try {
      if (redirigerPourPremiereAction(action, typeCompte)) return;
      setModeConfirmation(null);
      onAction();
    } catch (error) {
      setErreur(error instanceof Error ? error.message : 'La connexion a échoué.');
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={demanderAction}
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={confirmationOuverte}
        className={className}
      >
        {label}
      </button>
      {erreur && (
        <p role="alert" className="mt-2 text-sm text-red-700">
          {erreur}
        </p>
      )}
      {confirmationOuverte && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div aria-hidden="true" className="absolute inset-0 bg-black/50" />
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby={titreId}
            aria-describedby={descriptionId}
            className="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <h2 id={titreId} className="text-xl font-semibold text-gray-900">
              {modeConfirmation === 'connexion'
                ? 'Connexion nécessaire'
                : 'Confirmer l’action'}
            </h2>
            <p id={descriptionId} className="mt-2 text-gray-700">
              {modeConfirmation === 'action' ? messageSiConnecté : message}
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={confirmer}
                className="rounded-xl bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800"
              >
                {modeConfirmation === 'connexion' ? 'Se connecter' : 'Confirmer'}
              </button>
              <button
                type="button"
                onClick={() => setModeConfirmation(null)}
                className="rounded-xl border border-gray-300 px-5 py-3 font-semibold text-gray-800 transition hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500"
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
