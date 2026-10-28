<script lang="ts">
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';
	import { Footer, Header } from '$lib/components/site';
	import { HorizontalScroller } from '$lib/components/ui';
	import { getPageRoute } from '$lib/utils';

	let { children, data }: LayoutProps = $props();

	/* Routes that should use the horizontal scroller/footer design */
	const horizontalRoutes = [
		getPageRoute('games')
		// WIP: Future horizontal pages, like Arts and Oddworks
	];

	const isHorizontalPage = $derived(
		page.route?.id ? horizontalRoutes.includes(page.route.id) : false
	);

	const footerLine = $derived(data.footerLine ?? 'What a generic footer line.');
</script>

<!-- Header and Footer for 'header' group routes -->
<!-- Routes inside horizontalRoutes list will use the horizontal scroller/footer design -->
<div class="flex min-h-0 flex-1 flex-col">
	<Header pageLinks={data.pageLinks} iconAssets={data.iconAssets} />

	{#if isHorizontalPage}
		<HorizontalScroller>
			{@render children()}
			<Footer getCurrentRoute={page.route?.id ?? null} {footerLine} />
		</HorizontalScroller>
	{:else}
		{@render children()}
		<Footer getCurrentRoute={page.route?.id ?? null} {footerLine} />
	{/if}
</div>
