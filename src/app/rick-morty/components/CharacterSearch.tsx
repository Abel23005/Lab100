"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { SimpleCharacter } from "@/types/rick-morty";
import { IoSearch } from "react-icons/io5";

interface CharacterSearchProps {
  characters: SimpleCharacter[];
}

const STATUS_OPTIONS = ["", "Alive", "Dead", "unknown"];
const GENDER_OPTIONS = ["", "Female", "Male", "Genderless", "unknown"];

export default function CharacterSearch({ characters }: CharacterSearchProps) {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");
  const [gender, setGender] = useState("");
  const [filtered, setFiltered] = useState<SimpleCharacter[]>(characters);

  useEffect(() => {
    const nameLower = name.toLowerCase().trim();
    const typeLower = type.toLowerCase().trim();

    const result = characters.filter((character) => {
      const matchName =
        !nameLower || character.name.toLowerCase().includes(nameLower);
      const matchStatus = !status || character.status === status;
      const matchGender = !gender || character.gender === gender;
      const matchType =
        !typeLower ||
        character.type.toLowerCase().includes(typeLower) ||
        character.species.toLowerCase().includes(typeLower);

      return matchName && matchStatus && matchType && matchGender;
    });

    setFiltered(result);
  }, [name, status, type, gender, characters]);

  return (
    <div>
      <div className="mb-8 rounded-xl border border-green-500/30 bg-black/40 p-6 backdrop-blur-sm">
        <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-green-400">
          <IoSearch size={24} />
          Búsqueda en tiempo real (CSR)
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1 block text-sm text-gray-300">Nombre</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej: Rick"
              className="w-full rounded-lg border border-green-500/40 bg-slate-900 px-3 py-2 text-white outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-gray-300">Estado</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full rounded-lg border border-green-500/40 bg-slate-900 px-3 py-2 text-white outline-none focus:border-cyan-400"
            >
              <option value="">Todos</option>
              {STATUS_OPTIONS.filter(Boolean).map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm text-gray-300">
              Tipo / Especie
            </label>
            <input
              type="text"
              value={type}
              onChange={(e) => setType(e.target.value)}
              placeholder="Ej: Human, Alien"
              className="w-full rounded-lg border border-green-500/40 bg-slate-900 px-3 py-2 text-white outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-gray-300">Género</label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full rounded-lg border border-green-500/40 bg-slate-900 px-3 py-2 text-white outline-none focus:border-cyan-400"
            >
              <option value="">Todos</option>
              {GENDER_OPTIONS.filter(Boolean).map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
        </div>
        <p className="mt-3 text-sm text-gray-400">
          {filtered.length} personaje(s) encontrado(s)
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((character) => (
          <Link
            key={character.id}
            href={`/rick-morty/${character.id}`}
            className="group transform transition hover:scale-105"
          >
            <div className="overflow-hidden rounded-xl border border-green-500/20 bg-slate-900/80 shadow-lg transition group-hover:border-cyan-400/50 group-hover:shadow-cyan-500/20">
              <Image
                src={character.image}
                alt={character.name}
                width={300}
                height={300}
                className="h-48 w-full object-cover"
                priority={false}
              />
              <div className="p-4">
                <h3 className="font-bold text-white">{character.name}</h3>
                <p className="text-sm text-green-400">{character.status}</p>
                <p className="text-xs text-gray-400">
                  {character.species}
                  {character.type ? ` · ${character.type}` : ""}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-gray-400">
          No hay personajes con esos filtros.
        </p>
      )}
    </div>
  );
}
