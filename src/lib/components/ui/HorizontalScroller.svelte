<!--
@component Converts vertical page scrolling into horizontal movement across its children on desktop.
On mobile, children remain in a centered vertical column in normal document flow.

Designed as a page-level wrapper for the complete horizontal experience: put the page's
horizontal panels inside it, and include the desktop footer if it should be reached as the
final panel. DO NOT USE it as a generic or nested overflow wrapper for a modal, carousel, or
individual section; use a dedicated overflow container or overlay pattern for those instead.
Keep mobile-specific content and behavior in the page component.

Avoid placing viewport-fixed UI or independent nested scrollers inside the translated track.
The track moves as a unit and the viewport clips overflow, so overlays may move or be clipped,
and nested scrolling can compete with the page's vertical-to-horizontal interaction.

The component reads responsive state from `getDesktopState()`, so it must be rendered
under the root layout that calls `provideDesktopState()`.

Size child panels deliberately: for example, use `w-screen shrink-0` for viewport-wide
panels and `h-dvh` for panels that should fill the desktop viewport. The combined child
widths determine the horizontal travel distance; this component does not infer panel sizes.

@example
```svelte
<HorizontalScroller>
	<section class="h-dvh w-screen shrink-0">First panel</section>
	<section class="h-dvh w-screen shrink-0">Second panel</section>
	<section class="h-dvh w-screen shrink-0">Desktop footer</section>
</HorizontalScroller>
```

@props children: Snippet - The page panels and any other content belonging to
the horizontal flow experience.
-->

<script lang="ts">
	import { onMount, tick, type Snippet } from 'svelte';

	import { getDesktopState } from '#lib/state/desktop.ts';

	let { children }: { children: Snippet } = $props();

	const desktopState = getDesktopState();
	const isDesktop = $derived(desktopState.isDesktop);

	let scrollSection = $state<HTMLElement>();
	let viewport = $state<HTMLElement>();
	let track = $state<HTMLElement>();
	let horizontalTravel = $state(0);
	let translateX = $state(0);
	let refreshLayout: (() => void) | undefined;

	function updateScrollPosition(): void {
		if (!isDesktop || !scrollSection || !viewport || !track) {
			horizontalTravel = 0;
			translateX = 0;
			return;
		}

		horizontalTravel = Math.max(track.scrollWidth - viewport.clientWidth, 0);
		const sectionTop = scrollSection.getBoundingClientRect().top + window.scrollY;
		const currentScroll = window.scrollY - sectionTop;
		const progress =
			horizontalTravel > 0
				? Math.min(Math.max(currentScroll / horizontalTravel, 0), 1)
				: 0;

		translateX = progress * horizontalTravel;
	}

	$effect(() => {
		if (isDesktop) {
			refreshLayout?.();
		} else {
			horizontalTravel = 0;
			translateX = 0;
		}
	});

	onMount(() => {
		let disposed = false;

		const measureAfterRender = async () => {
			await tick();
			if (!disposed) updateScrollPosition();
		};

		const resizeObserver = new ResizeObserver(() => {
			updateScrollPosition();
		});

		if (viewport) resizeObserver.observe(viewport);
		if (track) resizeObserver.observe(track);

		refreshLayout = measureAfterRender;
		measureAfterRender();

		window.addEventListener('scroll', updateScrollPosition, { passive: true });
		window.addEventListener('resize', measureAfterRender);

		return () => {
			disposed = true;
			refreshLayout = undefined;
			resizeObserver.disconnect();
			window.removeEventListener('scroll', updateScrollPosition);
			window.removeEventListener('resize', measureAfterRender);
		};
	});
</script>

<div
	bind:this={scrollSection}
	class="relative"
	style={isDesktop ? `height: calc(100dvh + ${horizontalTravel}px)` : ''}
>
	<div
		bind:this={viewport}
		class="w-screen md:sticky md:top-0 md:h-dvh md:w-full md:overflow-hidden"
	>
		<div
			bind:this={track}
			class="flex w-full flex-col items-center md:absolute md:top-0 md:left-0 md:h-full md:w-max md:flex-row"
			style={isDesktop ? `transform: translateX(-${translateX}px)` : ''}
		>
			{@render children()}
		</div>
	</div>
</div>
