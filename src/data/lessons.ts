export interface Lesson {
  id: string
  title: string
  explanation: string
  task: string
  starter: string
  solution: string
  /** Vérifie le résultat affiché, pas la façon d'écrire. */
  check: (result: ParentNode) => boolean
}

const has = (root: ParentNode, selector: string, count = 1) =>
  root.querySelectorAll(selector).length >= count

export const LESSONS: Lesson[] = [
  {
    id: 'titres',
    title: 'Titres',
    explanation:
      'Commencez la ligne par un # suivi d’une espace. Plus il y a de #, plus le titre est petit : # pour le titre du document, ## pour une partie, ### pour une sous-partie.',
    task: 'ajoutez un titre principal et un sous-titre de niveau 2.',
    starter: 'Mon voyage à Lisbonne\n\nLe premier jour',
    solution: '# Mon voyage à Lisbonne\n\n## Le premier jour',
    check: (r) => has(r, 'h1') && has(r, 'h2'),
  },
  {
    id: 'paragraphes',
    title: 'Paragraphes',
    explanation:
      'Une ligne vide sépare deux paragraphes. Un simple retour à la ligne ne suffit pas : les deux lignes se rejoignent.',
    task: 'séparez ces deux phrases en deux paragraphes.',
    starter: 'Nous sommes arrivés le matin.\nLe soleil était déjà haut.',
    solution: 'Nous sommes arrivés le matin.\n\nLe soleil était déjà haut.',
    check: (r) => has(r, 'p', 2),
  },
  {
    id: 'emphase',
    title: 'Gras et italique',
    explanation:
      'Entourez un mot de deux astérisques pour le gras, d’une seule pour l’italique. Pas d’espace entre l’astérisque et le mot.',
    task: 'mettez un mot en gras et un autre en italique.',
    starter: 'Le train part à 8 h, soyez vraiment à l’heure.',
    solution: 'Le train part à **8 h**, soyez *vraiment* à l’heure.',
    check: (r) => has(r, 'strong') && has(r, 'em'),
  },
  {
    id: 'listes',
    title: 'Listes',
    explanation:
      'Un tiret et une espace créent une puce. Un chiffre, un point et une espace créent une liste numérotée. Décalez de deux espaces sous une puce pour une sous-liste.',
    task: 'faites une liste à puces, puis une liste numérotée, d’au moins deux éléments chacune.',
    starter: 'À emporter :\n\npasseport\nchargeur\n\nÉtapes :\n\nréserver\npartir',
    solution: 'À emporter :\n\n- passeport\n- chargeur\n\nÉtapes :\n\n1. réserver\n2. partir',
    check: (r) => has(r, 'ul > li', 2) && has(r, 'ol > li', 2),
  },
  {
    id: 'liens',
    title: 'Liens',
    explanation:
      'Le texte visible va entre crochets, l’adresse entre parenthèses, sans espace entre les deux.',
    task: 'transformez « le guide » en lien vers https://example.com.',
    starter: 'Consultez le guide avant de partir.',
    solution: 'Consultez [le guide](https://example.com) avant de partir.',
    check: (r) =>
      [...r.querySelectorAll('a[href^="http"]')].some(
        (a) => a.textContent !== '' && a.textContent !== a.getAttribute('href'),
      ),
  },
  {
    id: 'images',
    title: 'Images',
    explanation:
      'C’est un lien précédé d’un point d’exclamation. Le texte entre crochets décrit l’image pour ceux qui ne la voient pas. Dans cet exercice l’image n’existe pas : seule sa description s’affiche.',
    task: 'insérez l’image photos/tram.jpg avec une description.',
    starter: 'Le tram jaune :\n',
    solution: 'Le tram jaune :\n\n![Tram jaune dans une rue en pente](photos/tram.jpg)',
    check: (r) => has(r, 'img[alt]:not([alt=""])'),
  },
  {
    id: 'citations',
    title: 'Citations',
    explanation: 'Le signe > en début de ligne marque une citation.',
    task: 'mettez la deuxième phrase en citation.',
    starter: 'Le guide nous a dit :\n\nPrenez votre temps, la ville est en pente.',
    solution: 'Le guide nous a dit :\n\n> Prenez votre temps, la ville est en pente.',
    check: (r) => has(r, 'blockquote'),
  },
  {
    id: 'code',
    title: 'Code',
    explanation:
      'Un accent grave de chaque côté pour un mot de code. Pour plusieurs lignes, encadrez-les de trois accents graves ; vous pouvez préciser le langage juste après les trois premiers.',
    task: 'mettez npm start en code dans la phrase, puis encadrez les deux dernières lignes en bloc.',
    starter: 'Lancez npm start.\n\nconst ville = "Lisbonne";\nconsole.log(ville);',
    solution:
      'Lancez `npm start`.\n\n```js\nconst ville = "Lisbonne";\nconsole.log(ville);\n```',
    check: (r) => has(r, 'p code') && has(r, 'pre code'),
  },
  {
    id: 'tableaux',
    title: 'Tableaux',
    explanation:
      'Séparez les colonnes par des barres verticales. La deuxième ligne, faite de tirets, est obligatoire : elle sépare l’en-tête du reste.',
    task: 'ajoutez la ligne de tirets, puis une ligne de plus.',
    starter: '| Jour | Visite |\n| Lundi | Belém |',
    solution: '| Jour | Visite |\n| --- | --- |\n| Lundi | Belém |\n| Mardi | Alfama |',
    check: (r) => has(r, 'tbody tr', 2),
  },
  {
    id: 'cases',
    title: 'Cases à cocher',
    explanation: 'Une puce suivie de [ ] donne une case vide, de [x] une case cochée.',
    task: 'créez une case cochée et une case vide.',
    starter: '- acheter les billets\n- réserver l’hôtel',
    solution: '- [x] acheter les billets\n- [ ] réserver l’hôtel',
    check: (r) => has(r, 'input[checked]') && has(r, 'input:not([checked])'),
  },
]

/** Vérifie une réponse déjà convertie en HTML. */
export function isSolved(lesson: Lesson, html: string): boolean {
  return lesson.check(new DOMParser().parseFromString(html, 'text/html').body)
}
