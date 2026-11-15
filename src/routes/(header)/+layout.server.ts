import { getRandomFooterLine } from '#lib/components/site/footers/footerLines.ts';

export function load() {
	return {
		/* Randomly selected footer line */
		footerLine: getRandomFooterLine()
	};
}
