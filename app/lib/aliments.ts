export type AlimentType = 'Fruits et Légumes' | 'Féculents' | 'Viandes' | 'Autre';

export interface AlimentData {
  id: number;
  name: string;
  type?: AlimentType;
  publié?: boolean;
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
    name: 'Choux-fleurs',
    type: 'Fruits et Légumes',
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
    name: 'Haricots verts',
    type: 'Fruits et Légumes',
    attributes: [
      { label: 'Location', value: 'CS215' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'acheté il y a 2 jours' },
      { label: 'Quantité', value: '300g' },
    ]
  },
  {
    id: 3,
    name: 'Choux-fleurs',
    type: 'Fruits et Légumes',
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
    type: 'Féculents',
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
    type: 'Féculents',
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
    type: 'Viandes',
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
    type: 'Fruits et Légumes',
    attributes: [
      { label: 'Location', value: 'CN224' },
      { label: 'Quantité', value: '4 pièces' },
    ],
  },
  {
    id: 11,
    name: 'Tomates',
    type: 'Fruits et Légumes',
    attributes: [
      { label: 'Location', value: 'CN224' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'acheté il y a 2 jours' },
      { label: 'Quantité', value: '500g' },
    ],
  },
  {
    id: 12,
    name: 'Carottes',
    type: 'Fruits et Légumes',
    attributes: [
      { label: 'Location', value: 'CS215' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'acheté il y a 3 jours' },
      { label: 'Quantité', value: '4 pièces' },
    ],
  },
  {
    id: 13,
    name: 'Courgettes',
    type: 'Fruits et Légumes',
    attributes: [
      { label: 'Location', value: 'BS3' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'acheté hier' },
      { label: 'Quantité', value: '2 pièces' },
    ],
  },
  {
    id: 14,
    name: 'Riz',
    type: 'Féculents',
    attributes: [
      { label: 'Location', value: 'CN224' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'à consommer de préférence avant 2027' },
      { label: 'Quantité', value: '1kg' },
    ],
  },
  {
    id: 15,
    name: 'Lentilles',
    type: 'Féculents',
    attributes: [
      { label: 'Location', value: 'AS2' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'à consommer de préférence avant 2027' },
      { label: 'Quantité', value: '500g' },
    ],
  },
  {
    id: 16,
    name: 'Œufs',
    type: 'Autre',
    attributes: [
      { label: 'Location', value: 'CS215' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'à consommer avant le 20/12/2026' },
      { label: 'Quantité', value: '6 pièces' },
    ],
  },
  {
    id: 17,
    name: 'Poires',
    type: 'Fruits et Légumes',
    attributes: [
      { label: 'Location', value: 'CN224' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'achetées hier' },
      { label: 'Quantité', value: '3 pièces' },
    ],
  },
  {
    id: 18,
    name: 'Poivrons',
    type: 'Fruits et Légumes',
    attributes: [
      { label: 'Location', value: 'BS3' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'achetés il y a 2 jours' },
      { label: 'Quantité', value: '2 pièces' },
    ],
  },
  {
    id: 19,
    name: 'Oignons',
    type: 'Fruits et Légumes',
    attributes: [
      { label: 'Location', value: 'CS215' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'achetés il y a 4 jours' },
      { label: 'Quantité', value: '4 pièces' },
    ],
  },
  {
    id: 20,
    name: 'Quinoa',
    type: 'Féculents',
    attributes: [
      { label: 'Location', value: 'CN224' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'à consommer de préférence avant 2027' },
      { label: 'Quantité', value: '400g' },
    ],
  },
  {
    id: 21,
    name: 'Semoule',
    type: 'Féculents',
    attributes: [
      { label: 'Location', value: 'AS2' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'à consommer de préférence avant 2027' },
      { label: 'Quantité', value: '500g' },
    ],
  },
  {
    id: 22,
    name: 'Dinde',
    type: 'Viandes',
    attributes: [
      { label: 'Location', value: 'AS2' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'à consommer avant le 18/12/2026' },
      { label: 'Quantité', value: '2 escalopes' },
    ],
  },
  {
    id: 23,
    name: 'Fromage',
    type: 'Autre',
    attributes: [
      { label: 'Location', value: 'CS215' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'à consommer avant le 22/12/2026' },
      { label: 'Quantité', value: '200g' },
    ],
  },
  {
    id: 24,
    name: 'Yaourts',
    type: 'Autre',
    attributes: [
      { label: 'Location', value: 'CN224' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'à consommer avant le 21/12/2026' },
      { label: 'Quantité', value: '4 pots' },
    ],
  },

]
export const aliments_déposés: AlimentData[] = [
  {
    id: 5,
    name: 'Patates',
    type: 'Féculents',
    attributes: [
      { label: 'Location', value: 'AS2' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'acheté il y a 2 jours' },
      { label: 'Quantité', value: '300g' },
    ]
  },
];

export const aliments_réservés: AlimentData[] = [
  {
    id: 8,
    name: 'Boeuf',
    type: 'Viandes',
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
    type: 'Féculents',
    attributes: [
      { label: 'Location', value: 'AS2' },
      { label: 'Etat', value: '' },
      { label: 'Peremption', value: 'acheté il y a 2 jours' },
      { label: 'Quantité', value: '300g' },
    ]
  }
];

export default aliments;
