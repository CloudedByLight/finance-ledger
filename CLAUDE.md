# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start Vite dev server at http://localhost:5173
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the production build
- `npm run lint` — ESLint over the repo (no test suite exists)

## Architecture

Single-page React 19 + Vite app. The entire application lives in `src/App.jsx` — one component, all state via `useState`, no routing, no global store, no API layer, no component library. `src/main.jsx` mounts `<App />` into `#root` from `index.html`.

State shape: a `transactions` array (seeded with sample data) plus form-input and filter strings. Derived values (`totalIncome`, `totalExpenses`, `balance`, `filteredTransactions`) are recomputed inline on every render rather than memoized.

## Course-starter context

Per `README.md`, this is the deliberate starting point for a Claude Code course: it "intentionally has a bug, poor UI, and messy code — all of which we fix together." Treat existing flaws as the assignment, not as conventions to preserve. One concrete example: transaction `amount` is stored as a string from the `<input type="number">`, so the `reduce((sum, t) => sum + t.amount, 0)` calls in `App.jsx` produce string concatenation rather than numeric totals — fix this kind of thing when asked, don't mirror it.

The npm package is named `finance-tracker` while the repo and README call it "Expense Tracker"; both names appear in the UI ("Finance Tracker" `<h1>`). Don't treat the mismatch as a bug unless the user asks to unify it.
