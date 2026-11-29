# e2e-tests — agent guide
Playwright system tests for the whole ai-os stack. They run only in the `e2e` Compose service (never on the host), against
`BASE_URL` (http://web-app:3000). The command and the report paths come from `~/ai-os/compose.yaml` on main.
- One file per change: `tests/<change-id>.spec.ts`. Tag the describe block `@<change-id>` and each test
  `@<change-id>/<scenario-slug>`, where the slug is the spec's `#### Scenario:` title in kebab-case.
  QA fails unless every scenario of the change has a passing test with its tag.
- A test must check what its scenario says (GIVEN/WHEN/THEN). No `test.only`, no `.skip` to get green.
- Tests stay after the change is archived, so later runs keep checking the behaviour.
- Use roles, labels and `data-testid`; no sleeps. Seed data lives in `~/ai-os/seed/`.
- Reviewed by @ai-os-org/qa (CODEOWNERS).
