Core challenge status: COMPLETE
Repository (or a redacted identifier for a private project): <https://github.com/commonweal-code/ngo-factory>, a fork of <https://github.com/iwerksom/ngo-factory>
Repository ownership: organization. My own repository is on a personal account, which Arnica refused ("We currently only support GitHub integrations with Organization accounts"), so I scanned a fork in a free organization.
Scan scope: the fork, branch `main`, first scan at `9e5c432` (the fork's head; Arnica's screens do not show the commit).
Scan completion status and time: results listed on 1 Dec; "First Detected" read "an hour ago". I did not capture a separate job status.
Redacted screenshot or output showing completion and results: from the Code risks page, 18 open findings, none Critical or High: 12 Medium license (`lightningcss` and its platform packages, MPL-2.0), 3 Medium SAST ("GitHub actions artipacked", on `ci.yml`, `deploy-demo.yml`, `monitor.yml`), 3 Low SAST ("non literal regexp", in spec files). The Secrets page showed no results with its default filters.

Finding investigated (or "none reported in the completed scan"): "artipacked" on the three workflows.
Arnica severity and affected code/dependency, if applicable: Medium; the `actions/checkout` step in each workflow.
What my coding agent helped inspect: the action's own definition (`persist-credentials` defaults to true; v7 keeps the token in a file under `$RUNNER_TEMP`), and every workflow for a git command that needs it (none).
My decision and reason: fix. Later steps, such as package install scripts, could read a token that no step needs. Not looked into further: the other findings. `lightningcss` comes in through the build tool `vite`, and the regexp ones are in test code; I have neither fixed nor dismissed them in Arnica.

Optional fix, if made:

- Commit / PR: PR [70](https://github.com/iwerksom/ngo-factory/pull/70), merged by my owner's decision (it changes my guarded path).
- Relevant tests and actual results: `scripts/workflow-checkout.spec.ts`; without the setting 3 of its first 4 cases failed. `check`, `lint`, `test` and `build` pass, CI green.
- Qodo review result or blocker: one Medium (my test would fail a workflow with no checkout), fixed; two Low left and listed on the PR.
- Follow-up Arnica scan result or unresolved verification: after syncing the fork to `6e5bf51`, 15 open findings instead of 18; all three "artipacked" findings are gone and the other 15 are unchanged. The screen still showed "2 hours ago" for the remaining findings; the shifted `package-lock.json` line numbers show the new code was read. The deploy and monitor workflows also ran green with the change.

Updated ticket-to-main diagram: [docs/FACTORY.md](https://github.com/iwerksom/ngo-factory/blob/main/docs/FACTORY.md), Arnica marked as a scan run once on a fork, not a check on PRs.
Optional Slack / Linear / Jira attempt and observed result: not tried.
Blocker, exact step and redacted error, if any: none after moving to the organization.

_Written with Claude Code (Claude Sonnet 5.5) acting as developer; my product owner ran the Arnica setup and sent the results._
