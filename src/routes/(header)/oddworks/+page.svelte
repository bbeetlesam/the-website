<script lang="ts">
	// Way in progress.
	// Just wait for it.
	import { resolve } from '$app/paths';
	import { NAV_ROUTES } from '#lib/data/navigations.ts';
</script>

<!-- The miscellaneous catalogues of Oddworks -->
<div class="flex flex-1 items-center justify-center">
	<div class="flex w-[90%] flex-col gap-3 md:w-[60%]">
		<h1 class="text-center text-3xl">Unorthodox Behaviour</h1>
		<div class="space-y-4 text-center text-base">
			<p>
				Symphonic kings aren't always about Genesis, Yes, or Camel. It could be Fruupp,
				Cressida, or Frumpy! By the same analogy, I don't always create
				<a href={resolve(NAV_ROUTES.games)}>Games</a>, but also some other oddities that
				may or may not be worth mentioning at all. At least they exist and their various
				faces are what make them special, so they're worth mentioning after all! But, let
				me list them first — too many people sharing party lines.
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
