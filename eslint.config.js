import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';

// Flat config (ESLint 10). typescript-eslint's non-type-checked recommended set keeps CI fast;
// react-hooks + react-refresh guard the two React-specific footguns. eslint-config-prettier is
// last so Prettier owns all formatting. The generated API types and build output aren't linted.
export default tseslint.config(
  { ignores: ['dist', 'node_modules', 'coverage', 'src/lib/api-types.ts'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2023,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
  {
    // Node-context config files.
    files: ['*.{js,ts}', 'vite.config.ts'],
    languageOptions: { globals: globals.node },
  },
  prettier,
);
