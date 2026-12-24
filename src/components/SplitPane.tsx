import type { KeyboardEvent, Ref } from 'react'
import { Preview } from './Preview'

interface Props {
  id: string
  value: string
  onChange: (value: string) => void
  onKeyDown?: (event: KeyboardEvent<HTMLTextAreaElement>) => void
  textareaRef?: Ref<HTMLTextAreaElement>
  spellCheck?: boolean
}

/** Le Markdown à gauche, son résultat à droite. */
export function SplitPane({ id, value, onChange, onKeyDown, textareaRef, spellCheck = true }: Props) {
  return (
    <div className="pair">
      <div className="src">
        <label htmlFor={id}>Votre Markdown</label>
        <textarea
          id={id}
          ref={textareaRef}
          value={value}
          spellCheck={spellCheck}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
        />
      </div>
      <div className="out">
        <b>Résultat</b>
        <Preview source={value} />
      </div>
    </div>
  )
}
