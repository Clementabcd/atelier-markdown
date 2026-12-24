import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  // Chemins relatifs : le site fonctionne aussi dans un sous-dossier.
  base: './',
  plugins: [react()],
  test: { environment: 'jsdom', setupFiles: './src/test-setup.ts' },
})
