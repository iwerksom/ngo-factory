import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { demoNotFoundPage } from '#lib/demo-not-found.js';
import { checkDemo404 } from './check-demo-404.mjs';

function buildWith(html: string | null) {
	const dir = mkdtempSync(join(tmpdir(), 'demo-build-'));
	if (html !== null) writeFileSync(join(dir, '404.html'), html);
	return dir;
}

describe('checkDemo404', () => {
	it('passes on the page the demo build writes', () => {
		expect(checkDemo404(buildWith(demoNotFoundPage('/ngo-factory')))).toEqual([]);
	});

	it('fails when the build has no 404.html', () => {
		expect(checkDemo404(buildWith(null))).toEqual(['404.html is missing']);
	});

	it('fails on an empty 404.html', () => {
		expect(checkDemo404(buildWith(''))).toHaveLength(4);
	});

	it('names each statement that is missing', () => {
		const html = demoNotFoundPage('/ngo-factory').replace('Submitting is off', 'Submitting is on');
		expect(checkDemo404(buildWith(html))).toEqual([
			'404.html does not contain "Submitting is off in this demo"'
		]);
	});

	it('fails when the home link is not the demo base', () => {
		expect(checkDemo404(buildWith(demoNotFoundPage('')))).toEqual([
			'404.html does not contain "<a href="/ngo-factory/">"'
		]);
	});
});
