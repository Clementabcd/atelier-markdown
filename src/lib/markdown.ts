import DOMPurify from 'dompurify'
import { marked } from 'marked'

/**
 * Convertit du Markdown en HTML sûr.
 * Le Markdown accepte du HTML : sans nettoyage, un fichier importé pourrait
 * exécuter un script dans la page.
 */
export function renderMarkdown(source: string): string {
  const html = marked.parse(source, { async: false, gfm: true })
  return DOMPurify.sanitize(html, {
    FORBID_TAGS: ['style', 'form', 'button', 'textarea', 'select'],
    FORBID_ATTR: ['style', 'color', 'bgcolor', 'id', 'name'],
  })
}

export function countWords(text: string): number {
  return text.match(/[\p{L}\p{N}]+/gu)?.length ?? 0
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Produit une page HTML autonome à partir d'un fichier Markdown. */
export function toHtmlPage(title: string, source: string): string {
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<style>
body { max-width: 70ch; margin: 40px auto; padding: 0 16px; font: 17px/1.6 system-ui, sans-serif; }
table { border-collapse: collapse; } td, th { border: 1px solid #ccc; padding: 6px 10px; }
pre { background: #f1f2f3; padding: 14px; overflow-x: auto; } img { max-width: 100%; }
blockquote { margin: 16px 0; padding: 8px 16px; background: #f1f2f3; }
</style>
</head>
<body>
${renderMarkdown(source)}</body>
</html>
`
}
