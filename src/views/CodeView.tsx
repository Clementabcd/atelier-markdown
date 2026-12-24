import { CopyButton } from '../components/CopyButton'
import { DOWNLOAD_SNIPPET, PREVIEW_SNIPPET } from '../data/snippets'

function Snippet({ code }: { code: string }) {
  return (
    <>
      <div className="row">
        <CopyButton text={code} label="Copier le code" />
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </>
  )
}

export function CodeView() {
  return (
    <>
      <h2>Créer un .md depuis votre application</h2>
      <p>
        Aucun serveur n’est nécessaire : le navigateur transforme le texte en fichier avec un{' '}
        <code>Blob</code>, puis lance le téléchargement. Cette fonction TypeScript s’appelle au clic
        sur un bouton.
      </p>
      <Snippet code={DOWNLOAD_SNIPPET} />
      <h2 className="spaced">Ajouter un aperçu avec React</h2>
      <p>
        La bibliothèque <code>marked</code> transforme le Markdown en HTML. Passez toujours le
        résultat dans <code>DOMPurify</code> : le Markdown peut contenir du HTML, donc un script
        malveillant.
      </p>
      <Snippet code={PREVIEW_SNIPPET} />
    </>
  )
}
