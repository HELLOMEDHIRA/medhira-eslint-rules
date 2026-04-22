# Quick Start

Get started with MEDHIRA ESLint Rules in 5 minutes.

## Basic Configuration

Step 1: Add the plugin to your ESLint config:

```js
// eslint.config.js
import medhira from 'medhira-eslint-rules';

export default [
  {
    plugins: {
      'medhira-eslint-rules': medhira
    },
    rules: {
      'medhira-eslint-rules/no-commented-jsx': 'error'
    }
  }
];
```

Step 2: Or in `.eslintrc.json`:

```json
{
  "plugins": ["medhira-eslint-rules"],
  "rules": {
    "medhira-eslint-rules/no-commented-jsx": "error"
  }
}
```

## With TypeScript

```js
// eslint.config.js
import tseslint from 'typescript-eslint';
import medhira from 'medhira-eslint-rules';

export default [
  ...tseslint.configs.recommended,
  {
    plugins: {
      'medhira-eslint-rules': medhira
    },
    rules: {
      'medhira-eslint-rules/no-commented-jsx': 'error'
    }
  }
];
```

## With Options

```js
{
  "plugins": ["medhira-eslint-rules"],
  "rules": {
    "medhira-eslint-rules/no-commented-jsx": [
      "error",
      {
        "ignorePattern": "TODO|FIXME|HACK"
      }
    ]
  }
}
```

## Run ESLint

```bash
npm run lint
# or
npx eslint src/
```

## Next Section

- [Rules](../rules/no-commented-jsx.md)