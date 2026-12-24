import { DemoSheet } from '../components/DemoSheet'
import { AGENT_SNIPPET } from '../data/snippets'

const TXT = 'Le train part à 8 h.'
const MD = 'Le train part à **8 h**.'
const WORD =
  '<w:p><w:r><w:t xml:space="preserve">Le train part à </w:t></w:r><w:r><w:rPr><w:b/></w:rPr><w:t>8 h</w:t></w:r><w:r><w:t>.</w:t></w:r></w:p>'

const SIZES = [
  { label: '.txt', size: TXT.length },
  { label: '.md', size: MD.length },
  { label: 'Word', size: WORD.length },
]

const COMPARISON = [
  ['Mise en forme', 'Aucune', 'Essentielle\u00a0: titres, listes, liens, tableaux', 'Complète\u00a0: polices, couleurs, marges'],
  ['Pour l’ouvrir', 'Tout éditeur de texte', 'Tout éditeur de texte', 'Word ou un logiciel compatible'],
  ['Suivre les versions', 'Ligne par ligne, avec Git', 'Ligne par ligne, avec Git', 'Suivi des modifications intégré'],
  ['Pour une IA', 'Lisible, mais structure à deviner', 'Lisible, structure visible', 'Texte à extraire d’abord'],
  ['Point faible', 'Tout se ressemble', 'Peu de contrôle sur l’apparence', 'Lourd pour de simples notes'],
]

export function IntroView() {
  return (
    <>
      <section className="hero">
        <div className="in">
          <div>
            <h2>Le Markdown, du texte simple qui sait se mettre en forme</h2>
            <p>
              Vous tapez du texte ordinaire et ajoutez quelques signes&nbsp;: <code>#</code> pour un titre,{' '}
              <code>**</code> pour du gras. Le fichier reste lisible partout, et un logiciel peut en
              faire une page soignée.
            </p>
            <div className="row">
              <a className="btn main" href="#lecons">
                Commencer les leçons
              </a>
              <a className="btn" href="#editeur">
                Créer un fichier
              </a>
            </div>
          </div>
          <DemoSheet />
        </div>
      </section>

      <section className="in sec two">
        <h2>Qu’est-ce que c’est ?</h2>
        <div>
          <p className="big">
            Une façon d’écrire, plus qu’un logiciel. John Gruber l’a créée en 2004 avec une idée : le
            texte doit rester agréable à lire même sans être mis en forme.
          </p>
          <p>
            Un fichier Markdown porte l’extension <code>.md</code>. Il ne contient que des caractères,
            sans police, couleur ni marge. Il dit « ceci est un titre », et le logiciel qui l’affiche
            choisit l’apparence.
          </p>
        </div>
      </section>

      <section className="in sec">
        <h2>Word, texte brut ou Markdown ?</h2>
        <p>La même phrase, telle qu’elle est enregistrée dans chaque type de fichier :</p>
        <div className="three">
          <div>
            <h3>
              Texte brut <code>.txt</code>
            </h3>
            <pre>{TXT}</pre>
            <p>Lisible partout, mais l’importance de « 8 h » est perdue.</p>
          </div>
          <div className="on">
            <h3>
              Markdown <code>.md</code>
            </h3>
            <pre>{MD}</pre>
            <p>Lisible partout, et le gras est conservé.</p>
          </div>
          <div>
            <h3>
              Word <code>.docx</code>
            </h3>
            <pre>{WORD}</pre>
            <p>
              Le gras est conservé, mais dans un code qu’il faut un logiciel pour lire. Extrait
              simplifié.
            </p>
          </div>
        </div>
        <table className="cmp">
          <thead>
            <tr>
              <td />
              <th scope="col">.txt</th>
              <th scope="col">.md</th>
              <th scope="col">Word</th>
            </tr>
          </thead>
          <tbody>
            {COMPARISON.map(([criterion, ...cells]) => (
              <tr key={criterion}>
                <th scope="row">{criterion}</th>
                {cells.map((cell, i) => (
                  <td key={i}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          <b>En pratique :</b> Word pour un document à imprimer, à signer ou à la mise en page
          précise. Le texte brut pour une note jetable. Le Markdown pour tout ce qui doit être
          structuré, durable et facile à réutiliser.
        </p>
      </section>

      <section className="in sec two">
        <h2>À quoi ça sert ?</h2>
        <dl>
          <dt>Documenter un projet</dt>
          <dd>
            Le fichier <code>README.md</code> est la page d’accueil d’un projet sur GitHub.
          </dd>
          <dt>Prendre des notes</dt>
          <dd>
            Des outils comme Obsidian enregistrent chaque note dans un fichier <code>.md</code> qui
            vous appartient.
          </dd>
          <dt>Publier</dt>
          <dd>
            De nombreux sites et documentations sont écrits en Markdown, puis convertis en pages web.
          </dd>
          <dt>Dialoguer avec une IA</dt>
          <dd>Les assistants répondent souvent en Markdown, et le comprennent très bien.</dd>
        </dl>
      </section>

      <section className="ai">
        <div className="in">
          <div>
            <h2>Pourquoi les agents IA l’apprécient</h2>
            <p>
              Un agent IA lit et écrit du texte. En Markdown, il voit directement la structure : les
              titres séparent les sujets, les listes donnent les étapes, les blocs de code isolent les
              commandes.
            </p>
            <ul>
              <li>
                <b>Moins à lire.</b> Peu de signes s’ajoutent au contenu, donc il reste plus de place
                pour l’essentiel.
              </li>
              <li>
                <b>Facile à modifier.</b> L’agent change une ligne sans toucher au reste, et vous voyez
                exactement laquelle.
              </li>
              <li>
                <b>Une mémoire partagée.</b> Vous écrivez vos consignes dans un fichier, il les relit à
                chaque session.
              </li>
            </ul>
            <p>
              Une IA peut aussi lire un fichier Word, mais il faut d’abord en extraire le texte, et une
              partie de la structure peut se perdre.
            </p>
          </div>
          <div>
            <h3>
              Exemple : <code>CLAUDE.md</code>, lu par Claude Code
            </h3>
            <pre>{AGENT_SNIPPET}</pre>
            <p>
              D’autres outils lisent un fichier <code>AGENTS.md</code>, sur le même principe.
            </p>
            <h3>Caractères pour la phrase du train</h3>
            <div className="bars">
              {SIZES.map(({ label, size }) => (
                <div key={label}>
                  <span>{label}</span>
                  <i
                    className={label === '.md' ? 'm' : undefined}
                    style={{ width: `${(size / WORD.length) * 100}%` }}
                  />
                  <span>{size}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="in sec">
        <h2>Comment on fait ?</h2>
        <ol className="steps">
          <li>
            <b>Ouvrez un éditeur de texte</b>
            L’éditeur de cette page, VS Code, Obsidian, ou même le Bloc-notes.
          </li>
          <li>
            <b>Écrivez avec les signes</b>
            Cinq suffisent pour débuter : <code>#</code> <code>**</code> <code>-</code>{' '}
            <code>1.</code> <code>[ ]( )</code>
          </li>
          <li>
            <b>Vérifiez l’aperçu</b>
            Il montre le résultat et révèle les espaces ou lignes vides oubliés.
          </li>
          <li>
            <b>Enregistrez en .md</b>
            Par exemple <code>notes.md</code>. Vous pourrez le rouvrir et le modifier partout.
          </li>
        </ol>
        <a className="btn main" href="#lecons">
          Passer à la première leçon
        </a>
      </section>
    </>
  )
}
