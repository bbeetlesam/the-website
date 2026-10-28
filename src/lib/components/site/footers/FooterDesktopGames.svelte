<script lang="ts">
	// Component props
	const { footerLine }: { footerLine: string } = $props();

	const footerWavePath = $derived.by(() => {
		const footerWaveCount = 3;
		const cycleWidth = 1000 / footerWaveCount;
		const quarterWidth = cycleWidth / 4;
		const amplitude = 20;
		const centerline = amplitude;
		const path = [`M 0 ${centerline}`];

		for (let quarter = 0; quarter < footerWaveCount * 4; quarter += 1) {
			const startAngle = quarter * (Math.PI / 2);
			const endAngle = startAngle + Math.PI / 2;
			const startY = centerline - amplitude * Math.sin(startAngle);
			const endY = centerline - amplitude * Math.sin(endAngle);
			const startSlope = -amplitude * Math.cos(startAngle) * ((2 * Math.PI) / cycleWidth);
			const endSlope = -amplitude * Math.cos(endAngle) * ((2 * Math.PI) / cycleWidth);

			path.push(
				`C ${quarter * quarterWidth + quarterWidth / 3} ${startY + (startSlope * quarterWidth) / 3} ${quarter * quarterWidth + (2 * quarterWidth) / 3} ${endY - (endSlope * quarterWidth) / 3} ${(quarter + 1) * quarterWidth} ${endY}`
			);
		}

		return `${path.join(' ')} L 1000 1000 L 0 1000 Z`;
	});
</script>

<!-- WIP: Where are the contents? Wait a minute -->
<div class="relative isolate h-screen w-full overflow-hidden">
	<div><h2 class="text-center font-balsamiq text-5xl">IS THIS THE END?</h2></div>

	<!-- Footer's wavy background -->
	<svg
		class="pointer-events-none absolute inset-0 -z-10 size-full text-blue"
		viewBox="0 0 1000 1000"
		preserveAspectRatio="none"
		aria-hidden="true"
	>
		<path d={footerWavePath} fill="currentColor" transform="rotate(-90 500 500)" />
	</svg>

	<div class="relative z-10 flex h-full items-center justify-center px-8">
		<p class="font-akt text-lg">{footerLine}</p>
	</div>
</div>
