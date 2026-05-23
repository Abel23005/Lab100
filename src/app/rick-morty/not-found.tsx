import Link from "next/link";
import { GiPortal } from "react-icons/gi";

export default function RickMortyNotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center p-8">
      <div className="max-w-md rounded-xl border border-green-500/30 bg-slate-900/90 p-8 text-center">
        <GiPortal size={64} className="mx-auto text-green-400" />
        <h2 className="mt-4 text-2xl font-bold text-white">
          Personaje no encontrado
        </h2>
        <p className="mt-2 text-gray-400">
          Ese personaje no existe en el multiverso.
        </p>
        <Link
          href="/rick-morty"
          className="mt-6 inline-block rounded-lg bg-green-600 px-6 py-2 font-bold text-white hover:bg-green-500"
        >
          Volver a la lista
        </Link>
      </div>
    </div>
  );
}
