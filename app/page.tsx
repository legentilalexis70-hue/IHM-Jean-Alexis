import Image from 'next/image';
import Link from 'next/link';
import { Intel_One_Mono, Inter } from 'next/font/google';

const intelOneMono = Intel_One_Mono({
  subsets: ['latin'],
  weight: '700',
});

const inter = Inter({
  subsets: ['latin'],
  weight: '700',
});

export default function Page() {
  const cauliflowerImages = Array.from({ length: 32 }, (_, index) => index);

  return (
    <main className="relative flex min-h-screen flex-col justify-center gap-10 overflow-hidden px-6 py-36 md:px-12 lg:px-20">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 flex h-28 items-center gap-14 overflow-hidden"
      >
        {cauliflowerImages.map((index) => (
          <img
            key={`top-${index}`}
            src="/chou-fleur-mignon.png"
            alt=""
            className="h-[80px] w-[80px] shrink-0 object-contain"
          />
        ))}
      </div>
      <h1
        className={`${intelOneMono.className} text-left text-[clamp(2.5rem,5vw,65px)] font-bold leading-tight text-green-800`}
      >
        LE MARCHÉ INSALIEN
      </h1>
      <section className="grid items-center gap-8 lg:grid-cols-[3fr_2fr] lg:gap-12">
        <div
          className={`${inter.className} text-left text-[clamp(1.15rem,1.9vw,32px)] font-bold leading-snug text-green-900`}
        >
          <p>Il vous reste quelques tomates que vous n’allez pas manger ?</p>
          <p className="mt-4">
            Vous avez rapidement besoin d’un oignon pour votre recette ?
          </p>
          <p className="mt-4">
            Déposez les aliments que vous avez en trop et récupérez la nourriture
            proposée par les autres utilisateurs et tout cela gratuitement ! Ce
            service est proposé exclusivement dans les résidences INSA.
          </p>
          <p className="mt-4">Ensemble réduisons le gaspillage</p>
        </div>
        <Image
          src="/food_sharing.jpg"
          alt="Des personnes partagent des aliments"
          width={539}
          height={360}
          priority
          className="h-auto w-full max-w-[700px] justify-self-end rounded-2xl object-cover"
        />
      </section>
      <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row sm:gap-40 lg:gap-52">
        <Link
          href="/connexion?type=1"
          className="rounded-lg bg-green-800 px-10 py-5 text-center text-xl font-semibold text-white"
        >
          Déposer des aliments
        </Link>
        <Link
          href="/connexion?type=2"
          className="rounded-lg bg-green-800 px-10 py-5 text-center text-xl font-semibold text-white"
        >
          Récupérer des aliments
        </Link>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 flex h-20 items-center gap-14 overflow-hidden"
      >
        {cauliflowerImages.map((index) => (
          <img
            key={`bottom-${index}`}
            src="/chou-fleur-mignon.png"
            alt=""
            className="h-[80px] w-[80px] shrink-0 object-contain"
          />
        ))}
      </div>
    </main>
  );
}
