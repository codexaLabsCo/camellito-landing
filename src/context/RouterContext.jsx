import { createContext, useContext, useEffect, useState } from 'react'

const RouterContext = createContext(null)

const VALID_ROUTES = new Set(['/', '/terms', '/privacy', '/contact'])

function normalizePath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/'
  return VALID_ROUTES.has(clean) ? clean : '/'
}

export function RouterProvider({ children }) {
  const [route, setRoute] = useState(() => normalizePath(window.location.pathname))

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const scrollToTarget = (hash) => {
    if (!hash || hash === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const id = hash.slice(1)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const navigate = (to) => {
    if (!to) return
    if (to.startsWith('mailto:') || to.startsWith('http')) {
      window.location.href = to
      return
    }
    if (to.startsWith('#')) {
      if (route !== '/') {
        window.history.pushState({}, '', `/${to === '#top' ? '' : to}`)
        setRoute('/')
        requestAnimationFrame(() => {
          setTimeout(() => scrollToTarget(to), 60)
        })
      } else {
        scrollToTarget(to)
      }
      return
    }
    const nextRoute = normalizePath(to)
    if (nextRoute !== route) {
      window.history.pushState({}, '', nextRoute)
      setRoute(nextRoute)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <RouterContext.Provider value={{ route, navigate }}>
      {children}
    </RouterContext.Provider>
  )
}

export function useRouter() {
  const ctx = useContext(RouterContext)
  if (!ctx) {
    throw new Error('useRouter must be used within a RouterProvider')
  }
  return ctx
}
