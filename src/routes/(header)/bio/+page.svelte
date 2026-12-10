<script lang="ts">
	// Way in progress.
	// Just wait for it.
	import { resolve } from '$app/paths';
	import { NAV_ROUTES } from '#lib/data/navigations.ts';
</script>

<!-- The informative passage of Bio -->
<div class="flex flex-1 items-center justify-center">
	<div class="flex w-[90%] flex-col gap-3 md:w-[60%]">
		<h1 class="text-center text-3xl">Knowing You</h1>
		<div class="space-y-4 text-center text-base">
			<p>
				Do I wanna know? Ehm, speaking about nonsense, as the day breaks with dawn, the
				misty morning way comes to the horizon, and the dawn masquerades, there is one
				thing worth mentioning here: who wrote this piece of garbage? The answer is that
				even the writer himself doesn't know his true identity (perhaps he's a 21st
				Century Schizoid Man?). Okay okay, I will fill in my identity here, but later. May
				I?
			</p>
			<p class="text-sm">
				Thank you for your patience — and your curiosity. Mind to <a
					href={resolve(NAV_ROUTES.home)}
					class="font-semibold underline">go back</a
				>?
			</p>
		</div>
	</div>
</div>
