# Installation

This guide will help you install MEDHIRA ESLint Rules.

## Requirements

See [Requirements](requirements.md) for Node.js, ESLint, and parser versions.

## Install the Package

```bash
# NPM
npm install medhira-eslint-rules --save-dev

# Yarn
yarn add medhira-eslint-rules --dev

# pnpm
pnpm add medhira-eslint-rules --save-dev
```

## Peer Dependencies

Install ESLint and the TypeScript ESLint parser if you haven't already:

```bash
# NPM
npm install eslint @typescript-eslint/parser --save-dev

# Yarn
yarn add eslint @typescript-eslint/parser --dev

# pnpm
pnpm add eslint @typescript-eslint/parser --save-dev
```

## Verify Installation

```bash
npm list medhira-eslint-rules
```

## Next Steps

- [Quick Start](quick-start.md) — configure your first rule
- [Rules](../rules/no-commented-jsx.md) — available rules
