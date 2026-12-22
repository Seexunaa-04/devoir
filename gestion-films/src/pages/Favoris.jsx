import FilmListe from '../components/FilmListe.jsx'

function Favoris({ films, basculerFavori, supprimerFilm }) {
  return (
    <section>
      <h1 className="mb-4 text-3xl font-bold">Films favoris</h1>

      {films.length === 0 && <p>Aucun film en favori.</p>}

      <FilmListe
        films={films}
        basculerFavori={basculerFavori}
        supprimerFilm={supprimerFilm}
      />
    </section>
  )
}

export default Favoris
