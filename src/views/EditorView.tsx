import { useRef, useState, type DragEvent, type KeyboardEvent } from 'react'
import { CopyButton } from '../components/CopyButton'
import { SplitPane } from '../components/SplitPane'
import { INITIAL_FILES, TEMPLATES } from '../data/templates'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { downloadText } from '../lib/download'
import {
  addFile,
  baseName,
  currentFile,
  editFile,
  isFilesState,
  removeFile,
  renameFile,
  restoreFile,
  uniqueName,
  type MarkdownFile,
} from '../lib/files'
import { applyFormat, BOLD, FORMATS, ITALIC, type Format } from '../lib/format'
import { countWords, toHtmlPage } from '../lib/markdown'

export function EditorView() {
  const [state, setState] = useLocalStorage('atelier-markdown:fichiers', INITIAL_FILES, isFilesState)
  const [message, setMessage] = useState('')
  const [deleted, setDeleted] = useState<MarkdownFile | null>(null)
  const textarea = useRef<HTMLTextAreaElement>(null)
  const file = currentFile(state)
  const words = countWords(file.content)

  const write = (text: string) => setState((s) => editFile(s, file.id, text))

  function say(text: string) {
    setDeleted(null)
    setMessage(text)
  }

  function create(name: string, content: string) {
    setState((s) => addFile(s, name, content))
    say('Fichier créé.')
  }

  async function importFiles(list: FileList | null) {
    for (const item of [...(list ?? [])]) {
      if (!/\.(md|markdown|txt)$/i.test(item.name)) {
        say(`${item.name} n’est pas un fichier .md ou .txt.`)
        continue
      }
      try {
        const text = await item.text()
        setState((s) => addFile(s, item.name, text))
        say(`${item.name} importé.`)
      } catch {
        say(`${item.name} n’a pas pu être lu.`)
      }
    }
  }

  function remove() {
    setState((s) => removeFile(s, file.id))
    setMessage(`${file.name} supprimé.`)
    setDeleted(file)
  }

  function undoRemove() {
    if (!deleted) return
    setState((s) => restoreFile(s, deleted))
    say(`${deleted.name} rétabli.`)
  }

  function format(kind: Format) {
    const el = textarea.current
    if (!el) return
    const edit = applyFormat(el.value, el.selectionStart, el.selectionEnd, kind)
    el.focus()
    el.setSelectionRange(edit.start, edit.end)
    // Obsolète mais sans remplaçant : seul `insertText` garde l'annulation (Ctrl+Z).
    if (!document.execCommand?.('insertText', false, edit.text)) {
      el.setRangeText(edit.text, edit.start, edit.end)
      write(el.value)
    }
    el.setSelectionRange(...edit.selection)
  }

  function onKeyDown(event: KeyboardEvent) {
    if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey) return
    const kind = { b: BOLD, i: ITALIC }[event.key.toLowerCase()]
    if (!kind) return
    event.preventDefault()
    format(kind)
  }

  function onDrop(event: DragEvent) {
    if (event.dataTransfer.files.length === 0) return
    event.preventDefault()
    void importFiles(event.dataTransfer.files)
  }

  return (
    <div className="edit" onDragOver={(e) => e.preventDefault()} onDrop={onDrop}>
      <h2>Créer un fichier</h2>
      <div className="row">
        <select
          aria-label="Fichier ouvert"
          value={file.id}
          onChange={(e) => {
            const currentId = e.target.value
            setState((s) => ({ ...s, currentId }))
            say('')
          }}
        >
          {state.files.map((f) => (
            <option key={f.id} value={f.id}>
              {f.name}
            </option>
          ))}
        </select>
        <select
          aria-label="Nouveau fichier"
          value=""
          onChange={(e) => {
            const template = TEMPLATES.find((t) => t.label === e.target.value)
            if (template) create(template.name, template.content)
          }}
        >
          <option value="">Nouveau fichier…</option>
          {TEMPLATES.map((t) => (
            <option key={t.label}>{t.label}</option>
          ))}
        </select>
        <label className="pick">
          Importer un .md
          <input
            type="file"
            multiple
            accept=".md,.markdown,.txt"
            onChange={(e) => {
              const input = e.target
              void importFiles(input.files).then(() => (input.value = ''))
            }}
          />
        </label>
        <button type="button" onClick={() => create(file.name, file.content)}>
          Dupliquer
        </button>
        <button type="button" onClick={remove}>
          Supprimer
        </button>
      </div>
      <div className="row">
        {/* `key` : le champ repart du nom enregistré après chaque changement. */}
        <input
          key={`${file.id}:${file.name}`}
          type="text"
          aria-label="Nom du fichier"
          defaultValue={file.name}
          spellCheck={false}
          onBlur={(e) => {
            const others = state.files.filter((f) => f.id !== file.id).map((f) => f.name)
            const name = uniqueName(e.target.value, others)
            // Affiche le nom réellement retenu, même s'il n'a pas changé.
            e.target.value = name
            if (name !== file.name) setState((s) => renameFile(s, file.id, name))
          }}
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
        />
        <button
          type="button"
          className="main"
          onClick={() => {
            downloadText(file.name, file.content)
            say(`Téléchargement lancé : ${file.name}`)
          }}
        >
          Télécharger le .md
        </button>
        <button
          type="button"
          onClick={() => {
            const name = baseName(file.name)
            downloadText(`${name}.html`, toHtmlPage(name, file.content), 'text/html')
            say(`Téléchargement lancé : ${name}.html`)
          }}
        >
          Exporter en HTML
        </button>
        <CopyButton text={file.content} />
      </div>
      <div className="row" role="group" aria-label="Mise en forme">
        {FORMATS.map((f) => (
          <button key={f.label} type="button" onClick={() => format(f)}>
            {f.label}
          </button>
        ))}
      </div>
      <SplitPane
        key={file.id}
        id="contenu"
        value={file.content}
        onChange={write}
        onKeyDown={onKeyDown}
        textareaRef={textarea}
      />
      <p>
        {words} mot{words > 1 ? 's' : ''}, {file.content.length} caractères
      </p>
      <div className="row msg">
        <span role="status">{message}</span>
        {deleted && (
          <button type="button" onClick={undoRemove}>
            Annuler la suppression
          </button>
        )}
      </div>
      <p>
        Vos fichiers restent dans ce navigateur seulement. Téléchargez ou copiez ceux que vous
        voulez garder. Vous pouvez aussi déposer des fichiers <code>.md</code> sur cette page.
      </p>
    </div>
  )
}
