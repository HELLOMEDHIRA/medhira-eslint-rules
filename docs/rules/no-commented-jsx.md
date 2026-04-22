# no-commented-jsx

Disallow commented-out JSX elements.

## Description

This rule helps prevent accidental commented-out JSX code that may have been left behind during development. Commented JSX can clutter codebase and may indicate incomplete or work-in-progress code.

## Rule Details

This rule reports commented JSX elements in your code.

```js
// This will report:
{/* <Button>Click Me</Button> */}
```

## Examples

### Invalid

```jsx
// {this.props.enabled && <Button />}
{/* 
  <div>
    <Button>Click Me</Button>
  </div> 
*/}
```

### Valid

```jsx
// Normal comment
{/* TODO: Fix this later */}
{/* FIXME: Implement handler */}
```

## Options

This rule accepts an optional options object:

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `ignorePattern` | string | - | Regex pattern to ignore certain comments |

### ignorePattern

Ignore comments matching the specified pattern:

```js
{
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

## Configuration

```js
// Basic
"medhira-eslint-rules/no-commented-jsx": "error"

// With options
"medhira-eslint-rules/no-commented-jsx": ["error", { "ignorePattern": "TODO" }]
```

## When Not To Use It

If you frequently comment JSX while developing and don't want to enforce uncommenting, you may not want to use this rule.

## Additional Resources

- [ESLint Plugin Documentation](https://eslint.org/docs/developer-guide/working-with-plugins)
- [@typescript-eslint](https://typescript-eslint.io)

## Next Section

- [License](../about/license.md)