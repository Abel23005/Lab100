import { fetchCharactersSafe } from "@/lib/rick-morty";
import { SimpleCharacter } from "@/types/rick-morty";
import CharacterSearch from "./components/CharacterSearch";

/** SSG: revalida cada hora en dev; en producción sigue siendo estático con caché */
export const revalidate = 3600;

/**
 * Página principal: Server Component (render en servidor).
 * fetch con revalidate = ISR ligero; evita force-cache bloqueado en dev.
 */
async function getCharacters(): Promise<SimpleCharacter[]> {
  const characters = await fetchCharactersSafe({
    next: { revalidate: 3600 },
  });

  return characters.map((c) => ({
    id: c.id,
    name: c.name,
    status: c.status,
    species: c.species,
    type: c.type,
    gender: c.gender,
    image: c.image,
  }));
}

export default async function RickMortyPage() {
  const characters = await getCharacters();

  return (
    <div className="p-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10">
          <h1 className="text-4xl font-bold text-white drop-shadow-lg">
            Personajes de Rick and Morty
          </h1>
          <p className="mt-2 text-gray-300">
            Lista generada en el servidor con{" "}
            <span className="font-semibold text-green-400">SSG</span>{" "}
            (cache: force-cache) · Búsqueda con{" "}
            <span className="font-semibold text-cyan-400">CSR</span>
          </p>
        </header>

        <CharacterSearch characters={characters} />
      </div>
    </div>
  );
}
