import { ReactNode } from "react";
import { Metadata } from "next";
import Link from "next/link";
import { GiPortal } from "react-icons/gi";

export const metadata: Metadata = {
  title: "Rick and Morty - Next.js",
  description: "Explora personajes del multiverso",
};

interface RickMortyLayoutProps {
  children: ReactNode;
}

export default function RickMortyLayout({ children }: RickMortyLayoutProps) {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-green-950 to-cyan-950">
      <nav className="sticky top-0 z-50 border-b border-green-500/30 bg-black/40 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link
            href="/rick-morty"
            className="flex items-center gap-2 text-xl font-bold text-green-400 transition hover:text-cyan-300"
          >
            <GiPortal size={28} />
            Rick & Morty
          </Link>
          <Link
            href="/"
            className="text-sm text-gray-300 transition hover:text-white"
          >
            Inicio
          </Link>
        </div>
      </nav>
      {children}
    </div>
  );
}
