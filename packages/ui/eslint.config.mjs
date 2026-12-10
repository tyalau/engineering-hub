// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import reactConfig from '@tyalau/eslint-config/react'
import storybook from 'eslint-plugin-storybook'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  {
    ignores: ['dist/', 'storybook-static/'],
  },
  ...reactConfig,
  {
    files: ['src/components/**/*.{ts,tsx}'],
    rules: {
      'react-refresh/only-export-components': 'off',
    },
  },
  ...storybook.configs['flat/recommended'],

  // Architecture boundaries (see the root CLAUDE.md): the library never depends on an app or on Next.js
  {
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['next', 'next/*', '@next/*'],
              message: '@tyalau/ui must stay framework-agnostic React. Do not import Next.js.',
            },
            {
              group: ['**/apps/**'],
              message: 'packages/* must never import from apps/*.',
            },
          ],
        },
      ],
    },
  },
])
