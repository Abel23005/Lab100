"use client";

import { useEffect } from "react";
import { IoWarning } from "react-icons/io5";
import Link from "next/link";

export default function Error({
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
      <div className="max-w-md rounded-xl bg-white p-8 text-center shadow-2xl">
        <IoWarning size={64} className="mx-auto text-red-500" />
        <h2 className="mt-4 text-2xl font-bold text-gray-800">
          ¡Algo salió mal!
        </h2>
        <p className="mt-2 text-gray-600">
          No pudimos cargar los datos de la Pokédex. Intenta de nuevo.
        </p>
        {error.digest && (
          <p className="mt-2 text-xs text-gray-400">ID: {error.digest}</p>
        )}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-lg bg-purple-600 px-6 py-2 font-semibold text-white transition hover:bg-purple-700"
          >
            Reintentar
          </button>
          <Link
            href="/pokemon"
            className="rounded-lg border border-purple-600 px-6 py-2 font-semibold text-purple-600 transition hover:bg-purple-50"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
