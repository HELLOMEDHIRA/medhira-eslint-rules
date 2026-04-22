# Installation

This guide will help you install MEDHIRA ESLint Rules.

## Requirements

- **Node.js** 18+
- **ESLint** 8+
- **@typescript-eslint** (for TypeScript support)

## Install the Package

```bash
# NPM
npm install medhira-eslint-rules --save-dev

# Yarn
yarn add medhira-eslint-rules --dev
```

## Peer Dependencies

If you haven't already, install ESLint and TypeScript ESLint:

```bash
# NPM
npm install eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin --save-dev

# Yarn
yarn add eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin --dev
```

## Verify Installation

Check that the package is installed correctly:

```bash
npm list medhira-eslint-rules
```

## Next Steps

- [Quick Start](quick-start.md) - Configure your first rule
- [Rules](../rules/no-commented-jsx.md) - Available rules