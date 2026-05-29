# Contributing

Contributions are welcome! Please follow these guidelines.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/medhira-eslint-rules.git`
3. Create a feature branch: `git checkout -b feature/my-feature`

## Development Setup

```bash
npm install
npm test
npm run build
npm run lint
```

## Pull Request Guidelines

- Follow the existing code style
- Add RuleTester tests for new or changed rules
- Update documentation for any user-facing changes
- Keep PRs focused and atomic
- Use conventional commit messages

## Commit Message Format

```
<type>(<scope>): <description>

[optional body]
[optional footer]
```

### Types

| Type | Use for |
|------|---------|
| `feat` | New rule or feature |
| `fix` | Bug fix |
| `docs` | Documentation |
| `style` | Code style |
| `refactor` | Code refactoring |
| `test` | Tests |
| `chore` | Maintenance |

## Creating New Rules

1. Add a rule module in the source rules directory
2. Register the rule in the plugin entry point
3. Add RuleTester tests
4. Add documentation under `docs/rules/`

## Code of Conduct

Be respectful and inclusive. We welcome contributors from all backgrounds.

## Getting Help

- Open an issue for bugs or feature requests
- Reach out to the team: hello.medhira@gmail.com

Thank you for contributing to MEDHIRA!
