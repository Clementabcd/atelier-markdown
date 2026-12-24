import type { FilesState } from '../lib/files'

export interface Template {
  label: string
  name: string
  content: string
}

export const TEMPLATES: Template[] = [
  { label: 'Fichier vide', name: 'sans-titre', content: '# Titre\n\n' },
  {
    label: 'README de projet',
    name: 'README',
    content:
      '# Nom du projet\n\nUne phrase qui dit à quoi il sert.\n\n## Installation\n\n```bash\nnpm install\n```\n\n## Utilisation\n\n1. Lancez `npm start`\n2. Ouvrez la page dans votre navigateur\n\n## Licence\n\nÀ préciser\n',
  },
  {
    label: 'Consignes pour un agent IA',
    name: 'AGENTS',
    content:
      '# Nom du projet\n\nCe que fait le projet, en une phrase.\n\n## Commandes\n\n- Lancer : `npm run dev`\n- Tester : `npm test`\n\n## Règles\n\n- Écrire les textes en français\n- **Ne jamais** modifier `archives/`\n',
  },
  {
    label: 'Compte rendu',
    name: 'compte-rendu',
    content:
      '# Compte rendu de réunion\n\n**Présents :** \n\n## Décisions\n\n- \n\n## À faire\n\n| Tâche | Qui | Pour quand |\n| --- | --- | --- |\n|  |  |  |\n',
  },
  {
    label: 'Recette',
    name: 'recette',
    content:
      '# Nom de la recette\n\n*Pour 4 personnes*\n\n## Ingrédients\n\n- \n\n## Préparation\n\n1. \n',
  },
]

export const INITIAL_FILES: FilesState = {
  currentId: 'exemple',
  files: [
    {
      id: 'exemple',
      name: 'voyage-lisbonne.md',
      content:
        '# Voyage à Lisbonne\n\nTrois jours **en avril**, à pied et en *tram*.\n\n## Programme\n\n| Jour | Visite |\n| --- | --- |\n| Lundi | Belém |\n| Mardi | Alfama |\n\n## À préparer\n\n- [x] Billets de train\n- [ ] Hôtel\n\n> Prévoir de bonnes chaussures : la ville est en pente.\n',
    },
  ],
}
