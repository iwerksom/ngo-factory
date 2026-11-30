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
	it('finds the workflows', () => {
		expect(files).toEqual(expect.arrayContaining(['ci.yml', 'deploy-demo.yml', 'monitor.yml']));
	});

	it.each(files)('in %s do not keep the token', (file) => {
		const steps = checkoutSteps(readFileSync(new URL(file, dir), 'utf8'));
		expect(steps.length).toBeGreaterThan(0);
		for (const step of steps) expect(step).toMatch(/^ +persist-credentials: false$/m);
	});
});
