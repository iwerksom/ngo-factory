# NGO Factory

A small non-profit platform where local NGOs submit AI projects for their community. Each project is refined, estimated, funded and delivered through public gates. Built with SvelteKit for the Qodo Software Factory Hackathon.

Read [SPEC.md](SPEC.md) for what it does and [AGENTS.md](AGENTS.md) for how agents and humans work on it.

Funding and project data are simulated in this build.

## Run it

You need Node 24 (what CI uses). [`jq`](https://jqlang.org/) is optional: without it, the specs for `scripts/ci-state.jq` are skipped on your machine and run in CI.

```bash
npm install
npm run dev
```

Vite prints the address, normally <http://localhost:5173>, or the next free port. With no `.env`, the submit form runs in preview mode and files nothing. To file real issues, copy `.env.example` to `.env` and set both values there.

`npm install` may report advisories in the development tools; do not run `npm audit fix` as part of setup, because it rewrites the lockfile. `npm run build` warns that `adapter-auto` found no production platform: that is expected, as no server deployment is chosen yet.

## Verify it

```bash
npm run check && npm run lint && npm test && npm run build
```

## Demo and monitor

A **nonproduction**, read-only copy runs at <https://iwerksom.github.io/ngo-factory/>. Its data is simulated, nothing can be submitted, and gates are not read from GitHub labels. `.github/workflows/deploy-demo.yml` publishes it on every push to `main`. It needs GitHub Pages set to "GitHub Actions" (Settings, Pages). Build it locally with `npm run build:demo`; CI does the same. Any address the demo does not have, such as `/ngo-factory/submit`, shows its `404.html` (`src/lib/demo-not-found.ts`), which says this is the demo, that submitting is off, and links back to the home page; CI checks it after `npm run build:demo` with `npm run check:demo`. Check the deployed copy by hand with `node scripts/smoke-check.mjs https://iwerksom.github.io/ngo-factory/`.

`.github/workflows/monitor.yml` checks it twice an hour (GitHub may run scheduled jobs late): the project list, then the delivered project's estimate-versus-actual table (`scripts/smoke-check.mjs`). A failure opens an issue labelled `monitor-alert` and sends GitHub's failure email. To test the alert, run the workflow by hand with `expect` set to text the page does not have, then close the issue it opens.

When the alert fires, look in this order:

1. The failed run's log: the `FAIL` line says which page and which text.
2. The last "Deploy demo" run and the last merge to `main`: the demo only changes when one of them does.
3. If the page answers an error and nothing was deployed, [GitHub's status page](https://www.githubstatus.com/).

## Protected `main`

A repository ruleset, "main ruleset", protects `main`: changes arrive through a pull request, the `verify` check (`check`, `lint`, `test`, `build`) must pass, and `main` cannot be deleted or force pushed. The ruleset has no bypass list, so the owner follows the same path. It does not require a Qodo review; that is a step of our workflow (see [docs/FACTORY.md](docs/FACTORY.md)), not a setting. Read it with `gh api repos/iwerksom/ngo-factory/rulesets`: classic `branches/main/protection` answers 404 because rulesets are not classic protection.

## Optional: Qodo tools for your coding agent

`.mcp.json` connects the Qodo managed tools to an MCP-capable coding agent such as Claude Code. This needs a Qodo account and an API key, which may incur costs. The app and its tests do not need it.

Put the key in Claude Code's local settings for this project, `.claude/settings.local.json`. `.gitignore` keeps that file out of git. Never put the key in any other file in the repo.

```json
{
	"env": {
		"QODO_API_KEY": "paste-your-key-here"
	}
}
```

Then restart your agent. It asks you to approve the project's MCP server the first time.

This setup is tested in a Claude Code terminal session, not in the desktop app. Check it with `/mcp` inside a running session. `claude mcp list` still reports a missing `QODO_API_KEY` with this setup, so do not rely on it. You can also export `QODO_API_KEY` in your shell instead.
