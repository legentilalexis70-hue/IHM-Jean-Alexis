import Link from 'next/link';

export default function Page() {
  const cauliflowerImages = Array.from({ length: 32 }, (_, index) => index);
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-16 px-6 pb-12">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 flex h-20 items-center gap-8 overflow-hidden">
        {cauliflowerImages.map((index) => (
          <img
            key={index}
            src="/chou-fleur-mignon.png"
            alt=""
            className="h-[60px] w-[60px] shrink-0 object-contain"
          />
        ))}
      </div>
      <section className="flex h-50 w-full max-w-2xl items-center justify-center rounded-2xl border-4 border-green-800 bg-transparent p-12">
        <h1 className="text-center text-2xl font-semibold text-green-800">
          Réduisons le gaspillage
          <br />
          <br />
          Donnez les aliments que vous n'allez pas manger ou récupérez de la nourriture gratuite
        </h1>
      </section>
      <div className="flex flex-row gap-28">
        <Link
         href="/connexion"
         className="rounded-lg bg-green-800 px-6 py-3 font-medium text-white">
          Déposer des aliments
        </Link>
        <Link
         href="/connexion"
         className="rounded-lg bg-green-800 px-6 py-3 font-medium text-white">
          Récupérer des aliments
        </Link>
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 flex h-20 items-center gap-8 overflow-hidden">
        {cauliflowerImages.map((index) => (
          <img
            key={index}
            src="/chou-fleur-mignon.png"
            alt=""
            className="h-[60px] w-[60px] shrink-0 object-contain"
          />
        ))}
      </div>
    </main>
  );  
}
