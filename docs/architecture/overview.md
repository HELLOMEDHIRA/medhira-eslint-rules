# Architecture Overview

This page describes how the `medhira-eslint-rules` plugin is structured and how rules execute at lint time.

## Package Layout

```mermaid
flowchart TB
    subgraph Published["Published to npm"]
        LIB["lib/"]
        INDEX["index.js — plugin entry"]
        FUNCS["functions/ — rule implementations"]
    end

    subgraph Development["Development only"]
        SRC["src/ — TypeScript source"]
        TESTS["src/__tests__/ — RuleTester suites"]
        DOCS["docs/ — Read the Docs source"]
    end

    SRC -->|tsc build| LIB
    INDEX --> FUNCS
```

!!! info "Publish boundary"
    Only `lib/index.js`, `lib/index.d.ts`, and `lib/functions/` are included in the npm package. Source, tests, and documentation never ship to consumers.

## Plugin Entry Point

The plugin exports a standard ESLint plugin object:

```js
{
  rules: { 'no-commented-jsx': RuleModule },
  configs: {
    recommended: { rules: { 'no-commented-jsx': 'error' } },
    'flat/recommended': { name: '...', rules: { ... } }
  }
}
```

## Rule Execution Flow

```mermaid
sequenceDiagram
    participant ESLint
    participant Plugin as medhira-eslint-rules
    participant Rule as no-commented-jsx
    participant Node as JSXEmptyExpression

    ESLint->>Plugin: require plugin
    Plugin-->>ESLint: { rules, configs }
    ESLint->>Rule: create(context)
    Rule->>Rule: validate ignorePattern option
    ESLint->>Node: traverse AST
    Node->>Rule: JSXEmptyExpression visitor
    Rule->>Rule: getCommentsInside(node)
    loop each comment
        Rule->>Rule: match ignorePattern?
        Rule->>Rule: contains JSX tag?
        alt violation
            Rule->>ESLint: report
        end
    end
```

## Rule Scope

The `no-commented-jsx` rule inspects **JSX block comments** (`{/* ... */}`) only. It does not scan ordinary `//` line comments. This scope is intentional — JSX block comments are the standard way to comment out JSX without syntax errors.

## CI Pipeline

```mermaid
flowchart LR
    PR[Pull Request] --> Lint[npm run lint]
    PR --> Test[npm run test]
    PR --> Build[npm run build]
    Lint --> Gate{All pass?}
    Test --> Gate
    Build --> Gate
    Gate -->|yes| Merge[Ready to merge]
```

## Adding a New Rule

1. Create a rule module under the rules directory in source
2. Register it in the plugin entry point
3. Add RuleTester coverage
4. Document the rule under `docs/rules/`

See [Contributing](../about/contributing.md) for the full workflow.
