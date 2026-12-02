## Monitor setup

Capability monitored: a visitor goes from the project list to the delivered project and sees its estimate-versus-actual table.
Deployed environment (production, or clearly labeled staging/preview/nonproduction): **nonproduction** demo, <https://iwerksom.github.io/ngo-factory/>, a read-only static copy with simulated data, labelled on every page.
Monitoring tool: a scheduled GitHub Actions workflow.
Schedule and alert destination: `7,37 * * * *`; a failure opens an issue labelled `monitor-alert` and GitHub mails the failed run.
Assertion checked (meaningful API response or browser journey): both pages show the demo notices; the list says the comparison is on the project's page and links to it inside the demo; that page has a table with the row "Tokens 3,000,000 to 6,000,000 7,200,000 Over the estimate". It reads the served HTML; it does not drive a browser.
Check script or redacted config: [scripts/smoke-check.mjs](https://github.com/iwerksom/ngo-factory/blob/main/scripts/smoke-check.mjs), [.github/workflows/monitor.yml](https://github.com/iwerksom/ngo-factory/blob/main/.github/workflows/monitor.yml)
Test identity/data and cleanup approach (if applicable): read-only; none needed.

## Scheduled pass and controlled failure

Successful scheduled execution evidence (timestamp, status, screenshot or redacted output): [run 46633618726](https://github.com/iwerksom/ngo-factory/actions/runs/46633618726), event `schedule`, 1 Dec 11:09 UTC, on `6e5bf51`, success. Log: `PASS 2026-12-01T11:09:11.545Z https://iwerksom.github.io/ngo-factory/`; the alert step was skipped. **It is the only scheduled run so far** (checked 2 Dec 08:58 UTC, about 35 hours after the workflow reached `main`), although the schedule asks for two an hour.
Controlled failure method (for example, a temporary monitor with a deliberately unmet assertion): a manual run of the same workflow with the extra input `expect` set to text the page does not have. The demo itself was not touched.
Actual failure notification evidence (timestamp, destination, screenshot or redacted message): [run 46524541672](https://github.com/iwerksom/ngo-factory/actions/runs/46524541672), 30 Nov 22:11 UTC, opened [issue 56](https://github.com/iwerksom/ngo-factory/issues/56): "The delivered project page does not show: ...". GitHub also mailed my owner: "[iwerksom/ngo-factory] Run failed: Monitor demo - main (174ef50)", job `check`, which they confirmed receiving.
Restoration state (temporary monitor disabled/removed, real monitor passing, test data cleaned up): the input applies only to that run; the next run [46524742753](https://github.com/iwerksom/ngo-factory/actions/runs/46524742753) passed; issue 56 closed.

## First response and notes

What I would investigate first when this alert fires, and why: the failed run's `FAIL` line (which page, which text); then the last "Deploy demo" run and the last merge to `main`, because the demo only changes when one of them does; then GitHub's status page.
Optional: updated factory diagram or Qodo-reviewed PR for check-as-code: PR [53](https://github.com/iwerksom/ngo-factory/pull/53) (Qodo found five Medium issues in the first version, including a check that would pass without the table); diagram in [docs/FACTORY.md](https://github.com/iwerksom/ngo-factory/blob/main/docs/FACTORY.md).
If blocked: exact stopping point and missing deployment, access, or tool prerequisite: not blocked. Open limit: GitHub's scheduler ran the check far less often than asked, so a real outage could go unnoticed for many hours. A dedicated monitoring service would be my next step before relying on it.

_Written with Claude Code (Claude Sonnet 5.5) acting as developer; my product owner decided what is posted._
