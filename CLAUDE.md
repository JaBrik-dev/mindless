# Mindless Codebase Guide

## Commands
- Build: `yarn build` (tsc + vite build)
- Dev: `yarn dev` (start dev server)
- Lint: `yarn lint` (eslint check)
- Preview: `yarn preview` (preview production build)
- Typecheck: `tsc --noEmit`

## Code Style
- File naming: PascalCase for components (ButtonComponent.tsx), camelCase for logic (utils.ts)
- Interfaces: Use 'I' prefix (IProps) with .interface.ts extension
- Types: PascalCase, separate files for complex types
- Components: Functional components with explicit typing
- State: Redux for global state, React hooks for local state
- Imports: Group by type (React, MUI, interfaces, local), use absolute paths (@shared/*)
- Error handling: Status enums for API states, conditional rendering for errors
- Architecture: Feature-based folders (entities, features, widgets, pages)
- CSS: Emotion/styled-components with .scss for complex components
- Redux: RootState and AppDispatch are globally declared in src/types - don't import them from store

## Project Structure
- src/entities: Domain entities (task, habit, mood)
- src/features: Feature modules (calendar, emotionContainer)
- src/widgets: Reusable widgets composed of multiple components
- src/pages: Page components
- src/shared: Shared utilities, hooks, and base components