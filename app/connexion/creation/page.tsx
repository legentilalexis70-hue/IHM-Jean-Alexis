import Image from 'next/image';
import FinConnexion from '@/app/ui/fin-connexion';

type PageProps = {
  searchParams: Promise<{ type?: string | string[] }>;
};

export default async function Page({ searchParams }: PageProps) {
  const { type } = await searchParams;
  const selectedType = Array.isArray(type) ? type[0] : type;
  const destination =
    selectedType === '1'
      ? '/echange/ajout'
      : selectedType === '2'
        ? '/echange/vente'
        : '/';

  return (
    <main className="flex min-h-screen">
      <div className="flex min-h-screen w-1/2 flex-col items-center justify-center gap-6 p-16 pb-28">
        <section className="flex w-fit max-w-full items-center justify-center rounded-2xl border-4 border-green-800 bg-transparent px-6 py-4">
          <h1 className="text-center text-2xl font-semibold text-green-800">
            Créez un compte
          </h1>
        </section>
        <form className="flex w-full max-w-md flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="username" className="text-sm text-green-800">
              Prénom
            </label>
            <input
              id="username"
              type="text"
              name="username"
              className="w-full border border-green-800 bg-white px-4 py-2 text-green-900"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="username" className="text-sm text-green-800">
              Nom
            </label>
            <input
              id="username"
              type="text"
              name="username"
              className="w-full border border-green-800 bg-white px-4 py-2 text-green-900"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="username" className="text-sm text-green-800">
              Email
            </label>
            <input
              id="username"
              type="text"
              name="username"
              className="w-full border border-green-800 bg-white px-4 py-2 text-green-900"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="username" className="text-sm text-green-800">
              Nom d'utilisateur
            </label>
            <input
              id="username"
              type="text"
              name="username"
              className="w-full border border-green-800 bg-white px-4 py-2 text-green-900"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="password" className="text-sm text-green-800">
              Mot de passe
            </label>
            <input
              id="password"
              type="password"
              name="password"
              className="w-full border border-green-800 bg-white px-4 py-2 text-green-900"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="password" className="text-sm text-green-800">
              Confirmation du mot de passe
            </label>
            <input
              id="password"
              type="password"
              name="password"
              className="w-full border border-green-800 bg-white px-4 py-2 text-green-900"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="username" className="text-sm text-green-800">
              Localisation
            </label>
            <input
              id="username"
              type="text"
              name="username"
              className="w-full border border-green-800 bg-white px-4 py-2 text-green-900"
            />
          </div>
        </form>
        <FinConnexion
          destination={destination}
          label="Enregistrer"
          className="rounded-full bg-green-800 px-6 py-3 font-bold text-white"
        />
      </div>
      <div className="relative min-h-screen w-1/2">
        <Image
          src="/fond_connexion.png"
          alt=""
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
      </div>
    </main>
  );
}
