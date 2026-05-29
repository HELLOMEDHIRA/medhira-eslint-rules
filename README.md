<p align="center">
  <img src="https://raw.githubusercontent.com/HELLOMEDHIRA/medhira/main/assets/medhira-logo.png" alt="MEDHIRA Logo" width="180"/>
</p>

<h1 align="center">medhira-eslint-rules</h1>

<p align="center">
  <strong>Custom ESLint rules for JavaScript &amp; TypeScript — powered by MEDHIRA</strong>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/medhira-eslint-rules"><img src="https://img.shields.io/npm/v/medhira-eslint-rules?style=flat-square&color=indigo" alt="npm version"/></a>
  <a href="https://www.npmjs.com/package/medhira-eslint-rules"><img src="https://img.shields.io/npm/dm/medhira-eslint-rules?style=flat-square&color=indigo" alt="npm downloads"/></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-blue?style=flat-square" alt="License"/></a>
  <a href="https://medhira-eslint-rules.readthedocs.io"><img src="https://img.shields.io/badge/docs-readthedocs-indigo?style=flat-square" alt="Documentation"/></a>
  <a href="https://github.com/HELLOMEDHIRA/medhira-eslint-rules/actions"><img src="https://img.shields.io/github/actions/workflow/status/HELLOMEDHIRA/medhira-eslint-rules/ci.yml?branch=main&style=flat-square" alt="CI"/></a>
</p>

<p align="center">
  <em>Engineering Intelligence Across Everything</em>
</p>

---

## Overview

`medhira-eslint-rules` is an ESLint plugin that ships focused, production-ready rules for JSX and TypeScript codebases. It works with **ESLint flat config** (v9+) and legacy `.eslintrc` setups.

## Features

| | |
|---|---|
| 🛡️ | **Purpose-built rules** — enforce real-world best practices |
| 📘 | **TypeScript ready** — built with `@typescript-eslint/utils` |
| ⚛️ | **JSX-aware** — detects commented-out JSX in block comments |
| 🔧 | **Configurable** — per-rule options with schema validation |
| 📦 | **Minimal footprint** — only compiled `lib/` ships to npm |

## Quick Start

```bash
npm install medhira-eslint-rules eslint @typescript-eslint/parser --save-dev
```

```js
// eslint.config.js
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

Or use the bundled recommended config:

```js
import medhira from 'medhira-eslint-rules';

export default [
  {
    plugins: { 'medhira-eslint-rules': medhira },
    ...medhira.configs['flat/recommended'],
  },
];
```

## Rules

| Rule | Description | Config |
|------|-------------|--------|
| [`no-commented-jsx`](https://medhira-eslint-rules.readthedocs.io/en/latest/rules/no-commented-jsx/) | Disallow commented-out JSX inside `{/* ... */}` block comments | `{ ignorePattern?: string }` |

## Architecture

```mermaid
flowchart TB
    subgraph Consumer["Your project"]
        ESLint["ESLint"]
        Config["eslint.config.js"]
    end

    subgraph Plugin["medhira-eslint-rules"]
        Entry["lib/index.js"]
        Rules["rules"]
        Configs["configs.recommended"]
    end

    Config --> ESLint
    ESLint --> Entry
    Entry --> Rules
    Entry --> Configs
    Rules --> NoCommentedJsx["no-commented-jsx"]
```

```mermaid
sequenceDiagram
    participant ESLint
    participant Rule as no-commented-jsx
    participant AST as JSXEmptyExpression

    ESLint->>Rule: create(context)
    ESLint->>AST: traverse JSX tree
    AST->>Rule: visit JSXEmptyExpression
    Rule->>Rule: scan comments for JSX tags
    alt JSX found and not ignored
        Rule->>ESLint: report violation
    end
```

## Requirements

| Dependency | Version |
|------------|---------|
| Node.js | ≥ 18 |
| ESLint | ≥ 8.40.0 |
| `@typescript-eslint/parser` | ^8.0.0 (required for JSX/TS files) |

## Documentation

Full documentation is available at **[medhira-eslint-rules.readthedocs.io](https://medhira-eslint-rules.readthedocs.io)**.

- [Installation](https://medhira-eslint-rules.readthedocs.io/en/latest/getting-started/installation/)
- [Quick Start](https://medhira-eslint-rules.readthedocs.io/en/latest/getting-started/quick-start/)
- [Architecture](https://medhira-eslint-rules.readthedocs.io/en/latest/architecture/overview/)

## Contributing

Contributions are welcome! See [Contributing Guide](https://medhira-eslint-rules.readthedocs.io/en/latest/about/contributing/) for setup and PR guidelines.

```bash
git clone https://github.com/HELLOMEDHIRA/medhira-eslint-rules.git
cd medhira-eslint-rules
npm install
npm test && npm run lint && npm run build
```

## Sponsor & Support

To keep this library maintained and up-to-date, please consider [sponsoring on GitHub](https://github.com/sponsors/HELLOMEDHIRA).

For private support or customization, reach out at **hello.medhira@gmail.com**.

## About MEDHIRA

**MEDHIRA** — Engineering Intelligence Across Everything

- Website: [medhira.readthedocs.io](https://medhira.readthedocs.io/en/latest/)
- GitHub: [github.com/HELLOMEDHIRA](https://github.com/HELLOMEDHIRA)
- Email: hello.medhira@gmail.com

---

## License

[Apache-2.0](LICENSE)

<p align="center"><sub>Made with passion by MEDHIRA</sub></p>
