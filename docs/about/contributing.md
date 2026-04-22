# Contributing

Contributions are welcome! Please follow these guidelines.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/medhira-eslint-rules.git`
3. Create a feature branch: `git checkout -b feature/my-feature`

## Development Setup

```bash
# Install dependencies
npm install

# Run tests
npm test

# Run build
npm run build

# Run lint
npm run lint
```

## Pull Request Guidelines

- Follow the existing code style
- Add tests for new rules
- Update documentation for any changes
- Keep PRs focused and atomic
- Use conventional commit messages

## Commit Message Format

```
<type>(<scope>): <description>

[optional body]
[optional footer]
```

### Types

- `feat`: New rule or feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style
- `refactor`: Code refactoring
- `test`: Tests
- `chore`: Maintenance

## Creating New Rules

To add a new rule:

1. Create rule file in `src/functions/`
2. Export rule in `src/index.ts`
3. Add tests in `src/__tests__/`
4. Update documentation

## Code of Conduct

Be respectful and inclusive. We welcome contributors from all backgrounds.

## Getting Help

- Open an issue for bugs or feature requests
- Reach out to the team: hello.medhira@gmail.com

Thank you for contributing to MEDHIRA!