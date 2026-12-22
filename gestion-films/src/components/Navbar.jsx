import { Link } from 'react-router-dom'

const liens = [
  { chemin: '/', texte: 'Accueil' },
  { chemin: '/films', texte: 'Films' },
  { chemin: '/ajouter', texte: 'Ajouter un film' },
]

function Navbar({ nombreFavoris }) {
  return (
    <nav className="bg-slate-900 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-4 py-4">
        {liens.map((lien) => (
          <Link key={lien.chemin} to={lien.chemin} className="hover:text-amber-300">
            {lien.texte}
          </Link>
        ))}
        <Link to="/favoris" className="hover:text-amber-300">
          Favoris ({nombreFavoris})
        </Link>
      </div>
    </nav>
  )
}

export default Navbar
