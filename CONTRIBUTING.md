# Contributing to Gantt Chart Pro

First off, thank you for considering contributing to Gantt Chart Pro! 🎉

## 🤝 How Can I Contribute?

### Reporting Bugs 🐛

Before creating bug reports, please check the issue list as you might find out that you don't need to create one. When you are creating a bug report, please include as many details as possible:

* **Use a clear and descriptive title**
* **Describe the exact steps to reproduce the problem**
* **Provide specific examples**
* **Describe the behavior you observed and what you expected**
* **Include screenshots or animated GIFs if possible**
* **Mention your browser and OS version**

### Suggesting Enhancements 💡

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

* **Use a clear and descriptive title**
* **Provide a step-by-step description of the suggested enhancement**
* **Provide specific examples to demonstrate the steps**
* **Describe the current behavior and expected behavior**
* **Explain why this enhancement would be useful**

### Pull Requests 🔧

1. **Fork the repo** and create your branch from `main`
2. **Make your changes** in a new git branch:
   ```bash
   git checkout -b feature/my-new-feature
   ```
3. **Follow the code style** of the project
4. **Write tests** if applicable
5. **Update documentation** if needed
6. **Commit your changes** using semantic commit messages:
   ```
   feat: add critical path calculation
   fix: resolve drag & drop issue
   docs: update README screenshots
   ```
7. **Push to your fork** and submit a pull request

## 💻 Development Setup

### Prerequisites
- Node.js 18+ (or 16+)
- npm or yarn
- Git

### Setup Steps

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/gantt-chart-pro.git
cd gantt-chart-pro

# Install dependencies
npm install

# Run development server
npm run dev

# Open browser to http://localhost:3000
```

## 📝 Code Style Guide

### JavaScript/React
- Use functional components with hooks
- Prefer `const` over `let`
- Use meaningful variable names
- Keep components under 300 lines
- Extract reusable logic into custom hooks

### Example:
```javascript
// ✅ Good
const handleTaskUpdate = (taskId, field, value) => {
  setTasks(tasks.map(t => 
    t.id === taskId ? { ...t, [field]: value } : t
  ));
};

// ❌ Bad
const update = (a, b, c) => {
  setTasks(tasks.map(x => x.id === a ? { ...x, [b]: c } : x));
};
```

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation only
- `style:` - Code style (formatting, semicolons, etc)
- `refactor:` - Code restructuring
- `perf:` - Performance improvement
- `test:` - Adding tests
- `chore:` - Build process, dependencies

**Examples:**
```
feat: add critical path calculation algorithm
fix: resolve timezone issue in date calculations
docs: add TypeScript usage examples to README
refactor: split GanttChart into smaller components
perf: optimize timeline rendering with React.memo
test: add unit tests for task dependency logic
chore: update dependencies to latest versions
```

## 🧪 Testing

We use Vitest for unit tests (planned):

```bash
# Run tests
npm test

# Run tests in watch mode
npm test -- --watch

# Generate coverage report
npm test -- --coverage
```

## 📁 Project Structure

```
gantt-chart-pro/
├── src/
│   ├── components/          # React components
│   │   └── GanttChart.jsx   # Main component (needs refactoring)
│   ├── hooks/               # Custom hooks (planned)
│   ├── utils/               # Utility functions (planned)
│   ├── types/               # TypeScript types (planned)
│   ├── App.jsx              # App wrapper
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── docs/                    # Documentation
└── tests/                   # Test files (planned)
```

## 🎯 Areas Needing Help

### High Priority 🔥
- [ ] **Critical Path Algorithm** - Implement CPM (Critical Path Method)
- [ ] **Component Refactoring** - Split GanttChart.jsx into smaller components
- [ ] **TypeScript Migration** - Add TypeScript support
- [ ] **Unit Tests** - Add Vitest tests for core functionality

### Medium Priority 📝
- [ ] **Resource Management** - Add resource allocation features
- [ ] **Baseline Comparison** - Compare planned vs actual
- [ ] **Advanced Filtering** - Search and filter tasks
- [ ] **Performance Optimization** - Virtualization for large projects

### Low Priority 💡
- [ ] **Dark Mode** - Add theme switching
- [ ] **Mobile Support** - Responsive design
- [ ] **i18n** - Multi-language support
- [ ] **Export to PDF/PNG** - Additional export formats

## 🚀 Feature Requests

Have an idea? Please check:
1. Existing issues to avoid duplicates
2. The [roadmap](README.md#-roadmap) to see if it's planned
3. Create a new issue with the `enhancement` label

## 📖 Documentation

Help improve documentation by:
- Fixing typos and grammar
- Adding code examples
- Creating tutorials or guides
- Recording video walkthroughs
- Translating to other languages

## 🐞 Bug Fixes

When fixing bugs:
1. Create an issue first (if it doesn't exist)
2. Reference the issue in your PR: "Fixes #123"
3. Add tests to prevent regression
4. Update documentation if needed

## 🎨 Design Guidelines

- Keep UI clean and minimal
- Follow MS Project conventions where applicable
- Ensure accessibility (ARIA labels, keyboard navigation)
- Test on multiple browsers (Chrome, Firefox, Safari, Edge)
- Maintain consistent spacing and colors (Tailwind classes)

## 📦 Releasing

Releases are managed by maintainers:
1. Update version in `package.json`
2. Update `CHANGELOG.md`
3. Create git tag: `git tag v1.1.0`
4. Push tag: `git push origin v1.1.0`
5. GitHub Actions will build and deploy

## 🔍 Code Review Process

All pull requests require:
- ✅ Code review from maintainer
- ✅ All tests passing
- ✅ No merge conflicts
- ✅ Documentation updated
- ✅ Semantic commit messages

## 💬 Communication

- **GitHub Issues** - Bug reports, feature requests
- **GitHub Discussions** - General questions, ideas
- **Pull Request Comments** - Code-specific discussions

## 📜 Code of Conduct

### Our Pledge
We pledge to make participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

### Our Standards
Examples of behavior that contributes to a positive environment:
- Using welcoming and inclusive language
- Being respectful of differing viewpoints
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards other community members

### Enforcement
Instances of abusive, harassing, or otherwise unacceptable behavior may be reported by contacting the project maintainers.

## 🙏 Recognition

Contributors will be recognized in:
- `README.md` Contributors section
- GitHub Insights page
- Release notes for significant contributions

## 📚 Resources

- [React Documentation](https://react.dev/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [date-fns Documentation](https://date-fns.org/)
- [Git Branching Model](https://nvie.com/posts/a-successful-git-branching-model/)

## ❓ Questions?

Don't hesitate to ask! Open an issue with the `question` label or start a discussion.

---

**Thank you for contributing to Gantt Chart Pro!** 🎉

Every contribution, no matter how small, makes a difference. Happy coding! 💻
