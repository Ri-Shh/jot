# Jot Project Structure

Jot is a Vite + React + TypeScript app. The source is organized by responsibility so the app shell, pages, reusable UI, hooks, utilities, and storage layer are easy to scan independently.

```text
jot/
|-- index.html
|-- vite.config.ts
|-- package.json
|-- lib/
|   `-- localStorage.ts          # Browser storage API and shared data types
|-- public/                      # Static assets
`-- src/
    |-- App.tsx                  # Route selection only
    |-- main.tsx                 # React entry point
    |-- styles.css               # Global styles and glass UI classes
    |-- constants.ts             # Seed data, journal backgrounds, and empty drafts
    |-- types.ts                 # App-only route, draft, and UI types
    |-- components/
    |   |-- FloatingJotComposer.tsx
    |   |-- JournalCanvasEditor.tsx
    |   |-- Modal.tsx
    |   `-- NavLink.tsx
    |-- hooks/
    |   |-- useRoute.ts
    |   `-- useTheme.ts
    |-- pages/
    |   |-- AuthPage.tsx
    |   |-- HomePage.tsx
    |   `-- ProfilePage.tsx
    `-- utils/
        |-- jotMetrics.ts
        `-- readImageFiles.ts
```

## Where Things Live

- `src/App.tsx`: Chooses which page to render for `/`, `/sign-in`, and `/profile`.
- `src/pages/`: Full page-level experiences with page state and workflows.
- `src/components/`: Reusable UI pieces used by multiple pages or large page sections.
- `src/hooks/`: Browser route and theme state.
- `src/utils/`: Pure helpers for metrics, dates, canvas text, and image file reading.
- `src/constants.ts`: Shared seed data, journal backgrounds, and empty draft factories.
- `lib/localStorage.ts`: Persistence functions and exported domain types.

## Commands

```bash
npm run dev
npm run build
npm run lint
```
