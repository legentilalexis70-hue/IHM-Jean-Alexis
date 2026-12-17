'use client';

import { useState } from 'react';
import posthog from 'posthog-js';
import { terminerConnexion } from '@/app/lib/action-apres-connexion';

interface FinConnexionProps {
  destination: string;
  label: string;
  className: string;
}

export default function FinConnexion({
  destination,
  label,
  className,
}: FinConnexionProps) {
  const [erreur, setErreur] = useState('');

  function terminer() {
    setErreur('');
    try {
      const destinationFinale = terminerConnexion(destination);
      posthog.capture('login_completed', {
        form: label,
        destination: destinationFinale,
      });
      window.location.assign(destinationFinale);
    } catch (error) {
      setErreur(error instanceof Error ? error.message : 'La connexion a échoué.');
    }
  }

  return (
    <>
      <button type="button" onClick={terminer} className={className}>
        {label}
      </button>
      {erreur && (
        <p role="alert" className="text-sm text-red-700">
          {erreur}
        </p>
      )}
    </>
  );
}
