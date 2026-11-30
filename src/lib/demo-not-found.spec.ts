import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Builder } from '@sveltejs/kit';
import { describe, expect, it } from 'vitest';
import { demoNotFoundPage, withDemoNotFoundPage } from '#lib/demo-not-found.js';

describe('withDemoNotFoundPage', () => {
	const builder = {} as Builder;

	it('writes 404.html after the inner adapter, which empties the folder first', async () => {
		const dir = join(mkdtempSync(join(tmpdir(), 'demo-404-')), 'build');
		const calls: Builder[] = [];
		const inner = {
			name: 'fake-static',
			async adapt(b: Builder) {
				calls.push(b);
				rmSync(dir, { recursive: true, force: true });
				mkdirSync(dir);
				writeFileSync(join(dir, 'index.html'), 'home');
			}
		};
		await withDemoNotFoundPage(inner, '/ngo-factory', dir).adapt(builder);
		expect(calls).toEqual([builder]);
		expect(existsSync(join(dir, 'index.html'))).toBe(true);
		expect(readFileSync(join(dir, '404.html'), 'utf8')).toBe(demoNotFoundPage('/ngo-factory'));
	});

	it('keeps the inner adapter name', () => {
		const inner = { name: 'fake-static', adapt: () => {} };
		expect(withDemoNotFoundPage(inner, '', 'build').name).toBe('fake-static');
	});

	it('writes nothing when the inner adapter fails', async () => {
		const dir = mkdtempSync(join(tmpdir(), 'demo-404-'));
		const inner = {
			name: 'fake-static',
			adapt: async () => {
				throw new Error('adapt failed');
			}
		};
		await expect(withDemoNotFoundPage(inner, '', dir).adapt(builder)).rejects.toThrow(
			'adapt failed'
		);
		expect(existsSync(join(dir, '404.html'))).toBe(false);
	});
});

describe('demoNotFoundPage', () => {
	const html = demoNotFoundPage('/ngo-factory');

	it('is a complete HTML document', () => {
		expect(html.startsWith('<!doctype html>')).toBe(true);
		expect(html).toContain('<html lang="en">');
		expect(html).toContain('</html>');
	});

	it('says it is the nonproduction demo', () => {
		expect(html).toContain('This is the nonproduction demo of NGO Factory');
	});

	it('says the page does not exist here', () => {
		expect(html).toContain('This page does not exist in the demo.');
	});

	it('says submitting is off in the demo', () => {
		expect(html).toContain('Submitting is off in this demo');
	});

	it('links home with an absolute address, so it works from any missing path', () => {
		// Pages serves 404.html at the missing address itself (/ngo-factory/submit,
		// /ngo-factory/projects/nope), so a relative link would resolve differently on each.
		expect(html).toContain('<a href="/ngo-factory/">');
		expect(html).not.toMatch(/href="(?!\/ngo-factory\/")/);
	});

	it('loads nothing from another address, so it renders at any depth', () => {
		expect(html).not.toMatch(/<(script|link|img)\b/);
	});

	it('uses the base path it is given', () => {
		expect(demoNotFoundPage('')).toContain('<a href="/">');
	});
});
