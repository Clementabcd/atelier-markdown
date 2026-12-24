export const CHEATSHEET = [
  '# Titre',
  '## Sous-titre',
  '**gras**',
  '*italique*',
  '~~barré~~',
  '- puce\n- puce',
  '1. premier\n2. second',
  '- [x] fait\n- [ ] à faire',
  '[texte](https://example.com)',
  '![description](image.jpg)',
  '> citation',
  '`code`',
  '```js\nlet a = 1;\n```',
  '| A | B |\n| --- | --- |\n| 1 | 2 |',
  'avant\n\n---\n\naprès',
]

export const DOWNLOAD_SNIPPET = `export function downloadMarkdown(filename: string, text: string): void {
  // 1. En faire un fichier en mémoire
  const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)

  // 2. Lancer le téléchargement
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()

  // 3. Libérer la mémoire
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}`

export const PREVIEW_SNIPPET = `import DOMPurify from 'dompurify'
import { marked } from 'marked'
import { useMemo } from 'react'

export function Preview({ source }: { source: string }) {
  const html = useMemo(
    () => DOMPurify.sanitize(marked.parse(source, { async: false })),
    [source],
  )
  return <div dangerouslySetInnerHTML={{ __html: html }} />
}`

export const AGENT_SNIPPET = `# Site de l’association

## Commandes
- Lancer le site : \`npm start\`
- Tester : \`npm test\`

## Règles
- Écrire les textes en français
- **Ne jamais** modifier \`archives/\``
