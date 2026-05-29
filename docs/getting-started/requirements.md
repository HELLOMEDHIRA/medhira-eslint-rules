# Requirements

Before installing MEDHIRA ESLint Rules, ensure your environment meets these requirements.

## Runtime

| Requirement | Version | Notes |
|-------------|---------|-------|
| **Node.js** | 18 or later | LTS recommended |
| **ESLint** | 8.40.0 or later | Flat config supported (ESLint 9+) |
| **@typescript-eslint/parser** | ^8.0.0 | Required for JSX and TypeScript files |

## Parser Configuration

This plugin inspects JSX AST nodes. Your ESLint parser must support JSX:

```js
// eslint.config.js
import tsParser from '@typescript-eslint/parser';

export default [
  {
    files: ['**/*.{ts,tsx,jsx}'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
  },
];
```

## What Gets Published

Only compiled output from `lib/` is published to npm — source code, tests, and documentation are **not** included in the package tarball.

## Next Steps

- [Installation](installation.md)
- [Quick Start](quick-start.md)
