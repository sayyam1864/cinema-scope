import { Link } from 'react-router-dom'
import { useTitle } from '../lib/useTitle'

export default function NotFound() {
  useTitle('Page not found')
  return (
    <section className="wrap section prose">
      <h1 className="wide">Page not found</h1>
      <p>There is nothing at this address. <Link to="/">Go to the home page</Link></p>
    </section>
  )
}
