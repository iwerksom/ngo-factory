## My question and scope

Repository (public link or redacted identifier): <https://github.com/iwerksom/ngo-factory>
One question: since I added a "fail closed" rule for automation (7 Nov), do my gate scripts still get findings where they pass when they should not?
Date range and when I captured the data: findings on PRs from 6 to 18 Nov, captured 30 Nov.
Severity, category, finding type, and other filters (including any left at All): all.
Findings and PR counts in this sample: 30 findings on 3 PRs (16, 35, 42).
Relevant accepted, other acted-on, and pending counts (if available): at capture, every finding was implemented except two dismissed on PR 35; none pending.
Scope screenshot or redacted record: Analytics is not on the trial licence, so I read the findings per PR with `get-pr-review-findings`. Record: [docs/day19/FAIL-OPEN-REVIEW.md](https://github.com/iwerksom/ngo-factory/blob/main/docs/day19/FAIL-OPEN-REVIEW.md)

## What I inspected

Finding IDs or redacted excerpts and PR links: wrong-pass findings: PR [16](https://github.com/iwerksom/ngo-factory/pull/16) `8b615c73`, `dfc06903`, `f4f51989`, `aa0e3a66`; PR [35](https://github.com/iwerksom/ngo-factory/pull/35) `c5c8d58d`; PR [42](https://github.com/iwerksom/ngo-factory/pull/42) `042405ff`, `17cfc791`, `56ff4b86`, `69481490`, `78bf67d2`, `b9b86e28`.
Affected code and commit(s): `scripts/agent-poller.sh` and the `pr-gate-check` skill's `pr-state.sh`.
Recorded outcomes and what the code and PR evidence show: all fixed. After the rule, 7 of 21 findings on gate PRs were still wrong passes, 6 of them on one new script.
What supports my answer, and any counterexample: counterexample: 9 of PR 35's 13 findings were about reporting a list wrongly, which a fail-closed rule would not catch.
If I used CSV export: exported scope, exclusions, and any total mismatch: no export.

## My decision

Outcome (change made / supported no change / blocked): change made.
Why this evidence supports the decision (observed vs suspected cause): observed: the rule did not stop the gap recurring. Suspected: it names the goal but no step that checks it.
Updated check, skill, workflow step, or instruction (diff or link if applicable): AGENTS.md now asks a spec for a signal that is missing, empty, unreadable, about something else, and changed between two reads (PR [54](https://github.com/iwerksom/ngo-factory/pull/54)).
Relevant case tested, actual command/action, expected vs observed result, and commit: open issue [36](https://github.com/iwerksom/ngo-factory/issues/36), `wait_for_review`. The checklist found the reported gap and three more no review had named. 6 of the first 12 specs failed on the old function; all pass on the new one (squash commit `2693d01`).
Applicable tests, Qodo review, and existing gate results (or blockers): `check`, `lint`, `test`, `build` and CI passed; Qodo's one High (a case I claimed but had not written) was fixed; none open on the merged head.
What remains unknown and the next evidence needed: whether it lowers findings. The next new gate script will show.
Status (COMPLETE / INCOMPLETE) with reason: COMPLETE on the findings; Analytics itself was not available.
If blocked: exact stopping point and missing access or data: Analytics, trial licence.

_Written with Claude Code (Claude Sonnet 5.5) acting as developer; my product owner decided what is posted._
