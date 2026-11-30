## Failed job

Project/repository and PR URL: NGO Factory, <https://github.com/iwerksom/ngo-factory/pull/55>
Original failed Actions job URL, attempt, and commit: <https://github.com/iwerksom/ngo-factory/actions/runs/46522972795/job/142216398507>, attempt 1, `d2948da`.
Failed stage and test/job name: job `verify`, step `npm test`; `fundingGoalUsd > adds token cost and support reserve, then 15% contingency`. `build` was skipped.
Relevant source log excerpt (redacted): `AssertionError: expected 650 to be 644` at `src/lib/estimate.spec.ts:30:35`; 1 failed, 233 passed.

**This failure was made on purpose.** My CI had no failed run to study (72 runs: 69 passed, 3 cancelled), so a demo PR rounded the funding goal to whole tens.

## Qodo feedback and verification

Qodo CI failure feedback link or redacted excerpt: none. `/checks "<job URL>"` was answered at once with: "The `/checks` command by Qodo was deprecated on the 1st of October 2026 and is no longer available." ([reply](https://github.com/iwerksom/ngo-factory/pull/55#issuecomment-7293287968))
What matched the source logs: nothing to match.
Any mismatch, missing context, or unproven cause: the challenge text and the linked guide still describe `/checks`.
Evidence passed to my coding agent: the job URL, the commit and the failed-step log (`gh run view --job ... --log-failed`).
Coding agent diagnosis and supporting evidence: the rounding in `fundingGoalUsd` (`src/lib/estimate.ts`) breaks SPEC.md's formula, which rounds up to whole dollars: (80 + 480) × 1.15 = 644, and the change made it 650. The agent planted the bug itself, so this is a check of the log reading, not an independent diagnosis.

## Follow-up run

Next step taken and why (fix, rerun, or no code change): undid the rounding. A rerun would have failed again: the cause is in the code.
Changed commit (or unchanged commit for a rerun): `6f9496b`.
Relevant checks and Qodo review for any code fix (including unresolved findings): CI only. The fix returns the branch to `main`'s content, and Qodo did not review the draft PR.
Subsequent job URL, attempt, commit, and actual result: <https://github.com/iwerksom/ngo-factory/actions/runs/46523542039/job/142218412231>, attempt 1, `6f9496b`, passed.
What the subsequent logs show and what remains unresolved: all `verify` steps passed. Qodo's CI feedback itself stays untested. PR closed unmerged.
Status (COMPLETE or INCOMPLETE) and reason: INCOMPLETE: no Qodo CI feedback exists to check, so that part could not be done.
If blocked, what was missing and where I stopped: the retired `/checks` command.

_Written with Claude Code (Claude Sonnet 5.5) acting as developer; my product owner decided what is posted._
