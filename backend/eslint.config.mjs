// backend/eslint.config.mjs (versión corregida SIN REACT)

import globals from 'globals';
import pluginJs from '@eslint/js';
import tseslint from 'typescript-eslint';

// Importaciones para solucionar el problema de __dirname
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// La forma moderna de obtener __dirname en un ES Module
const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default [
  // Usamos 'node' en lugar de 'browser' para un proyecto de backend
  { languageOptions: { globals: globals.node } },
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  {
    rules: {
      '@typescript-eslint/no-unsafe-return': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/interface-name-prefix': 'off',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
];