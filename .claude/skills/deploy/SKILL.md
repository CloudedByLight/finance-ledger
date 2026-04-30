---
name: deploy
description: Deploy this project to staging. Runs all tests, builds the production bundle, then pushes to staging. Use when the user asks to "deploy", "ship", or "push to staging".
---

# Deploy

Deploy the expense tracker to staging.

Run the steps in order. Stop on the first failure and surface the error to the user — do not proceed past a failed step.

## 1. Run all tests

This project has no test runner configured (per `CLAUDE.md`); `npm run lint` is the closest gate. Use it as the test step.

```bash
npm run lint
```

If lint fails, fix the underlying issues before continuing — do not bypass with `--no-verify` or by ignoring rules.

## 2. Build the production bundle

```bash
npm run build
```

Confirm Vite produced `dist/` with no errors. Treat warnings as informational unless they indicate a broken build.

## 3. Push to staging

```bash
git push origin HEAD:staging
```

After the push completes, report the resulting commit SHA back to the user.

## Notes

- All three steps run every deploy — never skip lint or build, even for "trivial" changes.
- If the user has a different staging target (a deploy script, a PaaS CLI, an SSH push), ask before substituting it for `git push origin HEAD:staging`.
