# plateworth-ds — Agent Instructions

Standalone Plateworth **design system** + Storybook package, extracted from the
live marketing codebase. This repo is the source of truth for shared UI.

## Stack
- **React 19** + TypeScript, **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`), `tailwind-merge`
- **Radix UI** primitives (`@radix-ui/react-slot`), `lucide-react` icons
- **Storybook** (`@storybook/react-vite`) — the only run target
- Design **tokens** in `tokens/`, fonts in `fonts/`

## Structure
| Path | What |
|---|---|
| `components/` | Design-system components (the product) |
| `stories/` | Storybook stories |
| `tokens/` | Design tokens (source of truth for color/spacing/type) |
| `fonts/` | Bundled fonts |

## Commands
```bash
npm run storybook         # dev
npm run build-storybook   # static build
```

## Conventions & review focus
- **Tokens, not magic values:** components must consume design tokens from `tokens/`,
  not hardcoded hex/px. Flag inline hardcoded colors and font sizes.
- **Tailwind v4:** use `@theme`/`@layer` patterns; prefer semantic classes over long
  utility chains for component-level styling. `tailwind-merge` for safe class composition.
- **Radix + a11y:** keep Radix accessibility semantics intact (ARIA, keyboard nav, focus).
  Don't strip roles/labels. Verify contrast.
- **API surface:** components are consumed by other repos — treat prop renames/removals as
  **breaking changes**; type all props, no implicit `any`.
- **Every component needs a story** covering its key states.

## Pre-commit
`npm run build-storybook` succeeds; new/changed components have stories.
