# Day 17: one decision on PR 53, checked

Agent Session Review (skill `qodo-agent-session-review`, session `20261130-231547-7337`), 30 Nov 2026. PR [53](https://github.com/iwerksom/ngo-factory/pull/53), head `0993805`, squash-merged as `174ef50`.

## Source and expectation

Ticket [52](https://github.com/iwerksom/ngo-factory/issues/52), tasks: "The demo says on every page that it is a nonproduction copy with simulated data, and that the submit form is off." Out of scope: "the submit form on the demo".

Expectation: no working submit form on the demo, and a visitor is told so.

## The decision

Recorded in the session as planned: the demo has no submit page at all. A page with a form action cannot be rendered to a file, so the build uses `strict: false` and leaves it out; the header shows "Submitting is off in this demo" instead of the link.

Code: `vite.config.ts` (the static adapter), `src/routes/+page.server.ts` and `src/routes/projects/[slug]/+page.server.ts` (`prerender = __STATIC_DEMO__`), `src/routes/+layout.svelte` (the header).

## Consequence checked

Expected: the header has no submit link, and `/submit` does not exist.

- `STATIC_DEMO=1 npm run build` writes `index.html` and three project pages, no submit page.
- Live: the home page shows "Submitting is off in this demo" and has no link to `submit`.
- Live: `https://iwerksom.github.io/ngo-factory/submit` answers **404** with GitHub's own "Page not found" page.
- `scripts/smoke-check.spec.ts`: 14 passed.

## Conclusion: accept, with one follow-up

The behaviour matches the ticket. The part the ticket did not say: someone who types or bookmarks `/submit` gets GitHub's bare 404, with no explanation and no way back. That became ticket [57](https://github.com/iwerksom/ngo-factory/issues/57), fixed in PR [58](https://github.com/iwerksom/ngo-factory/pull/58) by the unattended poller.

Not established: how the real app behaves behind a deployment, which this demo does not exercise. The browser UI itself was not walked through by the owner; the session was built, enriched with this decision and exported by the agent.
