import { defineConfig } from 'eslint/config';
import globals from 'globals';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default defineConfig([
  { files: ['**/*.{js,mjs,cjs,ts}'] },
  { files: ['**/*.{js,mjs,cjs,ts}'], languageOptions: { globals: {...globals.browser, ...globals.node} } },
  { files: ['**/*.{js,mjs,cjs,ts}'], plugins: { js }, extends: ['js/recommended'] },
  tseslint.configs.recommended,
  {
    rules: {
      indent: ['error', 2], // Enforce 2 spaces for indentation
      'prefer-arrow-callback': ['error'], // Enforce the use of arrow functions for callbacks
      'func-style': ['error', 'expression'], // Enforce the use of arrow functions for function expressions
      'no-trailing-spaces': ['error'], // Disallow trailing spaces
      semi: ['error', 'always'], // Enforce mandatory semicolons
      'no-multiple-empty-lines': ['error', { max: 1 }], // Disallow multiple consecutive empty lines
      quotes: ['error', 'single'], // Enforce single quotes
      'comma-dangle': ['error', 'always-multiline'], // Enforce trailing commas for multiline
      'padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: '*', next: 'return' }, // Enforce blank line before return
        { blankLine: 'always', prev: 'function', next: 'function' }, // Enforce blank line between functions
      ],
      'quote-props': ['error', 'as-needed'], // Disallow unnecessary quotes around object keys
    },
  },
]);