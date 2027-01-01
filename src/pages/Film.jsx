import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { findFilm } from '../lib/films'
import { useLists } from '../lib/ListsContext'
import { useTitle } from '../lib/useTitle'
import FilmActions from '../ui/FilmActions'
import Poster from '../ui/Poster'

const FACTS = [['Director', 'Directed by'], ['Writer', 'Written by'], ['Actors', 'Cast'], ['Genre', 'Genre'], ['Released', 'Released'], ['Runtime', 'Running time'], ['Language', 'Language'], ['Country', 'Country']]

function useFilm(id) {
  const lists = useLists()
  const local = findFilm(id)
  const [state, setState] = useState({ status: local ? 'done' : 'loading', film: local })

  useEffect(() => {
    if (local) return
    const controller = new AbortController()
    fetch(`/api/movie?id=${encodeURIComponent(id)}`, { signal: controller.signal })
      .then(async (response) => {
        if (response.ok) setState({ status: 'done', film: await response.json() })
        else setState({ status: response.status === 503 ? 'offline' : 'missing' })
      })
      .catch((error) => error.name !== 'AbortError' && setState({ status: 'offline' }))
    return () => controller.abort()
  }, [id, local])

  // If details can't load, a saved film can still show its title and poster.
  const saved = [...lists.watched, ...lists.watchlist].find((film) => film.imdbID === id)
  return state.status === 'offline' && saved ? { status: 'partial', film: saved } : state
}

function FilmPage({ id }) {
  const { status, film } = useFilm(id)
  useTitle(film?.Title ?? 'Film')

  if (status === 'loading') return <section className="wrap section"><p className="notice" role="status">Loading film</p></section>
  if (!film)
    return (
      <section className="wrap section prose">
        <h1 className="wide">{status === 'missing' ? 'Film not found' : "This film didn’t load"}</h1>
        <p>{status === 'missing' ? 'This address doesn’t match a film. Search for the title instead.' : 'Check your connection, then reload the page.'}</p>
        <p><Link to="/">Go to the collection</Link></p>
      </section>
    )

  return (
    <article className="film">
      <div className="wrap film-inner">
        <div className="film-band" />
        <div className="film-poster"><Poster film={film} width={700} eager /></div>
        <header className="film-head">
          <h1 className="wide">{film.Title}</h1>
          <p>{film.Year}{film.Type === 'series' && ', series'}{film.imdbRating && <span className="rating">{film.imdbRating} on IMDb</span>}</p>
        </header>
        <div className="film-body">
          <FilmActions film={film} />
          {status === 'partial' && <p className="notice">The full details didn’t load. Reload the page to try again.</p>}
          {film.Plot && <p className="plot">{film.Plot}</p>}
          <dl className="facts">
            {FACTS.filter(([field]) => film[field]).map(([field, label]) => (
              <div key={field}><dt>{label}</dt><dd>{film[field]}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  )
}

export default function Film() {
  const { id } = useParams()
  return <FilmPage key={id} id={id} />
}
