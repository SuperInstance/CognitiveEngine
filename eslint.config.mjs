// Flat config for ESLint 10 (eslintrc formats are no longer supported).
// eslint:recommended plus plugin:@typescript-eslint/recommended, with the
// core rules that TypeScript already handles turned off for TypeScript files.
import js from '@eslint/js';
import tsParser from '@typescript-eslint/parser';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import globals from 'globals';

const tsBase = tsPlugin.configs['eslint-recommended'].overrides[0].rules;

export default [
  {
    ignores: ['dist/**', 'node_modules/**', 'coverage/**'],
  },
  {
    ...js.configs.recommended,
    files: ['**/*.js', '**/*.ts'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: { ...globals.node },
    },
  },
  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: tsParser,
      sourceType: 'module',
    },
    plugins: { '@typescript-eslint': tsPlugin },
    rules: {
      ...tsBase,
      ...tsPlugin.configs.recommended.rules,
      // Same convention as the other SuperInstance packages: parameters that
      // are part of a signature but intentionally unused are prefixed with _.
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
];
