import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router-dom'
import { useLists } from '../lib/ListsContext'
import SearchBox from './SearchBox'

export default function Layout() {
  const { watchlist, watched } = useLists()
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="bar">
        <div className="wrap bar-inner">
          <Link className="wordmark" to="/">Cinema Scope</Link>
          <nav className="menu" aria-label="Main">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/latest">Latest</NavLink>
            <NavLink to="/top">IMDb top</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/watchlist">Watchlist{watchlist.length > 0 && <span className="count">{watchlist.length}</span>}</NavLink>
            <NavLink to="/watched">Watched{watched.length > 0 && <span className="count">{watched.length}</span>}</NavLink>
          </nav>
          <SearchBox />
        </div>
      </header>
      <main id="main"><Outlet /></main>
      <footer className="foot">
        <div className="wrap">
          <p>Film details and posters come from the <a href="https://www.omdbapi.com/">OMDb API</a> (CC BY-NC 4.0). Posters belong to their owners.</p>
          <p><a href="https://github.com/sayyam1864/cinema-scope">Code on GitHub</a></p>
        </div>
      </footer>
      <ScrollRestoration />
    </>
  )
}
