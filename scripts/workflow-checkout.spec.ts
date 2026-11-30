import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/**
 * `actions/checkout` leaves the job token on disk unless told not to, where any later step can read
 * it. No workflow here runs git with it, so every checkout must switch that off.
 */
const dir = new URL('../.github/workflows/', import.meta.url);
const files = readdirSync(dir).filter((file) => /\.ya?ml$/.test(file));

/** Each step that uses checkout: its `- uses:` line and the lines up to the next step. */
function checkoutSteps(yaml: string): string[] {
	return yaml.split(/^(?= *- )/m).filter((step) => /uses: actions\/checkout@/.test(step));
}

describe('workflow checkouts', () => {
	it.each(['ci.yml', 'deploy-demo.yml', 'monitor.yml'])('finds the checkout in %s', (file) => {
		// Without this, a change to how steps are matched could make the rule below check nothing.
		expect(checkoutSteps(readFileSync(new URL(file, dir), 'utf8'))).toHaveLength(1);
	});

	it.each(files)('in %s do not keep the token', (file) => {
		// A workflow that checks nothing out has no token to keep, and passes.
		for (const step of checkoutSteps(readFileSync(new URL(file, dir), 'utf8'))) {
			expect(step).toMatch(/^ +persist-credentials: false$/m);
		}
	});
});
