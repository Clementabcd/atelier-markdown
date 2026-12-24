import { useEffect, useState } from 'react'

/** Un état conservé dans le navigateur. `isValid` écarte les données abîmées. */
export function useLocalStorage<T>(
  key: string,
  initial: T,
  isValid: (value: unknown) => value is T,
) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(key) ?? 'null')
      return isValid(stored) ? stored : initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Stockage plein ou bloqué : l'application continue sans sauvegarde.
    }
  }, [key, value])

  return [value, setValue] as const
}
