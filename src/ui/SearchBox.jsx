import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

export default function SearchBox() {
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const onSearchPage = pathname === '/search'
  const inAddress = onSearchPage ? (new URLSearchParams(search).get('q') ?? '') : ''
  const [text, setText] = useState(inAddress)
  const timer = useRef()

  // Follow the address when someone presses Back or opens another page.
  useEffect(() => {
    setText((current) => (current.trim() === inAddress ? current : inAddress))
  }, [inAddress])
  useEffect(() => () => clearTimeout(timer.current), [])

  const go = (value) => {
    clearTimeout(timer.current)
    const q = value.trim()
    if (q.length >= 2) navigate(`/search?q=${encodeURIComponent(q)}`, { replace: onSearchPage })
  }

  return (
    <form className="search" role="search" onSubmit={(event) => { event.preventDefault(); go(text) }}>
      <input
        type="search"
        aria-label="Search films and series"
        placeholder="Search films and series"
        value={text}
        maxLength={80}
        onChange={(event) => {
          const value = event.target.value
          setText(value)
          clearTimeout(timer.current)
          timer.current = setTimeout(() => go(value), 450)
        }}
      />
    </form>
  )
}
