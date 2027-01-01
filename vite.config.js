import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { GET as search } from './api/search.js'
import { GET as movie } from './api/movie.js'

// Runs the two functions in /api during `npm run dev` and `npm run preview`,
// the same way Vercel runs them on the live site.
function localApi() {
  const routes = { '/api/search': search, '/api/movie': movie }
  const middleware = async (req, res, next) => {
    const url = new URL(req.url, 'http://localhost')
    const handler = routes[url.pathname]
    if (!handler) return next()
    const response = await handler(new Request(url))
    res.statusCode = response.status
    response.headers.forEach((value, name) => res.setHeader(name, value))
    res.end(await response.text())
  }
  return {
    name: 'local-api',
    configureServer: (server) => void server.middlewares.use(middleware),
    configurePreviewServer: (server) => void server.middlewares.use(middleware),
  }
}

export default defineConfig(({ mode }) => {
  process.env.OMDB_API_KEY ??= loadEnv(mode, process.cwd(), 'OMDB_').OMDB_API_KEY
  return { plugins: [react(), localApi()] }
})
