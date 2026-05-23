import Link from "next/link";
import { IoGameController } from "react-icons/io5";
import { GiPortal } from "react-icons/gi";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-linear-to-br from-slate-900 via-purple-950 to-green-950 p-8">
      <h1 className="text-center text-4xl font-bold text-white">
        Laboratorio Next.js
      </h1>
      <p className="max-w-md text-center text-gray-300">
        SSG · ISR · SSR · CSR — Pokédex y Rick & Morty
      </p>
      <div className="flex flex-col gap-4 sm:flex-row">
        <Link
          href="/pokemon"
          className="flex items-center gap-3 rounded-xl bg-purple-600 px-8 py-4 font-bold text-white transition hover:bg-purple-500"
        >
          <IoGameController size={28} />
          Pokédex (ISR)
        </Link>
        <Link
          href="/rick-morty"
          className="flex items-center gap-3 rounded-xl bg-green-600 px-8 py-4 font-bold text-white transition hover:bg-green-500"
        >
          <GiPortal size={28} />
          Rick & Morty (Tarea)
        </Link>
      </div>
    </div>
  );
}
