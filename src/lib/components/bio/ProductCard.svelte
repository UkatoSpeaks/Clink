<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Pill from '#lib/components/ui/Pill.svelte';
	import type { Block } from '#lib/types/index.ts';
	import { formatPrice } from '#lib/utils/price.ts';
	import ImageIcon from '@lucide/svelte/icons/image';

	type Props = {
		product: Block;
		currency: string;
		layout: 'featured' | 'grid' | 'row';
		badge?: string;
		/** Where tapping goes. Defaults to the product's own link. */
		href?: string | null;
	};

	let { product, currency, layout, badge, href = product.url }: Props = $props();

	const price = $derived(product.price === null ? null : formatPrice(product.price, currency));
</script>

{#snippet image(classes: string)}
	{#if product.imageUrl}
		<img
			src={product.imageUrl}
			alt=""
			width="400"
			height="300"
			loading={layout === 'featured' ? 'eager' : 'lazy'}
			class="object-cover {classes}"
		/>
	{:else}
		<div class="grid place-items-center bg-panel text-muted {classes}">
			<ImageIcon class="size-6" aria-hidden="true" />
		</div>
	{/if}
{/snippet}

{#if layout === 'featured'}
	<article class="relative overflow-hidden rounded-card border border-line bg-surface">
		{@render image('aspect-4/3 w-full')}
		{#if badge}
			<Pill class="absolute top-3 left-3">{badge}</Pill>
		{/if}
		<div class="p-4">
			<div class="flex items-baseline justify-between gap-3">
				<h2 class="min-w-0 font-display text-lg leading-tight font-semibold tracking-tight">
					{product.title}
				</h2>
				{#if price}<p class="font-display text-lg font-semibold">{price}</p>{/if}
			</div>
			{#if product.description}
				<p class="mt-1 text-sm text-muted">{product.description}</p>
			{/if}
			<Button {href} rel="external" class="mt-4 w-full">
				Buy now<span class="sr-only">: {product.title}</span>
			</Button>
		</div>
	</article>
{:else}
	<a
		{href}
		rel="external"
		class={[
			'h-full overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-muted',
			layout === 'row' ? 'flex items-center gap-3 p-2.5 pr-4' : 'block'
		]}
	>
		{@render image(layout === 'row' ? 'size-14 shrink-0 rounded-lg' : 'aspect-4/3 w-full')}
		<div class={layout === 'row' ? 'min-w-0 flex-1' : 'p-3'}>
			<h2 class="text-sm leading-snug font-semibold">{product.title}</h2>
			{#if product.description}
				<p class="mt-0.5 text-[13px] text-muted">{product.description}</p>
			{/if}
			{#if price && layout === 'grid'}<p class="mt-2 text-sm font-semibold">{price}</p>{/if}
		</div>
		{#if price && layout === 'row'}<p class="text-sm font-semibold">{price}</p>{/if}
	</a>
{/if}
