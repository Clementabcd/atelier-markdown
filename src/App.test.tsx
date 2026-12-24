import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { expect, it } from 'vitest'
import { App } from './App'

const open = (hash: string) => {
  location.hash = hash
  return render(<App />)
}

it('s’ouvre sur l’introduction', () => {
  open('')
  expect(screen.getByRole('heading', { name: /texte simple qui sait/ })).toBeTruthy()
})

it('valide une leçon et retient la progression', () => {
  const { unmount } = open('lecons')
  fireEvent.change(screen.getByLabelText('Votre Markdown'), { target: { value: '# A\n\n## B' } })
  expect(screen.getByText('1 leçon réussie sur 10')).toBeTruthy()
  unmount()
  render(<App />)
  expect(screen.getByText('1 leçon réussie sur 10')).toBeTruthy()
})

it('crée, renomme, supprime et rétablit un fichier', () => {
  open('editeur')
  fireEvent.change(screen.getByLabelText('Nouveau fichier'), { target: { value: 'Recette' } })
  const name = () => screen.getByLabelText<HTMLInputElement>('Nom du fichier')
  expect(name().value).toBe('recette.md')
  fireEvent.blur(name(), { target: { value: 'tarte:pommes' } })
  expect(name().value).toBe('tarte-pommes.md')
  fireEvent.click(screen.getByText('Supprimer'))
  expect(name().value).toBe('voyage-lisbonne.md')
  fireEvent.click(screen.getByText('Annuler la suppression'))
  expect(name().value).toBe('tarte-pommes.md')
})

it('importe un fichier', async () => {
  open('editeur')
  const file = new File(['# Importé'], 'essai.md')
  fireEvent.change(screen.getByLabelText('Importer un .md'), { target: { files: [file] } })
  await waitFor(() => expect(screen.getByRole('heading', { name: 'Importé' })).toBeTruthy())
})

it('ignore une sauvegarde abîmée', () => {
  localStorage.setItem('atelier-markdown:fichiers', '{"files":[]}')
  open('editeur')
  expect(screen.getByLabelText<HTMLInputElement>('Nom du fichier').value).toBe('voyage-lisbonne.md')
})
