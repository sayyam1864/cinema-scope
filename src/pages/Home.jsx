import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { catalogue, featureFor, posterAt } from '../lib/films'
import { useTitle } from '../lib/useTitle'
import Browse from '../ui/Browse'
import FilmActions from '../ui/FilmActions'

const { film, focus } = featureFor(new Date())
let curtainsOpened = false // only open them once per visit

export default function Home() {
  useTitle('')
  const [opening] = useState(!curtainsOpened)
  const [ready, setReady] = useState(false)

  // The curtains wait for the picture, but never longer than two seconds.
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <section className={`stage ${opening ? 'opening' : ''} ${ready ? '' : 'waiting'}`} aria-labelledby="feature" onAnimationEnd={() => { curtainsOpened = true }}>
        <div className="wrap">
          <Link className="screen" to={`/film/${film.imdbID}`} tabIndex={-1} aria-hidden="true">
            <img src={posterAt(film.Poster, 1400)} alt="" style={{ objectPosition: `50% ${focus}%` }} onLoad={() => setReady(true)} onError={() => setReady(true)} />
            <span className="curtain curtain-left" />
            <span className="curtain curtain-right" />
          </Link>
          <div className="feature">
            <div>
              <h1 id="feature" className="wide"><Link to={`/film/${film.imdbID}`}>{film.Title}</Link></h1>
              <p>Today’s film is from {film.Year}, directed by {film.Director}, and rated {film.imdbRating} on IMDb. {film.Plot}</p>
            </div>
            <FilmActions film={film} />
          </div>
        </div>
      </section>
      <section className="wrap section">
        <div className="intro">
          <h2 className="wide">The collection</h2>
          <p>{catalogue.length} films to start from. Search to find any other film or series, then save it to your watchlist or write down what you thought of it.</p>
        </div>
        <Browse films={catalogue} />
      </section>
    </>
  )
}
