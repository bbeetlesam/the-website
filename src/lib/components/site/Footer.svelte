<script lang="ts">
	import type { RouteId } from '$app/types';
	import { getPageRoute } from '#lib/utils/navigations.ts';

	import FooterGames from './footers/FooterGames.svelte';

	let {
		currentRoute,
		footerLine
	}: {
		currentRoute: RouteId | null;
		footerLine: string;
	} = $props();
</script>

<!-- Desktop footer -->
<footer class="w-screen pt-8 sm:pt-10">
	{#if currentRoute === getPageRoute('games')}
		<FooterGames {footerLine} />
	{/if}
</footer>
