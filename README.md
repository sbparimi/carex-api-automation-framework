# CareX API Automation Framework
Reusable, data-driven smoke and end-to-end API tests for CareX.
## Scope
Two execution categories only: smoke and end-to-end (E2E). Schema, status and negative checks are assertions inside these two.
## Toolchain
Postman (authoring), Newman (execution), GitHub Actions (pipeline), Allure Report (reports), Slack (notifications). Node.js and npm are needed to run Newman. Versions are pinned in package.json and package-lock.json.
## Setup
1. Install Node.js LTS.
2. `npm ci`
3. `npx newman --version` and `npx allure --version`
## Layout
postman/collections, postman/environments (templates only), postman/data, .github/workflows, documentation, reports.
## Rules
No secrets or real personal data in Git. Use synthetic data only. Changes go through pull requests.
