# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start Vite dev server at http://localhost:5173
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the production build
- `npm run lint` — ESLint over the repo (no test suite exists)

## Architecture

Single-page React 19 + Vite app. No routing, no global store, no API layer, no component library — just `App` plus three child components in `src/components/`. `src/main.jsx` mounts `<App />` into `#root` from `index.html`.

State ownership is deliberately split — `App` is a thin shell that holds only what genuinely needs to be shared:

- **`App`** (`src/App.jsx`) owns the canonical `transactions` array and the `addTransaction` / `deleteTransaction` callbacks. The `categories` list is a module-scope const since it never changes. App passes data and the mutation callbacks down; it does not hold form or filter state.
- **`Summary`** (`src/components/Summary.jsx`) takes `transactions` and computes `totalIncome` / `totalExpenses` / `balance` itself. Recomputed on every render rather than memoized.
- **`TransactionForm`** (`src/components/TransactionForm.jsx`) owns its own input state (description, amount, type, category) locally, parses the amount with `parseFloat` + a `Number.isFinite` guard, and calls `onAdd(transaction)` with a fully-formed record (id stamped via `Date.now()`, date via `new Date().toISOString().split('T')[0]`).
- **`TransactionList`** (`src/components/TransactionList.jsx`) owns its own filter state (`filterType`, `filterCategory`) locally and derives the filtered view inline. Each row renders a Delete button in an "Actions" column that calls `onDelete(id)` after a `window.confirm` prompt.

When adding new state, follow the same rule: keep it in the lowest component that uses it; lift only when a sibling needs to read it.

## Course-starter context

Per `README.md`, this is the deliberate starting point for a Claude Code course: it "intentionally has a bug, poor UI, and messy code — all of which we fix together." Treat remaining flaws as the assignment, not as conventions to preserve. The original numeric-amount bug (string concat in `reduce`) has been fixed — amounts are now stored as numbers throughout.

The npm package is named `finance-tracker` while the repo and README call it "Expense Tracker"; both names appear in the UI ("Finance Tracker" `<h1>`). Don't treat the mismatch as a bug unless the user asks to unify it.
