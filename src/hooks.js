import { useEffect, useRef, useState } from 'react'

/** Dark / light theme. Remembers the choice and defaults to the system setting. */
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    let saved = null
    try { saved = localStorage.getItem('theme') } catch (e) {}
    return saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  })
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('theme', theme) } catch (e) {}
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))]
}

/** Simple hash-based "page" router: #about shows only the About page.
 *  Back/forward buttons and page refresh keep working. */
export function usePage(ids) {
  const read = () => {
    const h = window.location.hash.replace('#', '')
    return ids.includes(h) ? h : ids[0]
  }
  const [page, setPage] = useState(read)
  useEffect(() => {
    const onHash = () => { setPage(read()); window.scrollTo({ top: 0, behavior: 'instant' }) }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return page
}

/** Adds the "visible" class once the element scrolls into view (fade-up animation). */
export function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect() } },
      { threshold: 0.12 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}
