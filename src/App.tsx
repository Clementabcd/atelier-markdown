import type { ComponentType } from 'react'
import { Header } from './components/Header'
import { useHashRoute, type RouteId } from './hooks/useHashRoute'
import { CheatsheetView } from './views/CheatsheetView'
import { CodeView } from './views/CodeView'
import { EditorView } from './views/EditorView'
import { IntroView } from './views/IntroView'
import { LessonsView } from './views/LessonsView'

const VIEWS: Record<RouteId, ComponentType> = {
  intro: IntroView,
  lecons: LessonsView,
  editeur: EditorView,
  memo: CheatsheetView,
  code: CodeView,
}

export function App() {
  const route = useHashRoute()
  const View = VIEWS[route]
  return (
    <>
      <Header route={route} />
      <main className={route === 'intro' ? undefined : 'page'}>
        <View />
      </main>
      <footer>Les fichiers et textes d’exemple sont fictifs.</footer>
    </>
  )
}
