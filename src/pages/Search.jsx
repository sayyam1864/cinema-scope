import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { searchCatalogue } from '../lib/films'
import { useTitle } from '../lib/useTitle'
import FilmGrid from '../ui/FilmGrid'

const MESSAGES = {
  'not-found': 'Check the spelling, or try fewer words.',
  'too-many': 'That matches too many titles. Add another word or a few more letters.',
}

async function fetchPage(q, page, signal) {
  const response = await fetch(`/api/search?q=${encodeURIComponent(q)}&page=${page}`, { signal })
  if (!response.ok) throw new Error(`Search failed with ${response.status}`)
  return response.json()
}

function Results({ q, onRetry }) {
  const [state, setState] = useState({ status: 'loading', films: [], page: 0, more: false })

  useEffect(() => {
    const controller = new AbortController()
    fetchPage(q, 1, controller.signal)
      .then(({ films, more, reason }) => setState({ status: 'done', films, more, reason, page: 1 }))
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ status: 'offline', films: searchCatalogue(q), page: 1, more: false })
      })
    return () => controller.abort()
  }, [q])

  const showMore = async () => {
    setState((old) => ({ ...old, loadingMore: true, moreFailed: false }))
    try {
      const { films, more } = await fetchPage(q, state.page + 1)
      setState((old) => {
        const known = new Set(old.films.map((film) => film.imdbID))
        return { ...old, films: [...old.films, ...films.filter((film) => !known.has(film.imdbID))], more, page: old.page + 1, loadingMore: false }
      })
    } catch {
      setState((old) => ({ ...old, loadingMore: false, moreFailed: true }))
    }
  }

  const { status, films, more, reason, loadingMore, moreFailed } = state
  if (status === 'loading') return <p className="notice" role="status">Searching for “{q}”</p>
  return (
    <>
      {status === 'offline' && <p className="notice" role="status">Full search isn’t available right now. These results are from the built-in collection only. <button type="button" className="link" onClick={onRetry}>Try again</button></p>}
      {films.length === 0 && (
        <div className="empty">
          <h2>Nothing found for “{q}”</h2>
          <p>{MESSAGES[reason] ?? MESSAGES['not-found']}</p>
        </div>
      )}
      <FilmGrid films={films} />
      {more && (
        <div className="more">
          {moreFailed && <p role="alert">The next results didn’t load. Try again.</p>}
          <button type="button" className="button" disabled={loadingMore} onClick={showMore}>{loadingMore ? 'Loading results' : 'Show more results'}</button>
        </div>
      )}
    </>
  )
}

export default function Search() {
  const [params] = useSearchParams()
  const q = (params.get('q') ?? '').trim()
  const [attempt, setAttempt] = useState(0)
  useTitle(q ? `Search for ${q}` : 'Search')
  return (
    <section className="wrap section">
      <div className="intro">
        <h1 className="wide">Search</h1>
        <p>{q ? <>Films and series matching “{q}”.</> : 'Type at least two letters of a title in the search box.'}</p>
      </div>
      {q.length >= 2 && <Results key={`${attempt} ${q}`} q={q} onRetry={() => setAttempt(attempt + 1)} />}
    </section>
  )
}
