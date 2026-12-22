function FilmCard({ film, basculerFavori, supprimerFilm }) {
  const { id, titre, realisateur, annee, genre, note, image, favori } = film

  return (
    <article className="flex flex-col overflow-hidden rounded-lg bg-white shadow">
      <img
        src={image}
        alt={`Affiche du film ${titre}`}
        className="aspect-3/4 w-full bg-slate-200 object-cover"
      />

      <div className="flex flex-1 flex-col gap-1 p-4">
        <h2 className="text-lg font-bold wrap-anywhere">{titre}</h2>
        <p>Réalisateur : {realisateur}</p>
        <p>Année : {annee}</p>
        <p>Genre : {genre}</p>
        <p>Note : {note}/10</p>

        <div className="mt-auto flex flex-col gap-2 pt-3">
          <button
            type="button"
            onClick={() => basculerFavori(id)}
            className="cursor-pointer rounded bg-amber-300 px-3 py-2 hover:bg-amber-400"
          >
            {favori ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          </button>
          <button
            type="button"
            onClick={() => supprimerFilm(id)}
            className="cursor-pointer rounded bg-red-700 px-3 py-2 text-white hover:bg-red-800"
          >
            Supprimer
          </button>
        </div>
      </div>
    </article>
  )
}

export default FilmCard
