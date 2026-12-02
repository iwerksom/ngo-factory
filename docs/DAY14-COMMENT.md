## My policy

Project and repository: NGO Factory, <https://github.com/iwerksom/ngo-factory>
Saved Day 9 gate (contents or link): [AGENTS.md, "Quality gate"](https://github.com/iwerksom/ngo-factory/blob/main/AGENTS.md#quality-gate): fix every valid High and Medium finding of every type, list Low ones for the owner.
Workflow name, exact conditions, action and repository scope: "NGO Factory quality gate": when Qodo finishes reviewing a PR, if no findings of medium severity or higher, add the "Qodo approved" label. Workspace scope; only `iwerksom/ngo-factory` is connected, so it reaches that one repository. No auto approve.
"In plain words" summary and saved/active status evidence: "WHEN Qodo finishes reviewing a PR, IF No findings of medium severity or higher, THEN Add 'Qodo approved' label", shown as Active. My owner configured it and sent me the screenshot.
Low findings left for my judgment: none on either PR.

## My protected path

Existing workspace-wide guards I checked and preserved: No guards existed before. Two workflows already existed ("Auto-approve low-risk PRs", "Label clean PRs"), both inactive; both left as they were.
Repository and exact guarded path, and why it needs human review: `iwerksom/ngo-factory`, `.github/workflows/**`: these files run the required check, publish the demo and can write issues.
Guard configuration evidence: one guard under Approval guards, "Only these paths".
Other repository/path/author guards relevant to either PR: no author guards.

## My two PRs

Outside-path PR URL, useful change, changed paths and reviewed commit: <https://github.com/iwerksom/ngo-factory/pull/66>: declares the Node version (`engines`), found by a fresh-setup session. `package.json`, `package-lock.json`, `scripts/node-version.spec.ts`. Commit `b17e8ab`.
Prediction recorded before review: label added (written in the PR description).
Complete Qodo review evidence and findings: complete, standard effort, no findings.
Observed label or qodo-bot approval (or absence), with provider evidence: "Qodo approved" added by `qodo-code-review[bot]` at 2026-11-30 23:35:38 UTC.
PR Triage workflow activity evidence: PR Triage showed "Qodo labeled the PR as approval-ready" (my owner's screenshot; the activity timeline there said "Unable to load the timeline").

Inside-path PR URL, useful change, changed paths and reviewed commit: <https://github.com/iwerksom/ngo-factory/pull/64>: pins the actions in `ci.yml` to commits. `.github/workflows/ci.yml`. Commit `67f011d`.
Prediction recorded before review: no label, even if clean (written in the PR description).
Complete Qodo review evidence and findings: complete, lite effort, no findings.
Observed label and approval state, with provider evidence: no label in the PR timeline; no approval.
PR Triage workflow/guard activity evidence: PR Triage showed "Qodo's PR approval blocked" (same source, same timeline error).

## What changed

Predicted versus observed results and explanation of differences: both as predicted. One thing to note: the first reviews of both PRs ran before the workflow was active and added nothing; I re-ran them with `/agentic_review` on the same commits.
Findings investigated, fixes and completed re-review (or unresolved blocker): none.
Updated Day 10 diagram showing workflow and human approval route: [docs/FACTORY.md](https://github.com/iwerksom/ngo-factory/blob/main/docs/FACTORY.md)
Separate CI, test and acceptance-check results: `verify` green on both; each PR lists the check covering its acceptance items. The label replaces none of these.
What remains for my decision: merging PR 64, which the guard leaves to a person. PR 66 is merged.
COMPLETE or INCOMPLETE, with reason: COMPLETE: one workflow, one guarded path and two real PRs, with predictions recorded first and observed in both GitHub and PR Triage.
If access was unavailable, intended policy and access blocker (not configured/tested): access was available.

_Written with Claude Code (Claude Sonnet 5.5) acting as developer; my product owner configured the workflow._
