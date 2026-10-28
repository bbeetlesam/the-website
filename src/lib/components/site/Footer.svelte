<script lang="ts">
	import type { RouteId } from '$app/types';
	import { getPageRoute } from '$lib/utils';

	import FooterMobile from './footers/FooterMobile.svelte';
	import FooterDesktopGames from './footers/FooterDesktopGames.svelte';

	let {
		getCurrentRoute,
		footerLine
	}: {
		getCurrentRoute: RouteId | null;
		footerLine: string;
	} = $props();
</script>

<!-- Mobile footer; same vertical-based design for all pages -->
<footer class="pt-8 sm:pt-10 md:hidden">
	<FooterMobile {footerLine} />
</footer>

<!-- Desktop footer; some may have horizontal or vertical-based designs -->
<footer class="hidden pl-0 md:block">
	{#if getCurrentRoute === getPageRoute('games')}
		<FooterDesktopGames {footerLine} />
	{/if}
</footer>
