import { useEffect, useState } from 'react'

export const ROUTES = [
  { id: 'intro', label: 'Introduction' },
  { id: 'lecons', label: 'Leçons' },
  { id: 'editeur', label: 'Créer un fichier' },
  { id: 'memo', label: 'Aide-mémoire' },
  { id: 'code', label: 'Dans votre code' },
] as const

export type RouteId = (typeof ROUTES)[number]['id']

const read = (): RouteId =>
  ROUTES.find((r) => r.id === window.location.hash.slice(1))?.id ?? 'intro'

/** La rubrique affichée suit l'adresse : `#lecons`, `#editeur`… */
export function useHashRoute(): RouteId {
  const [route, setRoute] = useState(read)

  useEffect(() => {
    const update = () => {
      setRoute(read())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  return route
}
