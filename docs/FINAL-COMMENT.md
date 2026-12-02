## My project

Repository link (accessible to the judges): <https://github.com/iwerksom/ngo-factory> (public). Nonproduction demo with simulated data: <https://iwerksom.github.io/ngo-factory/>
What the project does and how it works: NGO Factory is a small non-profit platform where local NGOs submit AI projects for their community, and each one moves through public gates anyone can follow (vetted, refined, estimated, safety review, funded, building, delivered). GitHub is the source of truth: a submission is an issue and a gate is a label. Funding and project data are simulated; there are no payments or accounts.
What I built or improved during the challenge: the app (list, submit form, project pages with estimate versus actual), and the factory around it: project rules in AGENTS.md, a quality gate, protected `main`, a poller that takes a labelled ticket to a reviewed PR and never merges, a gate-check skill, a labelled demo with a scheduled check, and a gate checklist for automation ([how a ticket reaches main](https://github.com/iwerksom/ngo-factory/blob/main/docs/FACTORY.md)).
Any assistance I received: Claude Code (Claude Sonnet 5.5) wrote the code, tests and documents and drafted these posts, working as developer; I was product owner and decided what ran. Qodo reviewed the PRs.

## My factory run

Fresh ticket: [issue 57](https://github.com/iwerksom/ngo-factory/issues/57): the demo showed GitHub's bare 404 for a missing address. I labelled it `ready-for-agent` and ran the poller.
Tests, Qodo review, and PR link (or where the run stopped): [PR 58](https://github.com/iwerksom/ngo-factory/pull/58), merged. It did not go through in one run:

1. The agent built it and opened the PR, then stopped: its allow-list refused `STATIC_DEMO=1 npm run build`, so it could not run the ticket's main test case, and CI never built the demo either. It said so instead of claiming success.
2. After adding `npm run build:demo` ([PR 60](https://github.com/iwerksom/ngo-factory/pull/60)), the second run fixed Qodo's one Medium finding (no test ran the real demo build) and then marked itself stuck: a poller bug refused that answer on a requeued ticket.
3. After fixing that ([PR 62](https://github.com/iwerksom/ngo-factory/pull/62)), the third run reported ready: `verify` green, Qodo's review of `a1d8465` with nothing open, no Low findings.
   The live demo now shows the new page for `/submit`.
   Where I stepped in: I approved running the poller and its budget (four calls in total). The two factory fixes, one README merge conflict on the ticket branch, the PR description rewrite and the merge were done outside the poller.

## Fresh setup

README or setup guide: <https://github.com/iwerksom/ngo-factory/blob/main/README.md>
What worked from a clean checkout, what I fixed, and what still needs a manual step: a fresh headless Claude session, given only the README and a clean clone, ran install, `check`, `lint`, `test`, `build`, the dev server (`/` and `/submit` answered 200), the demo build and the live check. Nothing failed. It found things the guide did not say: Node version, that 24 tests skip without `jq`, `.env` and preview mode, the port, expected warnings, how to run the smoke check. The README now says them ([PR 68](https://github.com/iwerksom/ngo-factory/pull/68)); the revised guide was not re-run by another fresh session. Still manual: a GitHub token for real submissions, switching Pages on, and a Qodo account for the optional MCP tools.
Optional demo or links to earlier challenge submissions: the demo above.

_Drafted by Claude Code (Claude Sonnet 5.5); I asked for it to be posted._
