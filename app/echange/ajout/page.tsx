import { Intel_One_Mono } from 'next/font/google';
import aliments, {
  aliments_déposés,
  aliments_réservés,
  type AlimentType,
} from '@/app/lib/aliments';
import AjoutAliment from '@/app/echange/ajout/ajout-aliment';

const intelOneMono = Intel_One_Mono({
  subsets: ['latin'],
  weight: '700',
});

const typesAliment: AlimentType[] = [
  'Fruits et Légumes',
  'Féculents',
  'Viandes',
  'Autre',
];

const alimentsConnus = [...aliments, ...aliments_déposés, ...aliments_réservés].map(
  ({ name, type }) => ({ name, type }),
);

export default function Page() {
  return (
    <main className="relative flex min-h-screen flex-col px-6 pt-8 pb-36 md:px-12 lg:px-20">
      <h1
        className={`${intelOneMono.className} text-left text-[clamp(2.5rem,5vw,65px)] font-bold leading-tight text-green-800`}
      >
        AJOUTER UN ALIMENT
      </h1>
      <AjoutAliment alimentsConnus={alimentsConnus} typesAliment={typesAliment} />
    </main>
  );
}
