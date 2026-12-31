# Azure Test Execution Skill (Reusable)

Use this skill to execute Azure Test Plan suites end-to-end with Playwright, update Azure run results, attach step screenshots, create defects for failures, and generate a local HTML report.

## What this stores from the previous execution

- Azure auth + suite/test-point discovery flow
- Run creation flow
- Deterministic step execution flow with one screenshot per step
- Azure result update + attachment flow
- Defect creation flow for failed test cases (assignee: `Bharath Reddy K`)
- HTML reporting flow

## Runtime script

- Script path: `.github/agents/azure-test-execution-runner.js`
- NPM shortcut: `npm run azure:execute -- --planId=<id> --suiteId=<id>`

Example:

```powershell
npm run azure:execute -- --planId=18 --suiteId=20
```

Optional arguments:

- `--runName="My run name"`
- `--baseUrl="https://accounts.creatio.com/login/alm"`
- `--headed=true` (default headless)

## Required `.env` keys

- `AZURE_TFS_URL` or `AZURE_ORG_URL` or `AZURE_DEVOPS_URL`
- `AZURE_TFS_PAT` or `AZURE_PAT` or `AZURE_DEVOPS_PAT`
- `AZURE_PROJECT` (required if URL does not already include project path)

## Output

- Report folder: `ai-integration/output/test-execution-report`
- Evidence folder: `ai-integration/output/test-execution-report/evidence/run-<runId>-<timestamp>`
- Report file: `azure-test-execution-report-plan-<planId>-suite-<suiteId>-<timestamp>.html`

## Reuse rule

For future Azure suite runs, reuse this same script and invocation pattern instead of recreating ad-hoc scripts.
