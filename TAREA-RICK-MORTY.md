# Tarea: Rick and Morty API

## Rutas

| Ruta | Descripción |
|------|-------------|
| `/rick-morty` | Lista de personajes + búsqueda |
| `/rick-morty/[id]` | Detalle de personaje |

## Justificación SSG / ISR / SSR / CSR

### Página principal (`/rick-morty`) — SSG + Server Component

- Se usa un **Server Component** `async`: los datos se obtienen en el **servidor** (capacidad SSR).
- `fetch` con **`cache: 'force-cache'`** fuerza que Next.js **pre-renderice la página en build** (SSG): la lista no cambia en cada visita y mejora el rendimiento.
- **¿Por qué SSG aquí?** La lista completa es estable para la demo; se sirve HTML estático y la API solo se consulta en build (o al invalidar).

### Búsqueda (`CharacterSearch.tsx`) — CSR

- Componente con **`"use client"`**, **`useState`** y **`useEffect`**.
- Filtra en el navegador por **nombre, estado, tipo/especie y género** sin recargar la página.
- **¿Por qué CSR?** La búsqueda en tiempo real requiere interactividad inmediata; filtrar en cliente evita una petición al servidor por cada tecla.

### Detalle (`/rick-morty/[id]`) — ISR + SSG

- **`generateStaticParams`**: pregenera una ruta estática por cada personaje (SSG en build).
- **`next: { revalidate: 864000 }`**: revalidación cada **10 días** (ISR).
- **¿Por qué ISR en detalle?** Los datos del personaje cambian poco; ISR combina velocidad de páginas estáticas con datos actualizados periódicamente sin regenerar todo el sitio.

## Variables opcionales

| Variable | Uso |
|----------|-----|
| `RICK_PREBUILD_COUNT` | Cantidad de páginas de detalle a pregenerar en build (por defecto `826`). Reduce a `50` si el build local falla por rate limit de la API. |

## Despliegue en Vercel

1. Sube el repo a GitHub.
2. En [vercel.com](https://vercel.com) → **Add New Project** → importa el repositorio.
3. Root directory: `next-ssg-isr-app` (si el repo incluye la carpeta LAB completa).
4. Deploy. Las rutas `/rick-morty` y `/rick-morty/[id]` se generan automáticamente.

```bash
cd next-ssg-isr-app
npx vercel
```

## Criterios de evaluación cubiertos

- `revalidate` (10 días) en detalle · `generateStaticParams` en `[id]`
- `async/await` en páginas servidor
- Tailwind CSS en toda la UI
- `useState` / `useEffect` en búsqueda CSR
- Imágenes con `priority={false}` (lazy loading) en la lista
