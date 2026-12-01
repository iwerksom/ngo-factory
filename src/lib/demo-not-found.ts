import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Adapter } from '@sveltejs/kit';

/**
 * Runs `inner` (adapter-static for the demo), then writes `404.html` into `dir`, the folder that
 * adapter writes to. After, because adapter-static empties that folder first.
 */
export function withDemoNotFoundPage(inner: Adapter, base: string, dir: string): Adapter {
	return {
		...inner,
		async adapt(builder) {
			await inner.adapt(builder);
			writeFileSync(join(dir, '404.html'), demoNotFoundPage(base));
		}
	};
}

/**
 * The `404.html` of the nonproduction demo (README, "Demo and monitor"). GitHub Pages serves it,
 * with status 404, for any address the static build has no file for, such as `/submit`.
 *
 * It is plain HTML with inline styles and no script, so it renders the same at any depth, and the
 * home link is absolute (`<base>/`) because a relative one would resolve against the missing
 * address. Only `vite.config.ts` uses it, for `STATIC_DEMO=1` builds; the real app has no such page.
 */
export function demoNotFoundPage(base: string): string {
	const home = `${base}/`;
	return `<!doctype html>
<html lang="en">
	<head>
		<meta charset="utf-8" />
		<meta name="viewport" content="width=device-width, initial-scale=1" />
		<meta name="robots" content="noindex" />
		<title>Page not found · NGO Factory demo</title>
		<style>
			body { margin: 0; font-family: system-ui, sans-serif; line-height: 1.5; color: #1b2a24; background: #f7faf8; }
			main { max-width: 56rem; margin: 0 auto; padding: 1rem; }
			a { color: #1f7a4d; }
			.demo { color: #b45309; font-weight: 600; }
		</style>
	</head>
	<body>
		<main>
			<h1>Page not found</h1>
			<p class="demo">This is the nonproduction demo of NGO Factory: a read-only copy with simulated data.</p>
			<p>This page does not exist in the demo.</p>
			<p>Submitting is off in this demo, so there is no submit page here.</p>
			<p><a href="${home}">Go to the demo's home page</a></p>
		</main>
	</body>
</html>
`;
}
