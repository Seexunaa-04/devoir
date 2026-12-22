import { useState } from 'react'
import Champ from '../components/Champ.jsx'

const formulaireVide = {
  titre: '',
  realisateur: '',
  annee: '',
  genre: '',
  note: '',
  image: '',
}

const champs = [
  { label: 'Titre', name: 'titre' },
  { label: 'Réalisateur', name: 'realisateur' },
  { label: 'Année', name: 'annee', type: 'number', min: '1888', max: '2100' },
  { label: 'Genre', name: 'genre' },
  { label: 'Note (sur 10)', name: 'note', type: 'number', min: '0', max: '10', step: '0.5' },
  { label: 'Image (URL)', name: 'image', type: 'url' },
]

function AjouterFilm({ ajouterFilm }) {
  const [formulaire, setFormulaire] = useState(formulaireVide)
  const [message, setMessage] = useState('')

  function modifierChamp(e) {
    setFormulaire({ ...formulaire, [e.target.name]: e.target.value })
    setMessage('')
  }

  function validerFormulaire(e) {
    e.preventDefault()

    ajouterFilm({
      ...formulaire,
      annee: Number(formulaire.annee),
      note: Number(formulaire.note),
    })

    setMessage(`Le film « ${formulaire.titre} » a été ajouté.`)
    setFormulaire(formulaireVide)
  }

  return (
    <section className="max-w-md">
      <h1 className="mb-4 text-3xl font-bold">Ajouter un film</h1>

      <form onSubmit={validerFormulaire} className="space-y-4">
        {champs.map((champ) => (
          <Champ
            key={champ.name}
            {...champ}
            value={formulaire[champ.name]}
            onChange={modifierChamp}
            required
          />
        ))}

        <button
          type="submit"
          className="cursor-pointer rounded bg-slate-900 px-4 py-2 text-white hover:bg-slate-700"
        >
          Ajouter
        </button>
      </form>

      {message && <p role="status" className="mt-4 text-green-800">{message}</p>}
    </section>
  )
}

export default AjouterFilm
