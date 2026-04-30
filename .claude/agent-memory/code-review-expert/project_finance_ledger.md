---
name: Project — Finance Ledger / Expense Tracker
description: What this repo is, why apparent flaws may be intentional, and what reviewers should and shouldn't flag
type: project
---

This repo is the deliberate starting point for a Claude Code course (per `README.md` and `CLAUDE.md`). The README explicitly says the project "intentionally has a bug, poor UI, and messy code — all of which we fix together."

**Why:** It's a teaching artifact. The user is the course author and works through changes incrementally with the audience. Reviews should focus on the *current* state on `main`, not flag things that read as "course-stage" content.

**How to apply:**
- Don't suggest adding routing, global state, an API layer, or a component library — CLAUDE.md explicitly says this app intentionally has none of those.
- Don't propose unifying the "Finance Tracker" / "Expense Tracker" / "The Finance Ledger" naming inconsistency unless asked — CLAUDE.md flags this as known and intentional.
- Respect the "state lives in the lowest component that uses it" rule. Don't recommend lifting state up unless a sibling actually needs to read it.
- Respect the "no comments unless WHY is non-obvious" rule. Don't recommend adding doc comments to obvious code.
- The original numeric-amount string-concat-in-reduce bug has already been fixed; don't re-flag it.
- This is a single-user, local-only app — don't recommend auth, persistence, or server validation.
