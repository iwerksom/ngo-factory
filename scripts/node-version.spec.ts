import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/** `.npmrc` sets engine-strict, so `engines` is enforced: it must name the version CI really uses. */
const read = (file: string) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

describe('the Node version', () => {
	const engines: string = JSON.parse(read('package.json')).engines.node;

	it.each(['ci.yml', 'deploy-demo.yml', 'monitor.yml'])('in %s matches package.json', (file) => {
		const used = read(`.github/workflows/${file}`).match(/node-version: (\d+)/)?.[1];
		expect(engines).toBe(`>=${used}`);
	});
});
