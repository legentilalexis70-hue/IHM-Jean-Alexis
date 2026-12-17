'use client';

import posthog from 'posthog-js';
import { publierAlimentsDéposés, réserverAliment } from '@/app/lib/aliments-store';

export type ActionApresConnexion =
  | { type: 'poster' }
  | { type: 'réserver'; alimentId: number };

const CLE_SESSION_CONNECTEE = 'projet-ihm:session-connectee:v1';
const CLE_ACTION_EN_ATTENTE = 'projet-ihm:action-apres-connexion:v1';

export function estSessionConnectée(): boolean {
  return window.sessionStorage.getItem(CLE_SESSION_CONNECTEE) !== null;
}

export function redirigerVersConnexionSiNécessaire(): boolean {
  if (estSessionConnectée()) return false;

  window.location.assign('/connexion');
  return true;
}

export function redirigerPourPremiereAction(
  action: ActionApresConnexion,
  typeCompte: '1' | '2',
): boolean {
  if (estSessionConnectée()) return false;

  window.sessionStorage.setItem(CLE_ACTION_EN_ATTENTE, JSON.stringify(action));
  window.location.assign(`/connexion?type=${typeCompte}`);
  return true;
}

function lireActionEnAttente(): ActionApresConnexion | null {
  const actionJson = window.sessionStorage.getItem(CLE_ACTION_EN_ATTENTE);
  if (actionJson === null) return null;

  let actionInconnue: unknown;
  try {
    actionInconnue = JSON.parse(actionJson);
  } catch {
    throw new Error('L’action à reprendre après la connexion est illisible.');
  }

  if (
    typeof actionInconnue === 'object' &&
    actionInconnue !== null &&
    'type' in actionInconnue &&
    actionInconnue.type === 'poster'
  ) {
    return { type: 'poster' };
  }

  if (
    typeof actionInconnue === 'object' &&
    actionInconnue !== null &&
    'type' in actionInconnue &&
    actionInconnue.type === 'réserver' &&
    'alimentId' in actionInconnue &&
    typeof actionInconnue.alimentId === 'number' &&
    Number.isInteger(actionInconnue.alimentId)
  ) {
    return { type: 'réserver', alimentId: actionInconnue.alimentId };
  }

  throw new Error('L’action à reprendre après la connexion est invalide.');
}

export function terminerConnexion(destinationParDéfaut: string): string {
  window.sessionStorage.setItem(CLE_SESSION_CONNECTEE, 'true');
  const action = lireActionEnAttente();
  if (!action) return destinationParDéfaut;

  let destination: string;
  if (action.type === 'poster') {
    const nombreAliments = publierAlimentsDéposés().déposés.length;
    posthog.capture('aliments_published', {
      aliments_count: nombreAliments,
      after_login: true,
    });
    destination = '/echange/ajout';
  } else {
    if (!réserverAliment(action.alimentId)) {
      throw new Error('Cet aliment n’est plus disponible.');
    }
    posthog.capture('aliment_reserved', {
      aliment_id: action.alimentId,
      after_login: true,
    });
    destination = '/echange/vente';
  }

  window.sessionStorage.removeItem(CLE_ACTION_EN_ATTENTE);
  return destination;
}
