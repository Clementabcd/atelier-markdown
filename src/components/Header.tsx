import { ROUTES, type RouteId } from '../hooks/useHashRoute'

export function Header({ route }: { route: RouteId }) {
  return (
    <header>
      <div>
        <h1>
          <a href="#intro">Atelier Markdown</a>
        </h1>
        <nav aria-label="Rubriques">
          {ROUTES.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={id === route ? 'page' : undefined}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
