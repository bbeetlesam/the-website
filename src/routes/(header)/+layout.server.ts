import { getRandomFooterLine } from '$lib/components/site/footers/footerLines';

export function load() {
	return {
		/* Randomly selected footer line */
		footerLine: getRandomFooterLine()
	};
}
