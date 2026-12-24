export type Format =
  | { label: string; kind: 'line'; prefix: string; numbered?: boolean }
  | { label: string; kind: 'wrap'; before: string; after: string; placeholder: string }

export interface Edit {
  /** Portion du texte à remplacer. */
  start: number
  end: number
  text: string
  /** Sélection à appliquer après le remplacement. */
  selection: [number, number]
}

export const BOLD: Format = { label: 'Gras', kind: 'wrap', before: '**', after: '**', placeholder: 'texte' }
export const ITALIC: Format = { label: 'Italique', kind: 'wrap', before: '*', after: '*', placeholder: 'texte' }

export const FORMATS: Format[] = [
  BOLD,
  ITALIC,
  { label: 'Titre', kind: 'line', prefix: '## ' },
  { label: 'Liste', kind: 'line', prefix: '- ' },
  { label: 'Numéros', kind: 'line', prefix: '1. ', numbered: true },
  { label: 'Case', kind: 'line', prefix: '- [ ] ' },
  { label: 'Citation', kind: 'line', prefix: '> ' },
  { label: 'Lien', kind: 'wrap', before: '[', after: '](https://)', placeholder: 'texte' },
  { label: 'Code', kind: 'wrap', before: '`', after: '`', placeholder: 'code' },
  {
    label: 'Tableau',
    kind: 'wrap',
    before: '\n| Colonne 1 | Colonne 2 |\n| --- | --- |\n|  |  |\n',
    after: '',
    placeholder: '',
  },
]

/** Calcule la modification à faire, sans toucher à la page. */
export function applyFormat(value: string, start: number, end: number, format: Format): Edit {
  if (format.kind === 'wrap') {
    const inner = value.slice(start, end) || format.placeholder
    const from = start + format.before.length
    return {
      start,
      end,
      text: format.before + inner + format.after,
      selection: [from, from + inner.length],
    }
  }

  // Les formats de ligne s'appliquent à toutes les lignes touchées.
  const lineStart = start === 0 ? 0 : value.lastIndexOf('\n', start - 1) + 1
  const last = end > start && value[end - 1] === '\n' ? end - 1 : end
  const nextBreak = value.indexOf('\n', last)
  const lineEnd = nextBreak === -1 ? value.length : nextBreak
  const text = value
    .slice(lineStart, lineEnd)
    .split('\n')
    .map((line, i) => (format.numbered ? `${i + 1}. ` : format.prefix) + line)
    .join('\n')
  const caret = lineStart + text.length
  return { start: lineStart, end: lineEnd, text, selection: [caret, caret] }
}
