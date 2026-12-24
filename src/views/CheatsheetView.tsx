import { Preview } from '../components/Preview'
import { CHEATSHEET } from '../data/snippets'

export function CheatsheetView() {
  return (
    <>
      <h2>Toute la syntaxe utile</h2>
      <table className="memo">
        <thead>
          <tr>
            <th>Vous écrivez</th>
            <th>Vous obtenez</th>
          </tr>
        </thead>
        <tbody>
          {CHEATSHEET.map((source) => (
            <tr key={source}>
              <td>
                <pre>{source}</pre>
              </td>
              <td>
                <Preview source={source} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2 className="spaced">Les erreurs les plus fréquentes</h2>
      <ul>
        <li>
          Oublier l’espace après le signe : <code>#Titre</code> ne marche pas, <code># Titre</code> oui.
        </li>
        <li>
          Oublier la ligne vide entre deux paragraphes : un simple retour à la ligne les laisse collés.
        </li>
        <li>
          Oublier la ligne vide avant une liste ou un tableau : certains logiciels ne les
          reconnaissent alors pas.
        </li>
        <li>
          Enregistrer en <code>.md.txt</code> ou en texte enrichi : choisissez le format texte brut,
          encodage UTF-8.
        </li>
        <li>
          Vouloir afficher un signe tel quel : mettez une barre oblique inverse devant,{' '}
          <code>\*comme ceci\*</code>.
        </li>
      </ul>
      <p>
        Les tableaux, les cases à cocher et le texte barré viennent de la variante GitHub (GFM). Tous
        les logiciels ne les affichent pas.
      </p>
    </>
  )
}
