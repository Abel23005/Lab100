import Link from "next/link";
import { IoSearch } from "react-icons/io5";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center p-8">
      <div className="max-w-md rounded-xl bg-white p-8 text-center shadow-2xl">
        <IoSearch size={64} className="mx-auto text-purple-600" />
        <h2 className="mt-4 text-2xl font-bold text-gray-800">
          Pokémon no encontrado
        </h2>
        <p className="mt-2 text-gray-600">
          El Pokémon que buscas no existe en esta Pokédex.
        </p>
        <p className="mt-1 text-sm text-gray-400">Error 404</p>
        <Link
          href="/pokemon"
          className="mt-6 inline-block rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition hover:bg-purple-700"
        >
          Volver a la lista
        </Link>
      </div>
    </div>
  );
}
