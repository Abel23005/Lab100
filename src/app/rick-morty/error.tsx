"use client";

import { useEffect } from "react";
import Link from "next/link";
import { IoWarning } from "react-icons/io5";

export default function RickMortyError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center p-8">
      <div className="max-w-md rounded-xl border border-red-500/40 bg-slate-900/90 p-8 text-center">
        <IoWarning size={64} className="mx-auto text-red-400" />
        <h2 className="mt-4 text-2xl font-bold text-white">
          No se pudo cargar la lista
        </h2>
        <p className="mt-2 text-gray-400">
          La API de Rick and Morty no respondió. Espera unos segundos e
          inténtalo de nuevo.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-lg bg-green-600 px-6 py-2 font-bold text-white hover:bg-green-500"
          >
            Reintentar
          </button>
          <Link
            href="/"
            className="rounded-lg border border-green-500 px-6 py-2 font-bold text-green-400 hover:bg-green-950"
          >
            Ir al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
