<script lang="ts">
	import { resolve } from '$app/paths';
	import Button from '#lib/components/ui/Button.svelte';
	import Pill from '#lib/components/ui/Pill.svelte';
	import Check from '@lucide/svelte/icons/check';

	type Props = {
		name: string;
		price: string;
		period?: string;
		description: string;
		features: string[];
		cta: string;
		/** Black card with the "Most popular" pill. */
		popular?: boolean;
	};

	let { name, price, period, description, features, cta, popular = false }: Props = $props();
</script>

<div
	data-dark={popular || undefined}
	class={[
		'flex flex-col rounded-[24px] border p-7 sm:p-9',
		popular ? 'border-ink bg-ink text-canvas' : 'border-line bg-surface'
	]}
>
	<div class="flex min-h-7 items-center justify-between">
		<h3 class="font-display text-xl font-semibold">{name}</h3>
		{#if popular}<Pill variant="accent">Most popular</Pill>{/if}
	</div>
	<p class="mt-6 flex items-baseline gap-1.5">
		<span class="font-display text-6xl font-semibold tracking-display">{price}</span>
		{#if period}<span class="text-muted-on-dark">{period}</span>{/if}
	</p>
	<p class={['mt-3', popular ? 'text-muted-on-dark' : 'text-secondary']}>{description}</p>
	<ul class="mt-7 mb-9 space-y-3 text-[15px]">
		{#each features as feature (feature)}
			<li class="flex gap-3">
				<Check
					class="mt-0.5 size-4.5 shrink-0 {popular ? 'text-accent-on-dark' : 'text-accent'}"
					aria-hidden="true"
				/>
				{feature}
			</li>
		{/each}
	</ul>
	<Button href={resolve('/login')} variant={popular ? 'light' : 'outline'} class="mt-auto w-full">
		{cta}
	</Button>
</div>
