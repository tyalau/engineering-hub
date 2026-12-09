import nextConfig from '@tyalau/eslint-config/next'
import { defineConfig } from 'eslint/config'

const eslintConfig = defineConfig([
  ...nextConfig,

  // Architecture boundaries (see the root CLAUDE.md): use a package only through its public exports
  {
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@tyalau/*/src', '@tyalau/*/src/*'],
              message: 'Import from the public exports (for example @tyalau/ui/Button), not from src.',
            },
            {
              group: ['**/packages/**'],
              message: 'Import packages by name (@tyalau/*), not by relative path.',
            },
          ],
        },
      ],
    },
  },
])

export default eslintConfig
