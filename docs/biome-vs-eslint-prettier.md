# Why Biome Over ESLint + Prettier

- **Single tool**: Replaces both ESLint (linting) and Prettier (formatting) with one binary.
- **Much faster**: Written in Rust; runs significantly faster than Node-based ESLint + Prettier.
- **Zero config conflicts**: No need for `eslint-config-prettier` or `eslint-plugin-prettier` to stop rules from fighting each other.
- **Simpler setup**: One config file (`biome.json`) instead of multiple config/ignore files (`.eslintrc`, `.prettierrc`, `.eslintignore`, `.prettierignore`).
- **Fewer dependencies**: Eliminates dozens of `eslint-*` and `prettier-*` packages from `node_modules` and `package.json`.
- **Built-in TypeScript & JSX support**: Works out of the box without extra parsers or plugins.
- **Unified CLI**: One command (`biome check --write`) formats, lints, and organizes imports together.
