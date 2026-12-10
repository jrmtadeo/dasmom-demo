# Testing

## Local checks

- `npm test` runs the existing Node.js unit tests.
- `npm run test:component` runs the Vitest/jsdom component tests.
- `npm run build` validates the Vite production build.
- `npx eslint src` runs the configured ESLint checks.
- `npm audit` checks the complete dependency tree; `npm audit --omit=dev` checks production dependencies.
- `python testing/generate_test_report.py` builds the PDF from `test-results/test-summary.json` (requires ReportLab).
- The local-only bundle load script is `testing/loadtest-local.js`; it exercises the browser demo only and is not representative of production workload.

The component tests use Vitest, React Testing Library, `user-event`, `jest-dom`, and jsdom. Vitest is restricted to `*.component.test.jsx` so the existing `node:test` files continue to run under their original test runner.

## Safety and scope

The app has no backend, database, or RLS integration. Its sample accounts, permissions, notifications, and data changes are simulated in the browser. Do not enter real patient data or treat the demo permission checks as security controls.

The report in `test-results/` records the checks run for this assessment. Android/offline behavior and production-scale load testing are not covered by the local demo tests.
