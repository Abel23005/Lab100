import { Character, CharacterListResponse } from "@/types/rick-morty";

/** 10 días en segundos (ISR del detalle) */
export const CHARACTER_REVALIDATE_SECONDS = 10 * 24 * 60 * 60;

const API_BASE = "https://rickandmortyapi.com/api/character";

const defaultHeaders = {
  Accept: "application/json",
};

export async function fetchWithRetry(
  url: string,
  options?: RequestInit,
  retries = 5
): Promise<Response> {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const res = await fetch(url, {
        ...options,
        headers: { ...defaultHeaders, ...options?.headers },
      });
      if (res.ok) return res;
      if (res.status === 429 || res.status >= 500) {
        await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
        continue;
      }
      lastError = new Error(`HTTP ${res.status}`);
    } catch (err) {
      lastError = err instanceof Error ? err : new Error("Fetch falló");
    }
    await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
  }

  throw lastError ?? new Error("Error al cargar personajes");
}

async function fetchCharacterPage(
  url: string,
  options?: RequestInit
): Promise<CharacterListResponse> {
  const res = await fetchWithRetry(url, options);
  return res.json();
}

/** Primera página (20 personajes) — respaldo rápido si falla la carga completa */
export async function fetchFirstPage(
  options?: RequestInit
): Promise<Character[]> {
  const data = await fetchCharacterPage(API_BASE, options);
  return data.results;
}

/**
 * Obtiene todos los personajes paginando en lotes pequeños
 * para evitar rate limit de la API gratuita.
 */
export async function fetchAllCharacters(
  options?: RequestInit
): Promise<Character[]> {
  const first = await fetchCharacterPage(API_BASE, options);
  const characters: Character[] = [...first.results];
  const totalPages = first.info.pages;

  // En dev menos páginas = carga más rápida (evita rate limit)
  const pagesToLoad =
    process.env.NODE_ENV === "development"
      ? Math.min(totalPages, 8)
      : totalPages;

  if (pagesToLoad <= 1) return characters;

  const pageUrls = Array.from(
    { length: pagesToLoad - 1 },
    (_, i) => `${API_BASE}?page=${i + 2}`
  );

  const batchSize = 3;
  for (let i = 0; i < pageUrls.length; i += batchSize) {
    const batch = pageUrls.slice(i, i + batchSize);
    const results = await Promise.all(
      batch.map((url) => fetchCharacterPage(url, options))
    );
    for (const data of results) {
      characters.push(...data.results);
    }
    if (i + batchSize < pageUrls.length) {
      await new Promise((r) => setTimeout(r, 400));
    }
  }

  return characters;
}

/** Lista completa con respaldo a la primera página */
export async function fetchCharactersSafe(
  options?: RequestInit
): Promise<Character[]> {
  try {
    return await fetchAllCharacters(options);
  } catch (error) {
    console.error("fetchAllCharacters falló, usando primera página:", error);
    return fetchFirstPage(options);
  }
}
