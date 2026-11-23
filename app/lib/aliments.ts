export type AlimentType = 'Fruit et Légume' | 'Féculent' | 'Viande' | 'Autre';

export interface AlimentData {
  id: number;
  name: string;
  type?: AlimentType;
  imageSrc?: string;
  imageAlt?: string;
  attributes: { label: string; value: string }[];
}

export type ListeAlimentHistorique = 'déposés' | 'réservés';

export interface ModificationAlimentHistorique {
  id: number;
  liste: ListeAlimentHistorique;
}

const aliments: AlimentData[] = [
  {
    id: 1,
    name: 'Chou fleur',
    type: 'Fruit et Légume',
    imageSrc: '/chou-fleur-mignon.png',
    imageAlt: 'Chou-fleur',
    attributes: [
      { label: 'Location', value: 'CN224' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'acheté il y a 1 semaine' },
      { label: 'Quantité', value: '200g' },
    ],
  },
  {
    id: 2,
    name: 'haricots verts',
    type: 'Fruit et Légume',
    attributes: [
      { label: 'Location', value: 'CS215' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'acheté il y a 2 jours' },
      { label: 'Quantité', value: '300g' },
    ]
  },
  {
    id: 3,
    name: 'Chou fleur',
    type: 'Fruit et Légume',
    imageSrc: '/chou-fleur-mignon.png',
    imageAlt: 'Chou-fleur',
    attributes: [
      { label: 'Location', value: 'BS3' },
      { label: 'Etat', value: 'Quelques imperfections' },
      { label: 'Peremption', value: 'acheté il y a 3 jours' },
      { label: 'Quantité', value: 'Entier' },
    ]
  },
  {
    id: 4,
    name: 'Pates',
    type: 'Féculent',
    attributes: [
      { label: 'Location', value: 'CN224' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'acheté il y a 1 semaine' },
      { label: 'Quantité', value: '500g' },
    ]
  },
  {
    id: 5,
    name: 'Patates',
    type: 'Féculent',
    attributes: [
      { label: 'Location', value: 'AS2' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'acheté il y a 2 jours' },
      { label: 'Quantité', value: '300g' },
    ]
  },
  {
    id: 6,
    name: 'Poulet',
    type: 'Viande',
    attributes: [
      { label: 'Location', value: 'AS2' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'acheté il y a 2 jours' },
      { label: 'Quantité', value: '300g' },
    ]
  },
  {
    id: 7,
    name: 'Chocolat',
    type: 'Autre',
    attributes: [
      { label: 'Location', value: 'AS2' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: '10/12/2026' },
      { label: 'Quantité', value: '100g' },
    ]
  },
  {
    id: 10,
    name: 'Pommes',
    type: 'Fruit et Légume',
    attributes: [
      { label: 'Location', value: 'CN224' },
      { label: 'Quantité', value: '4 pièces' },
    ],
  },

]
export const aliments_déposés: AlimentData[] = [
  {
    id: 10,
    name: 'Pommes',
    type: 'Fruit et Légume',
    attributes: [
      { label: 'Location', value: 'CN224' },
      { label: 'Quantité', value: '4 pièces' },
    ],
  },
  {
    id: 11,
    name: 'Carottes',
    type: 'Fruit et Légume',
    attributes: [
      { label: 'Location', value: 'CS215' },
      { label: 'Quantité', value: '500g' },
    ],
  },
];

export const aliments_réservés: AlimentData[] = [
  {
    id: 8,
    name: 'Boeuf',
    type: 'Viande',
    attributes: [
      { label: 'Location', value: 'AS2' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'acheté il y a 2 jours' },
      { label: 'Quantité', value: '300g' },
    ]
  },
  {
    id: 9,
    name: 'Riz',
    type: 'Féculent',
    attributes: [
      { label: 'Location', value: 'AS2' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'acheté il y a 2 jours' },
      { label: 'Quantité', value: '300g' },
    ]
  }
];

export default aliments;