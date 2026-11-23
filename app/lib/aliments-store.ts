'use client';

import alimentsInitiaux, {
  aliments_déposés,
  aliments_réservés,
  type AlimentData,
  type ListeAlimentHistorique,
  type ModificationAlimentHistorique,
} from '@/app/lib/aliments';

export interface EtatAliments {
  disponibles: AlimentData[];
  déposés: AlimentData[];
  réservés: AlimentData[];
}

const CLE_STOCKAGE = 'projet-ihm:aliments:v1';

function copierAliments(aliments: AlimentData[]): AlimentData[] {
  return aliments.map((aliment) => ({
    ...aliment,
    attributes: aliment.attributes.map((attribute) => ({ ...attribute })),
  }));
}

function etatInitial(): EtatAliments {
  return {
    disponibles: copierAliments(alimentsInitiaux),
    déposés: copierAliments(aliments_déposés),
    réservés: copierAliments(aliments_réservés),
  };
}

function estAlimentData(value: unknown): value is AlimentData {
  if (typeof value !== 'object' || value === null) return false;
  const aliment = value as Partial<AlimentData>;
  return (
    Number.isInteger(aliment.id) &&
    typeof aliment.name === 'string' &&
    Array.isArray(aliment.attributes) &&
    aliment.attributes.every(
      (attribute) =>
        typeof attribute.label === 'string' && typeof attribute.value === 'string',
    )
  );
}

function estEtatAliments(value: unknown): value is EtatAliments {
  if (typeof value !== 'object' || value === null) return false;
  const etat = value as Partial<EtatAliments>;
  return (
    Array.isArray(etat.disponibles) &&
    etat.disponibles.every(estAlimentData) &&
    Array.isArray(etat.déposés) &&
    etat.déposés.every(estAlimentData) &&
    Array.isArray(etat.réservés) &&
    etat.réservés.every(estAlimentData)
  );
}

export function lireEtatAliments(): EtatAliments {
  const données = window.localStorage.getItem(CLE_STOCKAGE);
  if (données === null) return etatInitial();

  let étatInconnu: unknown;
  try {
    étatInconnu = JSON.parse(données);
  } catch {
    throw new Error('Les données des aliments enregistrées dans ce navigateur sont illisibles.');
  }

  if (!estEtatAliments(étatInconnu)) {
    throw new Error('Les données des aliments enregistrées dans ce navigateur sont invalides.');
  }

  return étatInconnu;
}

function sauvegarderEtatAliments(état: EtatAliments) {
  window.localStorage.setItem(CLE_STOCKAGE, JSON.stringify(état));
}

export function réserverAliment(id: number): EtatAliments | null {
  const état = lireEtatAliments();
  const index = état.disponibles.findIndex((aliment) => aliment.id === id);
  if (index === -1) return null;

  const [aliment] = état.disponibles.splice(index, 1);
  état.réservés.push(aliment);
  sauvegarderEtatAliments(état);
  return état;
}

export function enregistrerModificationsHistorique(
  modifications: ModificationAlimentHistorique[],
): EtatAliments {
  const état = lireEtatAliments();
  const clés = new Set<string>();

  for (const { id, liste } of modifications) {
    const clé = `${liste}:${id}`;
    if (clés.has(clé)) {
      throw new Error('Une modification est présente plusieurs fois.');
    }
    clés.add(clé);

    const alimentsHistorique =
      liste === 'réservés' ? état.réservés : état.déposés;
    if (!alimentsHistorique.some((aliment) => aliment.id === id)) {
      throw new Error('Un aliment sélectionné ne figure plus dans cette liste.');
    }
  }

  for (const { id, liste } of modifications) {
    déplacerAlimentHistorique(état, id, liste);
  }

  sauvegarderEtatAliments(état);
  return état;
}

function déplacerAlimentHistorique(
  état: EtatAliments,
  id: number,
  liste: ListeAlimentHistorique,
) {
  const alimentsHistorique = liste === 'réservés' ? état.réservés : état.déposés;
  const index = alimentsHistorique.findIndex((aliment) => aliment.id === id);
  const [aliment] = alimentsHistorique.splice(index, 1);

  if (liste === 'réservés') {
    if (!état.disponibles.some((item) => item.id === id)) {
      état.disponibles.push(aliment);
    }
    return;
  }

  const indexDisponible = état.disponibles.findIndex((item) => item.id === id);
  if (indexDisponible !== -1) {
    état.disponibles.splice(indexDisponible, 1);
  }
}
