# Architecture
| Layer | Tool | Responsibility |
|---|---|---|
| Test authoring | Postman | Collections, folders, requests, environments, variables, scripts, CSV/JSON data |
| Version control | GitHub repository | Reviewable versions of exported assets, datasets, workflows, docs |
| Orchestration | GitHub Actions | Triggers, jobs, secrets, gates |
| Execution | Newman | Runs exported Collection v2.1 with environment and iteration data |
| Reporting | Allure Report | Readable results and HTML report |
| Notifications | Slack | Short outcome with run and report links |
