export interface MarkdownFile {
  id: string
  name: string
  content: string
}

export interface FilesState {
  files: MarkdownFile[]
  currentId: string
}

const EXTENSION = /\.(md|markdown|txt)$/i

/** Nom sans extension ni caractères interdits par Windows, macOS ou Linux. */
export function baseName(name: string): string {
  const clean = name.trim().replace(/[\\/:*?"<>|]/g, '-').replace(EXTENSION, '').trim()
  return clean || 'sans-titre'
}

/** Ajoute « .md » et, si le nom est déjà pris, un numéro. */
export function uniqueName(name: string, taken: string[]): string {
  const base = baseName(name)
  const used = new Set(taken.map((t) => t.toLowerCase()))
  let candidate = `${base}.md`
  for (let n = 2; used.has(candidate.toLowerCase()); n++) candidate = `${base}-${n}.md`
  return candidate
}

export function currentFile(state: FilesState): MarkdownFile {
  return state.files.find((f) => f.id === state.currentId) ?? state.files[0]
}

export function addFile(state: FilesState, name: string, content: string): FilesState {
  const file = {
    id: crypto.randomUUID(),
    name: uniqueName(name, state.files.map((f) => f.name)),
    content,
  }
  return { files: [...state.files, file], currentId: file.id }
}

export function renameFile(state: FilesState, id: string, name: string): FilesState {
  const others = state.files.filter((f) => f.id !== id).map((f) => f.name)
  return patch(state, id, { name: uniqueName(name, others) })
}

export function editFile(state: FilesState, id: string, content: string): FilesState {
  return patch(state, id, { content })
}

/** Il reste toujours au moins un fichier ouvert. */
export function removeFile(state: FilesState, id: string): FilesState {
  const files = state.files.filter((f) => f.id !== id)
  if (files.length === 0) return addFile({ files: [], currentId: '' }, 'sans-titre', '')
  return { files, currentId: state.currentId === id ? files[0].id : state.currentId }
}

/** Remet un fichier supprimé, sous un nouveau nom si le sien a été repris. */
export function restoreFile(state: FilesState, file: MarkdownFile): FilesState {
  const name = uniqueName(file.name, state.files.map((f) => f.name))
  return { files: [...state.files, { ...file, name }], currentId: file.id }
}

export function isFilesState(value: unknown): value is FilesState {
  const state = value as FilesState | null
  return (
    typeof state === 'object' &&
    state !== null &&
    typeof state.currentId === 'string' &&
    Array.isArray(state.files) &&
    state.files.length > 0 &&
    state.files.every(
      (f) =>
        typeof f?.id === 'string' && typeof f.name === 'string' && typeof f.content === 'string',
    )
  )
}

function patch(state: FilesState, id: string, change: Partial<MarkdownFile>): FilesState {
  return { ...state, files: state.files.map((f) => (f.id === id ? { ...f, ...change } : f)) }
}
