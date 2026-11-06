export type AlimentType = 'Fruit et Légume' | 'Féculent' | 'Viande' | 'Autre';

interface AlimentData {
  id: number;
  name: string;
  type?: AlimentType;
  attributes: { label: string; value: string }[];
}

const aliments: AlimentData[] = [
  {
    id: 1,
    name: 'Chou fleur',
    type: 'Fruit et Légume',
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
  }

]

let  pictogrammes = [
  {
    name: 'Chou fleur',
    imageSrc: '/images/chou-fleur.jpg',
    imageAlt: 'Image du chou fleur',
  },
  {
    name: 'Aliment à définir',
    imageSrc: '/images/aliment-a-definir.jpg',
    imageAlt: 'Image de l’aliment à définir',
  }
]

export default aliments;