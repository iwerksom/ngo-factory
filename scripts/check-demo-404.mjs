// Checks the output of `npm run build:demo`: GitHub Pages serves `build/404.html` for any address
// the demo does not have (issue 57), so it must exist and say what the ticket asks. Run by CI after
// the demo build, or by hand:
//   node scripts/check-demo-404.mjs [build folder]
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const REQUIRED = [
	'This is the nonproduction demo of NGO Factory',
	'This page does not exist in the demo.',
	'Submitting is off in this demo',
	'<a href="/ngo-factory/">'
];

/** What is wrong with `<dir>/404.html`; empty when nothing is. A missing file fails. */
export function checkDemo404(dir) {
	const file = join(dir, '404.html');
	if (!existsSync(file)) return ['404.html is missing'];
	const html = readFileSync(file, 'utf8');
	return REQUIRED.filter((text) => !html.includes(text)).map(
		(text) => `404.html does not contain "${text}"`
	);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
	const problems = checkDemo404(process.argv[2] ?? 'build');
	for (const problem of problems) console.error(problem);
	if (problems.length > 0) process.exit(1);
	console.log('build/404.html: ok');
}
