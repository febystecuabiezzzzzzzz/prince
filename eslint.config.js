// Memuat aturan JavaScript, global browser, dan aturan khusus React.
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

// Menggabungkan aturan lint untuk menjaga konsistensi dan menghindari pola yang keliru.
export default defineConfig([
  // Hasil build tidak perlu diperiksa karena dibuat otomatis.
  globalIgnores(['dist']),
  {
    // Aturan berikut berlaku untuk semua berkas JavaScript dan JSX.
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])
