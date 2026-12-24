import { useMemo } from 'react'
import { renderMarkdown } from '../lib/markdown'

export function Preview({ source }: { source: string }) {
  const html = useMemo(() => renderMarkdown(source), [source])
  // `renderMarkdown` nettoie le HTML avec DOMPurify.
  return <div className="md" dangerouslySetInnerHTML={{ __html: html }} />
}
