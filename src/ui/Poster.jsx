import { useState } from 'react'
import { posterAt } from '../lib/films'

export default function Poster({ film, width = 400, eager = false }) {
  const [broken, setBroken] = useState(false)
  if (!film.Poster || broken) return <div className="poster poster-blank" aria-hidden="true">{film.Title}</div>
  return (
    <img
      className="poster"
      src={posterAt(film.Poster, width)}
      alt=""
      width="2"
      height="3"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setBroken(true)}
    />
  )
}
