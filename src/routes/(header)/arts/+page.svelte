<script lang="ts">
	// Way in progress.
	// Just wait for it.
	import { resolve } from '$app/paths';
	import { NAV_ROUTES } from '#lib/data/navigations.ts';
</script>

<!-- The meaningless exhibition of the Arts Museum -->
<div class="flex flex-1 items-center justify-center">
	<div class="flex w-[90%] flex-col gap-3 md:w-[60%]">
		<h1 class="text-center text-3xl">An Amen Break</h1>
		<div class="space-y-4 text-center text-base">
			<p>
				In the town where I was born, lived a man who sailed the sea. Except that I'm not
				the 'I' and neither the 'man' nor the 'sea'. I love drums, music, progressive, and
				the Beatles. I do also love design and drawing, or to be short — love art in
				general. But, let's stop for a while to admire the beauty of the world around you,
				and here is no exception. It could be prettier though, so please wait for a dime.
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
