<script lang="ts">
	// Way in progress.
	// Just wait for it.
	import { resolve } from '$app/paths';
	import { NAV_ROUTES } from '#lib/data/navigations.ts';
</script>

<!-- The mind-boggling collection of Blog sheets -->
<div class="flex flex-1 items-center justify-center">
	<div class="flex w-[90%] flex-col gap-3 md:w-[60%]">
		<h1 class="text-center text-3xl">Elephant Talk?</h1>
		<div class="space-y-4 text-center text-base">
			<p>
				Bienvenue, this is a Blog page where I write about stuff and things. I think this
				page could be a way for me to pour my thoughts into a visual form — tangible to
				various eyes and minds — that can tickle your past, current, and future
				comprehensibility, so while you are reading this, I hope you can understand that
				I'm still developing this little niche section — just bear with me until it's
				ready.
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
