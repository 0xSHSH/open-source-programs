# Contributing to Open Source Programs

We welcome contributions from developers of all skill levels! This guide will help you get started quickly.

## How to Contribute

1. **Fork the repository**
   Click the **Fork** button at the top‑right of the GitHub page to create your own copy.

2. **Clone your fork**
   ```bash
   git clone https://github.com/<your‑username>/open-source-programs.git
   cd open-source-programs
   ```

3. **Create a new branch**
   ```bash
   git checkout -b my‑feature-or‑bugfix
   ```

4. **Install dependencies**
   ```bash
   npm ci
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

6. **Make your changes**
   - Follow the existing code style (see the `prettier` and `eslint` configs).
   - Add or update tests if applicable.
   - Update documentation (`README.md`, component docs, etc.).

7. **Run linting and formatting**
   ```bash
   npm run lint
   npm run format
   ```

8. **Run the test suite** (if any)
   ```bash
   npm run test
   ```

9. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: short description of your change"
   ```

10. **Push to your fork**
    ```bash
    git push origin my‑feature-or‑bugfix
    ```

11. **Open a Pull Request**
    - Go to the original repository and click **New Pull Request**.
    - Provide a clear title and description of what you changed.
    - Reference any related issues (e.g., `Fixes #42`).

## Code Style
- **Prettier** for formatting (`npm run format`).
- **ESLint** for linting (`npm run lint`).
- Follow the existing folder structure and naming conventions.

## Testing
- Add unit tests under the `__tests__` folder.
- Run `npm run test` locally before submitting a PR.

## Documentation
- Keep the `README.md` up‑to‑date.
- Add JSDoc comments for new functions or components.

## Reporting Issues
- Use the **GitHub Issues** tab.
- Provide a clear title, description, steps to reproduce, and screenshots if applicable.

## Community
- Join our Discord/Slack channel (link in the README).
- Follow the Code of Conduct (see `CODE_OF_CONDUCT.md`).

Thank you for helping make Open Source Programs better! 🎉
