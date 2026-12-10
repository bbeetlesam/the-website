<script lang="ts">
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';
	import Footer from '#lib/components/site/Footer.svelte';
	import Header from '#lib/components/site/Header.svelte';
	// import HorizontalScroller from '#lib/components/ui/HorizontalScroller.svelte';

	let { children, data }: LayoutProps = $props();

	/* Routes that should use the horizontal scroller/footer design */
	// const horizontalRoutes: string[] = [
	// 	 getPageRoute('games')  // switched to vertical flow
	// 	 WIP: Future horizontal pages, like Arts and Oddworks
	// ];

	// const isHorizontalPage = $derived(
	// 	page.route?.id ? horizontalRoutes.includes(page.route.id) : false
	// );

	const footerLine = $derived(data.footerLine ?? 'What a generic footer line.');
</script>

<!-- Header and Footer for 'header' group routes -->
<div class="flex min-h-0 w-screen flex-1 flex-col">
	<Header pageLinks={data.pageLinks} iconAssets={data.iconAssets} />

	<div class="flex w-full flex-1 flex-col px-3 md:px-4 lg:px-6">
		{@render children()}
	</div>
	<Footer currentRoute={page.route?.id ?? null} {footerLine} />
</div>
