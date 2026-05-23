import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import {
  CHARACTER_REVALIDATE_SECONDS,
  fetchAllCharacters,
  fetchWithRetry,
} from "@/lib/rick-morty";
import { Character } from "@/types/rick-morty";

export const dynamicParams = true;

interface CharacterPageProps {
  params: Promise<{ id: string }>;
}

async function getCharacter(id: string): Promise<Character> {
  try {
    const res = await fetchWithRetry(
      `https://rickandmortyapi.com/api/character/${id}`,
      { next: { revalidate: CHARACTER_REVALIDATE_SECONDS } }
    );
    if (res.status === 404) notFound();
    return res.json();
  } catch {
    notFound();
  }
}

export async function generateStaticParams() {
  const characters = await fetchAllCharacters({ cache: "force-cache" });
  const prebuildCount = Number(process.env.RICK_PREBUILD_COUNT ?? "826");
  return characters.slice(0, prebuildCount).map((character) => ({
    id: String(character.id),
  }));
}

export async function generateMetadata({
  params,
}: CharacterPageProps): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Personaje #${id} - Rick and Morty`,
    description: `Detalle del personaje con ID ${id}`,
  };
}

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="border-b border-green-500/20 py-3 last:border-0">
      <dt className="text-sm font-medium text-green-400">{label}</dt>
      <dd className="mt-1 text-white capitalize">{value || "—"}</dd>
    </div>
  );
}

export default async function CharacterDetailPage({
  params,
}: CharacterPageProps) {
  const { id } = await params;
  const character = await getCharacter(id);

  return (
    <div className="p-8">
      <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-green-500/30 bg-slate-900/90 shadow-2xl">
        <div className="bg-linear-to-r from-green-900 to-cyan-900 p-8 md:flex md:items-center md:gap-8">
          <Image
            src={character.image}
            alt={character.name}
            width={200}
            height={200}
            className="mx-auto rounded-xl border-4 border-green-400/50 md:mx-0"
            priority
          />
          <div className="mt-6 text-center md:mt-0 md:text-left">
            <h1 className="text-4xl font-bold text-white">{character.name}</h1>
            <p className="mt-2 text-xl text-green-300">ID #{character.id}</p>
          </div>
        </div>

        <dl className="p-8">
          <DetailRow label="Estado (status)" value={character.status} />
          <DetailRow label="Especie (species)" value={character.species} />
          <DetailRow label="Tipo (type)" value={character.type} />
          <DetailRow label="Género (gender)" value={character.gender} />
          <DetailRow label="Origen" value={character.origin.name} />
          <DetailRow label="Ubicación" value={character.location.name} />
          <DetailRow
            label="Episodios"
            value={`${character.episode.length} episodio(s)`}
          />
          <DetailRow label="URL API" value={character.url} />
          <DetailRow
            label="Creado"
            value={new Date(character.created).toLocaleString("es-ES")}
          />
        </dl>

        <div className="border-t border-green-500/20 bg-black/30 p-6">
          <h3 className="mb-2 font-semibold text-cyan-400">
            Lista de episodios (URLs)
          </h3>
          <ul className="max-h-40 overflow-y-auto text-xs text-gray-400">
            {character.episode.map((ep) => (
              <li key={ep} className="truncate py-0.5">
                {ep}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-black/40 p-6">
          <Link
            href="/rick-morty"
            className="inline-block rounded-lg bg-green-600 px-6 py-3 font-bold text-white transition hover:bg-green-500"
          >
            ← Volver a la lista
          </Link>
        </div>
      </div>
    </div>
  );
}
