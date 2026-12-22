import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import filmsInitiaux from './data/films.js'
import Navbar from './components/Navbar.jsx'
import Accueil from './pages/Accueil.jsx'
import Films from './pages/Films.jsx'
import AjouterFilm from './pages/AjouterFilm.jsx'
import Favoris from './pages/Favoris.jsx'

function App() {
  const [films, setFilms] = useState(filmsInitiaux)

  const filmsFavoris = films.filter((film) => film.favori)

  function ajouterFilm(nouveauFilm) {
    const film = { ...nouveauFilm, id: Date.now() }
    setFilms([...films, film])
  }

  function basculerFavori(id) {
    setFilms(
      films.map((film) =>
        film.id === id ? { ...film, favori: !film.favori } : film
      )
    )
  }

  function supprimerFilm(id) {
    setFilms(films.filter((film) => film.id !== id))
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Navbar nombreFavoris={filmsFavoris.length} />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route
            path="/films"
            element={
              <Films
                films={films}
                basculerFavori={basculerFavori}
                supprimerFilm={supprimerFilm}
              />
            }
          />
          <Route
            path="/ajouter"
            element={<AjouterFilm ajouterFilm={ajouterFilm} />}
          />
          <Route
            path="/favoris"
            element={
              <Favoris
                films={filmsFavoris}
                basculerFavori={basculerFavori}
                supprimerFilm={supprimerFilm}
              />
            }
          />
        </Routes>
      </main>
    </div>
  )
}

export default App
