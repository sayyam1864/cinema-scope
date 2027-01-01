import { byRating } from '../lib/films'
import { useTitle } from '../lib/useTitle'
import Browse from '../ui/Browse'

export default function TopRated() {
  useTitle('IMDb top')
  return (
    <section className="wrap section">
      <div className="intro">
        <h1 className="wide">IMDb top</h1>
        <p>The collection in order of IMDb rating, highest first.</p>
      </div>
      <Browse films={byRating} ranked />
    </section>
  )
}
