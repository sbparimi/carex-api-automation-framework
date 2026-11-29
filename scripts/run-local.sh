#!/usr/bin/env bash
# Usage: scripts/run-local.sh smoke|e2e
# Runs Newman, sanitises evidence, builds the Allure report.
# The exit code is always Newman's exit code.
set -u
SUITE="${1:?usage: run-local.sh smoke|e2e}"
ENVFILE="${ENVFILE:-postman/environments/CareX-LOCAL.postman_environment.json}"
RES="reports/${SUITE}-results"; REP="reports/${SUITE}-report"
rm -rf "$RES" "$REP"
if [ "$SUITE" = "smoke" ]; then
  npx newman run postman/collections/CareX-Smoke.postman_collection.json \
    --environment "$ENVFILE" --reporters cli,allure --reporter-allure-resultsDir "$RES"
else
  npx newman run postman/collections/CareX-E2E.postman_collection.json \
    --environment "$ENVFILE" --iteration-data postman/data/customer-appointment.csv \
    --reporters cli,allure --reporter-allure-resultsDir "$RES"
fi
NEWMAN_EXIT=$?
node scripts/sanitize-allure.js "$RES"
npx allure generate "$RES" --output "$REP" --clean
echo "Newman exit code: $NEWMAN_EXIT"
exit "$NEWMAN_EXIT"
