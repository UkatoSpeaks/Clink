<script lang="ts">
	import SectionLabel from '#lib/components/ui/SectionLabel.svelte';
	import type { Snippet } from 'svelte';

	type Props = {
		id: string;
		label: string;
		title: string;
		/** Background colour class of the visual panel. */
		tint: string;
		/** Puts the visual on the left on wide screens. */
		reverse?: boolean;
		children: Snippet;
		visual: Snippet;
	};

	let { id, label, title, tint, reverse = false, children, visual }: Props = $props();
</script>

<section {id} class="grid scroll-mt-24 items-center gap-8 lg:grid-cols-12 lg:gap-16">
	<div class={['lg:col-span-5', reverse && 'lg:order-2']} data-reveal>
		<SectionLabel>{label}</SectionLabel>
		<h2 class="mt-4 headline text-4xl sm:text-5xl lg:text-[56px]">{title}</h2>
		<p class="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-secondary">
			{@render children()}
		</p>
	</div>
	<div
		class="grid min-h-[440px] min-w-0 grid-cols-1 place-items-center rounded-panel p-4 sm:p-10 lg:col-span-7 {tint}"
		data-reveal
	>
		{@render visual()}
	</div>
</section>
