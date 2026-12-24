import { useEffect, useMemo } from 'react'
import { SplitPane } from '../components/SplitPane'
import { isSolved, LESSONS } from '../data/lessons'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { renderMarkdown } from '../lib/markdown'

interface Progress {
  currentId: string
  answers: Record<string, string>
  done: string[]
}

const isProgress = (value: unknown): value is Progress => {
  const p = value as Progress | null
  return (
    typeof p === 'object' &&
    p !== null &&
    typeof p.currentId === 'string' &&
    typeof p.answers === 'object' &&
    p.answers !== null &&
    Array.isArray(p.done)
  )
}

const START: Progress = { currentId: LESSONS[0].id, answers: {}, done: [] }

export function LessonsView() {
  const [progress, setProgress] = useLocalStorage('atelier-markdown:lecons', START, isProgress)
  const index = Math.max(0, LESSONS.findIndex((l) => l.id === progress.currentId))
  const lesson = LESSONS[index]
  const next = LESSONS[index + 1]
  const answer = progress.answers[lesson.id] ?? lesson.starter
  const solved = useMemo(() => isSolved(lesson, renderMarkdown(answer)), [lesson, answer])
  const doneCount = LESSONS.filter((l) => progress.done.includes(l.id)).length

  useEffect(() => {
    if (!solved) return
    setProgress((p) => (p.done.includes(lesson.id) ? p : { ...p, done: [...p.done, lesson.id] }))
  }, [solved, lesson.id, setProgress])

  const open = (id: string) => setProgress((p) => ({ ...p, currentId: id }))
  const write = (text: string) =>
    setProgress((p) => ({ ...p, answers: { ...p.answers, [lesson.id]: text } }))
  const restart = () =>
    setProgress((p) => ({
      ...p,
      answers: { ...p.answers, [lesson.id]: lesson.starter },
      done: p.done.filter((id) => id !== lesson.id),
    }))

  const s = doneCount > 1 ? 's' : ''

  return (
    <div className="learn">
      <div>
        <p className="prog">
          {doneCount} leçon{s} réussie{s} sur {LESSONS.length}
        </p>
        <div className="track">
          <i style={{ width: `${(doneCount / LESSONS.length) * 100}%` }} />
        </div>
        <ol className="list">
          {LESSONS.map((l) => (
            <li key={l.id}>
              <button
                type="button"
                aria-current={l.id === lesson.id ? 'step' : undefined}
                onClick={() => open(l.id)}
              >
                {l.title}
                {progress.done.includes(l.id) && <small>réussi</small>}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <h2>{lesson.title}</h2>
        <p>{lesson.explanation}</p>
        <p>
          <b>À vous :</b> {lesson.task}
        </p>
        <SplitPane key={lesson.id} id="reponse" value={answer} onChange={write} spellCheck={false} />
        <p className={solved ? 'state ok' : 'state'} role="status">
          {!solved
            ? 'Pas encore : modifiez le texte, la vérification est automatique.'
            : doneCount === LESSONS.length
              ? 'Réussi ! Vous avez terminé toutes les leçons.'
              : 'Réussi !'}
        </p>
        <div className="row">
          {next ? (
            <button type="button" className="main" onClick={() => open(next.id)}>
              Leçon suivante
            </button>
          ) : (
            <a className="btn main" href="#editeur">
              Créer mon fichier
            </a>
          )}
          <button type="button" onClick={() => write(lesson.solution)}>
            Voir une solution
          </button>
          <button type="button" onClick={restart}>
            Recommencer
          </button>
        </div>
      </div>
    </div>
  )
}
