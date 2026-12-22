import { Link } from 'react-router-dom'

function Accueil() {
  return (
    <section>
      <h1 className="mb-3 text-3xl font-bold">Gestion de films</h1>
      <p className="mb-6">
        Consultez la collection, ajoutez des films et choisissez vos favoris.
      </p>
      <Link
        to="/films"
        className="inline-block rounded bg-slate-900 px-4 py-2 text-white hover:bg-slate-700"
      >
        Voir les films
      </Link>
    </section>
  )
}

export default Accueil
