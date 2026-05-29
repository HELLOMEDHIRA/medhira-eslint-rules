# Quick Start

Get started with MEDHIRA ESLint Rules in a few minutes.

## Flat Config (ESLint 9+)

**Step 1:** Create or update `eslint.config.js`:

```js
import medhira from 'medhira-eslint-rules';

export default [
  {
    plugins: { 'medhira-eslint-rules': medhira },
    rules: {
      'medhira-eslint-rules/no-commented-jsx': 'error',
    },
  },
];
```

**Step 2:** Or use the recommended preset:

```js
import medhira from 'medhira-eslint-rules';

export default [
  {
    plugins: { 'medhira-eslint-rules': medhira },
    ...medhira.configs['flat/recommended'],
  },
];
```

## Legacy Config (`.eslintrc`)

```json
{
  "plugins": ["medhira-eslint-rules"],
  "extends": ["plugin:medhira-eslint-rules/recommended"],
  "rules": {
    "medhira-eslint-rules/no-commented-jsx": [
      "error",
      { "ignorePattern": "TODO|FIXME" }
    ]
  }
}
```

## With TypeScript & JSX

```js
import tsParser from '@typescript-eslint/parser';
import medhira from 'medhira-eslint-rules';

export default [
  {
    files: ['**/*.{ts,tsx,jsx}'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    plugins: { 'medhira-eslint-rules': medhira },
    rules: {
      'medhira-eslint-rules/no-commented-jsx': 'error',
    },
  },
];
```

## Setup Flow

```mermaid
flowchart TD
    A[Install medhira-eslint-rules] --> B[Install peer deps]
    B --> C{Config format?}
    C -->|Flat config| D[eslint.config.js]
    C -->|Legacy| E[.eslintrc.json]
    D --> F[Enable rules]
    E --> F
    F --> G[npx eslint src/]
```

## Run ESLint

```bash
npm run lint
# or
npx eslint src/
```

## Next Section

- [Rules](../rules/no-commented-jsx.md)
- [Architecture](../architecture/overview.md)
