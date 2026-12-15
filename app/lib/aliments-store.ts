'use client';

import alimentsInitiaux, {
  aliments_déposés,
  aliments_réservés,
  type AlimentData,
  type AlimentType,
  type ListeAlimentHistorique,
  type ModificationAlimentHistorique,
} from '@/app/lib/aliments';

export interface EtatAliments {
  disponibles: AlimentData[];
  déposés: AlimentData[];
  réservés: AlimentData[];
}

const CLE_STOCKAGE = 'projet-ihm:aliments:v1';

interface EtatPersisté {
  état: EtatAliments;
  graines: EtatAliments;
}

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
  const aliment = value as Record<string, unknown>;
  return (
    typeof aliment.id === 'number' &&
    Number.isInteger(aliment.id) &&
    typeof aliment.name === 'string' &&
    (aliment.publié === undefined || typeof aliment.publié === 'boolean') &&
    Array.isArray(aliment.attributes) &&
    aliment.attributes.every(
      (attribute: unknown) => {
        if (typeof attribute !== 'object' || attribute === null) return false;
        const values = attribute as Record<string, unknown>;
        return typeof values.label === 'string' && typeof values.value === 'string';
      },
    )
  );
}

function estEtatAliments(value: unknown): value is EtatAliments {
  if (typeof value !== 'object' || value === null) return false;
  const etat = value as Record<string, unknown>;
  return (
    Array.isArray(etat.disponibles) &&
    etat.disponibles.every(estAlimentData) &&
    Array.isArray(etat.déposés) &&
    etat.déposés.every(estAlimentData) &&
    Array.isArray(etat.réservés) &&
    etat.réservés.every(estAlimentData)
  );
}

function estEtatPersisté(value: unknown): value is EtatPersisté {
  if (typeof value !== 'object' || value === null) return false;
  const état = value as Record<string, unknown>;
  return estEtatAliments(état.état) && estEtatAliments(état.graines);
}

function étatVide(): EtatAliments {
  return { disponibles: [], déposés: [], réservés: [] };
}

function contientId(état: EtatAliments, id: number): boolean {
  return [...état.disponibles, ...état.déposés, ...état.réservés].some(
    (aliment) => aliment.id === id,
  );
}

function fusionnerGraines(
  état: EtatAliments,
  anciennesGraines: EtatAliments,
  grainesActuelles: EtatAliments,
): boolean {
  let modifié = false;

  for (const liste of ['disponibles', 'déposés', 'réservés'] as const) {
    for (const aliment of grainesActuelles[liste]) {
      const ancien = anciennesGraines[liste].find((item) => item.id === aliment.id);
      if (!ancien) {
        const existeDansCetteListe = état[liste].some(
          (item) => item.id === aliment.id,
        );
        if (
          !existeDansCetteListe &&
          (liste === 'déposés' || !contientId(état, aliment.id))
        ) {
          état[liste].push({
            ...aliment,
            attributes: aliment.attributes.map((attribute) => ({ ...attribute })),
          });
          modifié = true;
        }
        continue;
      }

      if (JSON.stringify(ancien) !== JSON.stringify(aliment)) {
        for (const alimentsDeLaListe of [
          état.disponibles,
          état.déposés,
          état.réservés,
        ]) {
          const index = alimentsDeLaListe.findIndex((item) => item.id === aliment.id);
          if (index !== -1) {
            alimentsDeLaListe[index] = {
              ...aliment,
              attributes: aliment.attributes.map((attribute) => ({ ...attribute })),
            };
            modifié = true;
          }
        }
      }
    }
  }

  return modifié;
}

export function lireEtatAliments(): EtatAliments {
  const données = window.sessionStorage.getItem(CLE_STOCKAGE);
  const grainesActuelles = etatInitial();
  if (données === null) {
    sauvegarderEtatAliments(grainesActuelles, grainesActuelles);
    return grainesActuelles;
  }

  let étatInconnu: unknown;
  try {
    étatInconnu = JSON.parse(données);
  } catch {
    throw new Error('Les données des aliments enregistrées dans ce navigateur sont illisibles.');
  }

  let état: EtatAliments;
  let anciennesGraines: EtatAliments;
  let ancienFormat: boolean;
  if (estEtatAliments(étatInconnu)) {
    état = étatInconnu;
    anciennesGraines = étatVide();
    ancienFormat = true;
  } else if (estEtatPersisté(étatInconnu)) {
    état = étatInconnu.état;
    anciennesGraines = étatInconnu.graines;
    ancienFormat = false;
  } else {
    throw new Error('Les données des aliments enregistrées dans ce navigateur sont invalides.');
  }

  const grainesModifiées = fusionnerGraines(
    état,
    anciennesGraines,
    grainesActuelles,
  );

  if (ancienFormat || grainesModifiées) {
    sauvegarderEtatAliments(état, grainesActuelles);
  }

  return état;
}

function sauvegarderEtatAliments(état: EtatAliments, graines = etatInitial()) {
  window.sessionStorage.setItem(CLE_STOCKAGE, JSON.stringify({ état, graines }));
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

export function ajouterAlimentDéposé({
  name,
  type,
  peremption,
  quantite,
  etat,
}: {
  name: string;
  type: AlimentType;
  peremption: string;
  quantite: string;
  etat: string;
}): EtatAliments {
  const nom = name.trim();
  if (!nom) {
    throw new Error('Le nom de l’aliment est obligatoire.');
  }

  const état = lireEtatAliments();
  const alimentsExistants = [
    ...état.disponibles,
    ...état.déposés,
    ...état.réservés,
  ];
  const id =
    alimentsExistants.reduce(
      (idMax, aliment) => Math.max(idMax, aliment.id),
      0,
    ) + 1;

  état.déposés.push({
    id,
    name: nom,
    type,
    attributes: [
      { label: 'Location', value: 'CN008' },
      { label: 'Peremption', value: peremption.trim() },
      { label: 'Quantité', value: quantite.trim() },
      { label: 'Etat', value: etat.trim() },
    ],
  });

  sauvegarderEtatAliments(état);
  return état;
}

export function publierAlimentsDéposés(): EtatAliments {
  const état = lireEtatAliments();

  for (const aliment of état.déposés) {
    if (estAlimentPublié(état, aliment)) {
      aliment.publié = true;
      continue;
    }

    état.disponibles.push({
      ...aliment,
      attributes: aliment.attributes.map((attribute) => ({ ...attribute })),
    });
    aliment.publié = true;
  }

  sauvegarderEtatAliments(état);
  return état;
}

export function estAlimentPublié(état: EtatAliments, aliment: AlimentData): boolean {
  return (
    aliment.publié === true ||
    état.disponibles.some((disponible) => disponible.id === aliment.id) ||
    état.réservés.some((réservé) => réservé.id === aliment.id)
  );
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
