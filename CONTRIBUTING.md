# Contributing to Family Tree App

Thank you for considering contributing to Family Tree App! This document provides guidelines and instructions for contributing.

## Code of Conduct

By participating in this project, you agree to abide by our Code of Conduct:

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on constructive criticism
- Accept responsibility for your actions

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:

1. **Clear title**: Describe the bug concisely
2. **Steps to reproduce**: List exact steps to trigger the bug
3. **Expected behavior**: What should happen
4. **Actual behavior**: What actually happens
5. **Environment**: OS, browser, Node version, etc.
6. **Screenshots**: If applicable

### Suggesting Features

For feature requests, please create an issue with:

1. **Clear description**: What feature you want
2. **Use case**: Why it's needed
3. **Proposed solution**: How it might work
4. **Alternatives**: Other solutions you've considered

### Pull Requests

1. **Fork the repository**
2. **Create a branch**: `git checkout -b feature/your-feature-name`
3. **Make your changes**
4. **Write tests**: Maintain or improve test coverage
5. **Run tests**: `npm test`
6. **Run linting**: `npm run lint`
7. **Commit**: Use conventional commits (see below)
8. **Push**: `git push origin feature/your-feature-name`
9. **Create PR**: With clear description

## Development Setup

1. Clone your fork:
```bash
git clone https://github.com/YOUR_USERNAME/family-tree-app.git
cd family-tree-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
# Edit .env.local with your values
```

4. Set up database:
```bash
npm run db:migrate
npm run db:seed
```

5. Run development server:
```bash
npm run dev
```

## Coding Standards

### TypeScript

- Use TypeScript strict mode
- Define types for all functions
- Avoid `any` type when possible
- Use interfaces for object shapes

### Code Style

- Use ESLint and Prettier (configured)
- 2 spaces for indentation
- Single quotes for strings
- Semicolons required
- Max line length: 80 characters

### Naming Conventions

- **Files**: `kebab-case.ts`
- **Components**: `PascalCase.tsx`
- **Functions**: `camelCase`
- **Constants**: `UPPER_SNAKE_CASE`
- **Types/Interfaces**: `PascalCase`

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
type(scope): subject

body (optional)

footer (optional)
```

**Types**:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style (formatting)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

**Examples**:
```
feat(members): add member search functionality
fix(auth): resolve token expiration issue
docs(readme): update installation instructions
```

### Testing

- Write tests for new features
- Update tests when modifying code
- Aim for 80%+ coverage
- Test edge cases and error conditions

**Test Structure**:
```typescript
describe('MemberService', () => {
  describe('createMember', () => {
    it('should create a member successfully', async () => {
      // Arrange
      const memberData = { ... };

      // Act
      const result = await MemberService.createMember(familyId, memberData);

      // Assert
      expect(result).toBeDefined();
      expect(result.firstName).toBe(memberData.firstName);
    });

    it('should throw error for invalid data', async () => {
      // Test error case
    });
  });
});
```

## Project Structure

Follow the established folder structure:

```
src/
├── app/              # Next.js pages and routes
├── components/       # React components
├── lib/
│   ├── db/          # Database models and migrations
│   ├── services/    # Business logic
│   ├── utils/       # Utility functions
│   └── validations/ # Zod schemas
├── hooks/           # Custom React hooks
└── types/           # TypeScript types
```

## Documentation

- Update README.md for user-facing changes
- Update ARCHITECTURE.md for architectural changes
- Add JSDoc comments for functions
- Include inline comments for complex logic

## Review Process

1. **Automated checks**: Must pass CI/CD
2. **Code review**: At least one approval required
3. **Testing**: All tests must pass
4. **Documentation**: Must be updated

## Questions?

- Create an issue with `question` label
- Check existing issues and discussions
- Read the documentation first

## License

By contributing, you agree that your contributions will be licensed under the same license as the project (MIT License).

Thank you for contributing! 🎉
