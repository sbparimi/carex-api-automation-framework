# Slack notifications

Each smoke and e2e run posts one short message to Slack when it finishes.

Format: `CareX <Smoke|E2E> | PASSED or FAILED | branch <name> | <run link>`

- The webhook URL lives only in the GitHub secret `SLACK_WEBHOOK_URL`.
- The notify step runs with `if: always()`, so a failed run still reports.
- The Allure report is uploaded as a run artifact before the message is sent.
- Open the run link, then download the artifact to read the full report.
