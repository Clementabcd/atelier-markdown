import { useState, type ReactNode } from 'react'

const LINES: { raw: string; result: ReactNode; style: string }[] = [
  { raw: '# Voyage à Lisbonne', result: 'Voyage à Lisbonne', style: 't' },
  { raw: 'Trois jours en **avril**.', result: <>Trois jours en <b>avril</b>.</>, style: 'n' },
  { raw: '## À préparer', result: 'À préparer', style: 's' },
  { raw: '- Billets de train', result: '•  Billets de train', style: 'n' },
  { raw: '- Réserver l’hôtel', result: '•  Réserver l’hôtel', style: 'n' },
  { raw: '## Le conseil', result: 'Le conseil', style: 's' },
  { raw: '> De bonnes chaussures !', result: 'De bonnes chaussures !', style: 'q' },
  { raw: 'Lire [le guide](guide.md)', result: <>Lire <u>le guide</u></>, style: 'n' },
]

/** Un petit document que le curseur met en forme ligne par ligne. */
export function DemoSheet() {
  const [count, setCount] = useState(4)
  return (
    <div className="sheet">
      <div className="sheet-lines">
        {LINES.map(({ raw, result, style }, i) => (
          <div key={raw} className={i < count ? style : 'raw'}>
            <span>{i < count ? result : raw}</span>
          </div>
        ))}
      </div>
      <label htmlFor="demo">Faites glisser pour mettre en forme, ligne par ligne</label>
      <input
        id="demo"
        type="range"
        min={0}
        max={LINES.length}
        value={count}
        aria-valuetext={`${count} lignes sur ${LINES.length} mises en forme`}
        onChange={(e) => setCount(Number(e.target.value))}
      />
    </div>
  )
}
