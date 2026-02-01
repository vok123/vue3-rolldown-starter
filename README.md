## 2. Core Technology Stack

| Category             | Technology          | Version           | Description                                                      |
| :------------------- | :------------------ | :---------------- | :--------------------------------------------------------------- |
| **Framework**        | **Vue 3**           | ^3.5.27           | Using the Composition API and `<script setup>`.                  |
| **Build Tool**       | **Vite (Rolldown)** | v7 (Experimental) | Powered by `rolldown-vite` (Rust-based bundler) for instant HMR. |
| **Language**         | **TypeScript**      | ~5.9.3            | High-version TS for strict type checking and modern syntax.      |
| **State Management** | **Pinia**           | ^3.0              | The official, modular store library for Vue.                     |
| **Routing**          | **Vue Router**      | ^4.6              | Standard routing with file-based generation support.             |
| **UI Library**       | **Element Plus**    | ^2.13             | A comprehensive UI toolkit for enterprise applications.          |
| **CSS Engine**       | **Unocss**          | ^66.6.0           | Latest high-performance utility-first CSS engine.                |
| **Lint**             | **OxLint**          | ^1.42.0           | High-performance code linting.                                   |
| **Format**           | **Oxfmt**           | ^0.27.0           | High-performance code formatting.                                |

## 3. Architectural Highlights

### ⚡ Next-Generation Build Pipeline (Rolldown)

Unlike standard Vite projects, this architecture utilizes **Rolldown** (via the `npm:rolldown-vite` override). Rolldown is a rust-based bundler intended to replace Rollup and Esbuild in the future.

- **Benefit:** Provides lightning-fast compilation and bundling speeds significantly faster than traditional setups.

### 🛠 Rust-Powered Code Quality (Oxc)

Instead of the traditional ESLint/Prettier stack, this project adopts the **Oxc** ecosystem:

- **Linting:** `oxlint` offers linting speeds 50-100x faster than ESLint.
- **Formatting:** `oxfmt` handles code formatting.

### 🧩 Automated Engineering (Unplugin)

To reduce boilerplate code, the project integrates several `unplugin` tools:

- **`unplugin-auto-import`**: Automatically imports Vue APIs (`ref`, `computed`) and library helper functions.
- **`unplugin-vue-components`**: Automatically enables Element Plus components on demand. There is no need for manual import statements.
- **`unplugin-vue-router`**: Enables file-system-based routing (pages created in the file system are automatically mapped to routes), similar to Nuxt.

### 🎨 Modern Styling Architecture

The styling layer is a hybrid of utility-first and component-based design:

- **UnoCSS:** Included for specific atomic constraints and presets (`preset-attributify`, `preset-rem-to-px`).
- **Sass Embedded:** Used for complex custom styling overrides requiring nesting or mixins.

## 4. Directory Structure (Conceptual)

Based on the automated plugins configuration, the project creates a structure similar to this:

```text
src/
├── components/      # Shared components (Auto-imported)
│   └── Header.vue
├── pages/           # Application Views (Auto-routed)
│   ├── index.vue    # -> /
│   └── about.vue    # -> /about
├── stores/          # Pinia State Management
│   └── user.ts
├── styles/          # Global SCSS configurations
├── App.vue          # Root component
└── main.ts          # Application Entry point
```

## 5. Development Scripts

The project utilizes standardized scripts optimized for the new tooling:

- **`npm run dev`**: Starts the local development server (Vite/Rolldown).
- **`npm run build`**: Performs a type check (`vue-tsc`) followed by a production build.
- **`npm run lint`**: Runs `oxlint` for rapid code analysis.
- **`npm run fmt`**: Formats the codebase using `oxfmt`.

## 6. Setup & Installation

**Prerequisites:** Node.js (22.12+).

1.  **Install Dependencies:**

    ```bash
    npm install
    ```

2.  **Start Development Server:**

    ```bash
    npm run dev
    ```

3.  **Build for Production:**
    ```bash
    npm run build
    ```
