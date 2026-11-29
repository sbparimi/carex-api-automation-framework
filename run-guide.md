# S7.7 Newman local execution and Allure report

## Set up
1. Install a supported Node.js LTS and npm.
2. In this folder run `npm ci` (or `npm install` the first time).
3. Check the tools: `npx newman --version` (6.2.3) and `npx allure --version` (3.33.0).
4. Copy `postman/environments/CareX-STAGING-TEMPLATE.postman_environment.json` to
   `postman/environments/CareX-LOCAL.postman_environment.json`.
   Fill in `base_url`, `clinic_id`, `visit_type_id`, `patient_email` and `patient_password`
   with the values for your own test environment. Git ignores this file. Never commit it.

## Run
- `scripts/run-local.sh smoke` runs the smoke suite, sanitises the results and builds `reports/smoke-report`.
- `scripts/run-local.sh e2e` runs the end to end suite with the data file and builds `reports/e2e-report`.
- Open a report with `npx allure open reports/smoke-report`.
- The script exits with Newman's exit code. 0 means every test passed. Any other value means a failure.

## Rules
- Do not use `--suppress-exit-code` in CI.
- Run `node scripts/sanitize-allure.js <results-folder>` before building any report you share.
- Pinned baseline checked on 28 November 2026. Recheck compatibility and advisories before upgrading.

## Exercise
1. Pin the tools and install.
2. Run smoke, then end to end, and open both reports.
3. Put a wrong password in your local environment file. Confirm the exit code is not 0
   and that the report evidence shows the password as redacted.
