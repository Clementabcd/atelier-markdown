import { describe, expect, it } from 'vitest'
import { isSolved, LESSONS } from '../data/lessons'
import { addFile, removeFile, renameFile, restoreFile, uniqueName, type FilesState } from './files'
import { applyFormat, BOLD, FORMATS } from './format'
import { countWords, renderMarkdown, toHtmlPage } from './markdown'

describe('leçons', () => {
  it.each(LESSONS)('$title : le départ échoue, la solution passe', (lesson) => {
    expect(isSolved(lesson, renderMarkdown(lesson.starter))).toBe(false)
    expect(isSolved(lesson, renderMarkdown(lesson.solution))).toBe(true)
  })

  it('n’accepte pas une adresse nue comme lien', () => {
    const lesson = LESSONS.find((l) => l.id === 'liens')!
    expect(isSolved(lesson, renderMarkdown('Voir https://example.com'))).toBe(false)
  })
})

describe('renderMarkdown', () => {
  it('retire le code dangereux', () => {
    const html = renderMarkdown(
      '<img src="x" onerror="alert(1)">\n\n<script>alert(1)</script>\n\n[a](javascript:alert(1))',
    )
    expect(html).not.toMatch(/onerror|<script|javascript:/)
  })

  it('échappe le titre de la page exportée', () => {
    expect(toHtmlPage('<b>', '# Oui')).toContain('<title>&lt;b&gt;</title>')
  })

  it('compte les mots accentués', () => {
    expect(countWords('# Été à Évora')).toBe(3)
  })
})

describe('fichiers', () => {
  const one: FilesState = { currentId: 'a', files: [{ id: 'a', name: 'notes.md', content: 'A' }] }

  it('nettoie et numérote les noms', () => {
    expect(uniqueName(' a/b.txt ', [])).toBe('a-b.md')
    expect(uniqueName('', [])).toBe('sans-titre.md')
    expect(uniqueName('Notes', ['notes.md', 'notes-2.md'])).toBe('Notes-3.md')
  })

  it('garde son propre nom au renommage', () => {
    expect(renameFile(one, 'a', 'notes').files[0].name).toBe('notes.md')
  })

  it('laisse toujours un fichier, et sait en rétablir un', () => {
    const empty = removeFile(one, 'a')
    expect(empty.files).toHaveLength(1)
    const back = restoreFile(addFile(empty, 'notes', 'B'), one.files[0])
    expect(back.currentId).toBe('a')
    expect(back.files.map((f) => f.name)).toContain('notes-2.md')
  })
})

describe('applyFormat', () => {
  const run = (value: string, start: number, end: number, label: string) => {
    const edit = applyFormat(value, start, end, FORMATS.find((f) => f.label === label)!)
    return value.slice(0, edit.start) + edit.text + value.slice(edit.end)
  }

  it('entoure la sélection et la garde sélectionnée', () => {
    expect(run('un mot', 3, 6, 'Gras')).toBe('un **mot**')
    expect(applyFormat('un mot', 3, 6, BOLD).selection).toEqual([5, 8])
  })

  it('préfixe chaque ligne touchée', () => {
    expect(run('a\nb\nc', 0, 3, 'Numéros')).toBe('1. a\n2. b\nc')
    expect(run('\na', 0, 0, 'Liste')).toBe('- \na')
  })
})
