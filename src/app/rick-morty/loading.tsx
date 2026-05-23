export default function RickMortyLoading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center p-8">
      <div className="text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-green-500 border-t-transparent" />
        <p className="mt-4 text-lg text-green-400">
          Cargando personajes del multiverso...
        </p>
      </div>
    </div>
  );
}
