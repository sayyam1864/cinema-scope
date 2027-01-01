import { useTitle } from '../lib/useTitle'

export default function About() {
  useTitle('About')
  return (
    <section className="wrap section prose">
      <h1 className="wide">About</h1>
      <p>Cinema Scope helps you find films and series, keep a list of what you want to watch, and write a short diary of what you have seen.</p>
      <h2>The name</h2>
      <p>CinemaScope was a widescreen process first used in 1953. A special lens squeezed a wide picture onto normal film, and a second lens in the cinema stretched it back out. The home page does the same thing when its curtains open.</p>
      <h2>How it was made</h2>
      <p>It began as a group project for the Web Technologies course at COMSATS University Islamabad, Abbottabad Campus. In January 2027 it was redesigned, and its search, menus and lists were fixed. The first version is still in the <a href="https://github.com/sayyam1864/cinema-scope/commits/main">project history</a>.</p>
      <h2>Your lists</h2>
      <p>Your watchlist, ratings and notes are saved in this browser only. They are not sent anywhere, and clearing your browser data removes them.</p>
    </section>
  )
}
