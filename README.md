# 🧩 CrossFrame Design System

> A production-ready, framework-agnostic design system built as a monorepo — one source of truth for React and Vue.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18+-61DAFB?logo=react)
![Vue](https://img.shields.io/badge/Vue-3+-42b883?logo=vue.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178C6?logo=typescript)
![Turborepo](https://img.shields.io/badge/Turborepo-monorepo-EF4444?logo=turborepo)
![Storybook](https://img.shields.io/badge/Storybook-docs-FF4785?logo=storybook)

---

## 🎯 Purpose

Most design systems support a single framework. In enterprise environments — where React and Vue coexist across different teams — this leads to visual inconsistencies and duplicated work.

**CrossFrame** solves this: a single set of design tokens, rules, and shared logic that powers native components for both React and Vue, maintained in the same monorepo.

---

## 🏗️ Architecture

```
crossframe-design-system/
├── apps/
│   └── docs/                  # Storybook — interactive documentation
│
├── packages/
│   ├── tokens/                # Design tokens (colors, spacing, typography)
│   │   └── src/
│   │       ├── colors.ts
│   │       ├── spacing.ts
│   │       └── typography.ts
│   │
│   ├── core/                  # Shared logic (hooks, utils, TypeScript types)
│   │   └── src/
│   │       ├── hooks/
│   │       ├── utils/
│   │       └── types/
│   │
│   ├── react/                 # React components
│   │   └── src/
│   │       ├── Button/
│   │       ├── Input/
│   │       ├── Modal/
│   │       └── ...
│   │
│   └── vue/                   # Vue 3 components
│       └── src/
│           ├── Button/
│           ├── Input/
│           ├── Modal/
│           └── ...
│
├── turbo.json
├── pnpm-workspace.yaml
└── package.json
```

---

## ✨ Key Features

- **Centralized Design Tokens** — colors, spacing and typography defined once, consumed by both frameworks
- **Cross-framework components** — same API, same UX, native React and Vue implementation
- **TypeScript-first** — all shared types live in the `core` package
- **Unified Storybook** — interactive documentation with stories for both React and Vue
- **Optimized CI pipeline** — incremental builds with Turborepo: only changed packages are rebuilt
- **Semantic versioning** — each package is independently versioned and publishable to npm

---

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/mmss1995/crossframe-design-system.git
cd crossframe-design-system

# Install dependencies (requires pnpm)
pnpm install

# Start Storybook
pnpm dev

# Build all packages
pnpm build

# Run tests
pnpm test
```

---

## 📦 Usage

### React

```tsx
import { Button, Input } from '@crossframe/react';
import '@crossframe/tokens/css';

export default function App() {
  return (
    <Button variant="primary" size="md" onClick={() => console.log('clicked')}>
      Click me
    </Button>
  );
}
```

### Vue

```vue
<script setup lang="ts">
import { Button, Input } from '@crossframe/vue';
import '@crossframe/tokens/css';
</script>

<template>
  <Button variant="primary" size="md" @click="handleClick">
    Click me
  </Button>
</template>
```

---

## 🎨 Design Tokens

Tokens are defined in TypeScript and compiled to CSS Custom Properties, SCSS variables and JSON.

```ts
// packages/tokens/src/colors.ts
export const colors = {
  primary: {
    50:  '#eff6ff',
    500: '#3b82f6',
    900: '#1e3a8a',
  },
  // ...
} as const;
```

Auto-generated output:

```css
:root {
  --color-primary-50: #eff6ff;
  --color-primary-500: #3b82f6;
  --color-primary-900: #1e3a8a;
}
```

---

## 🧰 Tech Stack

| Tool | Role |
|---|---|
| **Turborepo** | Monorepo orchestration and build caching |
| **pnpm workspaces** | Dependency management |
| **TypeScript 5** | Type safety and cross-package contracts |
| **Vite** | Component package builds |
| **Storybook 8** | Interactive documentation and isolated development |
| **Vitest** | Unit testing |
| **Testing Library** | Component testing |
| **Changesets** | Version management and changelog |

---

## 🤝 Contributing

Contributions are welcome. To add a new component:

1. Create the component in `packages/react/src/ComponentName/`
2. Create the counterpart in `packages/vue/src/ComponentName/`
3. Add the story in `apps/docs/`
4. Write tests with Vitest + Testing Library
5. Open a Pull Request

---

## 👤 Author

**Matteo Sausto** — [github.com/mmss1995](https://github.com/mmss1995)

---

## 📄 License

MIT © [Matteo Sausto](https://github.com/mmss1995)
