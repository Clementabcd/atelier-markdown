import { useState } from 'react'

export function CopyButton({ text, label = 'Copier' }: { text: string; label?: string }) {
  const [message, setMessage] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setMessage('Copié.')
    } catch {
      setMessage('Copie refusée par le navigateur.')
    }
    setTimeout(() => setMessage(''), 2500)
  }

  return (
    <>
      <button type="button" onClick={copy}>
        {label}
      </button>
      <span role="status">{message}</span>
    </>
  )
}
