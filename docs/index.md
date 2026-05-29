---
title: MEDHIRA ESLint Rules
---

<p align="center">
  <img src="https://raw.githubusercontent.com/HELLOMEDHIRA/medhira/main/assets/medhira-logo.png" alt="MEDHIRA Logo" width="150"/>
</p>

<p align="center">
  <strong>Engineering Intelligence Across Everything</strong>
</p>

---

`medhira-eslint-rules` is a custom ESLint plugin that provides rules to enforce best practices and avoid common pitfalls in JavaScript and TypeScript codebases.

!!! note "Requirements"
    This package requires **Node.js 18+**, **ESLint 8.40+**, and **`@typescript-eslint/parser`** for JSX/TypeScript files.

## Why MEDHIRA?

In modern development, code quality is paramount. **MEDHIRA ESLint Rules** provides:

- **Custom ESLint Rules** — tailored for best practices
- **TypeScript Support** — full TS/ESLint integration
- **JSX-Aware** — specialized rules for React/JSX codebases
- **Framework Agnostic** — works with React, Vue, Angular, Node.js

## Key Features

- :material-shield-check: **Custom Rules** — enforce best practices
- :material-language-typescript: **TypeScript Ready** — full TS support
- :material-react: **JSX Support** — specialized JSX rules
- :material-cog: **Configurable** — flexible options

## Quick Example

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

## Architecture

```mermaid
flowchart LR
    A[Install plugin] --> B[Configure ESLint]
    B --> C[Enable rules]
    C --> D[Run eslint]
    D --> E[Fix reported issues]
```

## Sponsor & Support

To keep this library maintained and up-to-date, please consider sponsoring it on GitHub.

Or, if you're looking for private support or help in customizing the experience, reach out to us at **hello.medhira@gmail.com**

---

**MEDHIRA** — Engineering Intelligence Across Everything
