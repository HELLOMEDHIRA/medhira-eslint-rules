# no-commented-jsx

Disallow commented-out JSX elements inside JSX block comments.

## Description

This rule helps prevent accidental commented-out JSX code left behind during development. It scans **`{/* ... */}`** JSX block comments for JSX-like tag patterns.

!!! note "Scope"
    This rule only checks JSX block comments (`{/* ... */}`). Ordinary `//` line comments are **not** inspected.

## Rule Details

This rule reports when a JSX block comment contains JSX tag patterns:

```jsx
// ❌ Reported
{/* <Button>Click Me</Button> */}
{/* <Button /> */}
```

```jsx
// ✅ Allowed
{/* TODO: implement later */}
{/* plain comment without tags */}
<Button>Click</Button>
```

## Examples

### Invalid

```jsx
{/* <Button>Click Me</Button> */}

{/* <My.Component /> */}

{/*
  <div>
    <Button>Click Me</Button>
  </div>
*/}
```

### Valid

```jsx
// Normal line comment — not checked by this rule
const enabled = true;

{/* TODO: Fix this later */}
{/* FIXME: Implement handler */}
{/* plain descriptive comment */}

<Button>Click</Button>
```

## Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `ignorePattern` | `string` | — | Regex pattern; matching comments are ignored |

### ignorePattern

Ignore comments matching the specified pattern:

```js
{
  "rules": {
    "medhira-eslint-rules/no-commented-jsx": [
      "error",
      { "ignorePattern": "TODO|FIXME|HACK" }
    ]
  }
}
```

!!! warning
    An invalid `ignorePattern` regex will report a configuration error when ESLint runs.

## Configuration

```js
// Flat config — basic
'medhira-eslint-rules/no-commented-jsx': 'error'

// Flat config — with options
'medhira-eslint-rules/no-commented-jsx': ['error', { ignorePattern: 'TODO' }]

// Legacy .eslintrc
"medhira-eslint-rules/no-commented-jsx": ["error", { "ignorePattern": "TODO" }]
```

## When Not To Use It

If you frequently comment JSX in block comments during development and don't want to enforce cleanup, disable this rule or use `ignorePattern`.

## Additional Resources

- [ESLint Plugin Documentation](https://eslint.org/docs/latest/extend/plugins)
- [@typescript-eslint](https://typescript-eslint.io)

## Next Section

- [Architecture](../architecture/overview.md)
- [License](../about/license.md)
