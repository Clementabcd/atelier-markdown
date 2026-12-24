# Atelier Markdown

Une application web en français pour comprendre le Markdown, s'entraîner et créer ses propres fichiers `.md`.

**Essayer le site : https://atelier-markdown.vercel.app**

## Ce qu'elle contient

- **Introduction** : ce qu'est le Markdown, une comparaison avec Word et le texte brut, et son intérêt pour les agents IA
- **Leçons** : 10 exercices courts, corrigés automatiquement
- **Éditeur** : aperçu en direct, mise en forme, modèles, plusieurs fichiers, import, export en `.md` et en HTML
- **Aide-mémoire** : la syntaxe utile et les erreurs fréquentes
- **Dans votre code** : des exemples TypeScript et React à réutiliser

Tout se passe dans le navigateur : il n'y a ni serveur ni compte, et les fichiers restent sur l'appareil.

## Lancer le projet

Il faut [Node.js](https://nodejs.org) 24 ou plus récent.

```bash
npm install
npm run dev
```

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Lancer le site en développement |
| `npm test` | Lancer les tests |
| `npm run build` | Vérifier les types et créer le site dans `dist/` |
| `npm run preview` | Afficher le site créé dans `dist/` |

## Organisation

```text
src/
├── components/   éléments réutilisés (aperçu, en-tête, bouton Copier…)
├── data/         leçons, modèles et exemples
├── hooks/        navigation et sauvegarde dans le navigateur
├── lib/          logique sans interface : Markdown, fichiers, mise en forme
└── views/        une vue par rubrique
```

Pour ajouter une leçon, complétez la liste dans `src/data/lessons.ts`. Les tests vérifient que son point de départ échoue et que sa solution passe.

## Technologies

React, TypeScript, Vite et Vitest. [marked](https://marked.js.org) convertit le Markdown et [DOMPurify](https://github.com/cure53/DOMPurify) retire le code dangereux avant l'affichage.

## Licence

[MIT](LICENSE)
