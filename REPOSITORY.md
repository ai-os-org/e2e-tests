---
name: e2e-tests
kind: e2e
owner: qa
summary: Playwright system tests for the whole stack, tagged by change and scenario
compose_service: e2e
docs: [AGENTS.md]
---
Runs as the `e2e` Compose profile. Tests are tagged `@<change-id>/<scenario-slug>`; QA requires a passing test per spec scenario.
