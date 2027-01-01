import { byNewest } from '../lib/films'
import { useTitle } from '../lib/useTitle'
import Browse from '../ui/Browse'

export default function Latest() {
  useTitle('Latest')
  return (
    <section className="wrap section">
      <div className="intro">
        <h1 className="wide">Latest</h1>
        <p>The collection in order of release date, newest first.</p>
      </div>
      <Browse films={byNewest} />
    </section>
  )
}
