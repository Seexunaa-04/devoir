import { useState } from 'react'
import Champ from '../components/Champ.jsx'
import FilmListe from '../components/FilmListe.jsx'

function Films({ films, basculerFavori, supprimerFilm }) {
  const [recherche, setRecherche] = useState('')

  const texte = recherche.trim().toLowerCase()
  const filmsTrouves = films.filter((film) =>
    film.titre.toLowerCase().includes(texte)
  )

  return (
    <section>
      <h1 className="mb-4 text-3xl font-bold">Liste des films</h1>

      <div className="mb-6 max-w-md">
        <Champ
          label="Rechercher par titre"
          type="search"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      {filmsTrouves.length === 0 && <p>Aucun film trouvé.</p>}

      <FilmListe
        films={filmsTrouves}
        basculerFavori={basculerFavori}
        supprimerFilm={supprimerFilm}
      />
    </section>
  )
}

export default Films
