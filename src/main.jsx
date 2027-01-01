import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import '@fontsource-variable/anybody/wdth.css'
import '@fontsource-variable/jost/index.css'
import './styles.css'
import { ListsProvider } from './lib/ListsContext'
import Layout from './ui/Layout'
import Home from './pages/Home'
import Latest from './pages/Latest'
import TopRated from './pages/TopRated'
import About from './pages/About'
import Search from './pages/Search'
import Film from './pages/Film'
import Watchlist from './pages/Watchlist'
import Watched from './pages/Watched'
import NotFound from './pages/NotFound'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/latest', element: <Latest /> },
      { path: '/top', element: <TopRated /> },
      { path: '/about', element: <About /> },
      { path: '/search', element: <Search /> },
      { path: '/film/:id', element: <Film /> },
      { path: '/watchlist', element: <Watchlist /> },
      { path: '/watched', element: <Watched /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ListsProvider>
      <RouterProvider router={router} />
    </ListsProvider>
  </StrictMode>,
)
