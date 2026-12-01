'use client';

import type { AlimentData } from '@/app/lib/aliments';

type AlimentInputProps = {
  alimentsConnus: Pick<AlimentData, 'name' | 'type'>[];
  nom: string;
  onNomChange: (nom: string) => void;
  onSelect: (aliment: Pick<AlimentData, 'name' | 'type'>) => void;
};

export default function AlimentInput({
  alimentsConnus,
  nom,
  onNomChange,
  onSelect,
}: AlimentInputProps) {
  const recherche = nom.trim().toLowerCase();
  const suggestions = recherche
    ? Array.from(
        new Map(
          alimentsConnus
            .filter(
              (aliment) =>
                aliment.name.toLowerCase().startsWith(recherche) &&
                aliment.name.toLowerCase() !== recherche,
            )
            .map((aliment) => [
              `${aliment.name.toLowerCase()}-${aliment.type ?? ''}`,
              aliment,
            ]),
        ).values(),
      )
    : [];

  return (
    <>
      <input
        id="aliment"
        name="aliment"
        type="text"
        value={nom}
        onChange={(event) => onNomChange(event.target.value)}
        required
        autoComplete="off"
        aria-autocomplete="list"
        aria-controls="suggestions-aliments"
        aria-expanded={suggestions.length > 0}
        placeholder="Exemples : Pommes, Chou-fleur"
        className="w-full border-2 border-green-800 bg-white px-4 py-2 text-green-900 placeholder:text-gray-400"
      />
      {suggestions.length > 0 && (
        <ul
          id="suggestions-aliments"
          aria-label="Suggestions d’aliments"
          className="max-h-48 w-full overflow-y-auto border-2 border-t-0 border-green-800 bg-white"
        >
          {suggestions.map((aliment) => (
            <li key={`${aliment.name}-${aliment.type ?? ''}`}>
              <button
                type="button"
                onClick={() => onSelect(aliment)}
                className="flex w-full items-center justify-between gap-4 px-4 py-2 text-left text-green-900 hover:bg-gray-100"
              >
                <span>{aliment.name}</span>
                {aliment.type && (
                  <span className="text-sm text-gray-500">{aliment.type}</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
