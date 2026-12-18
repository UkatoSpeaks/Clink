<script lang="ts">
	import Pill from '#lib/components/ui/Pill.svelte';
	import type { Block } from '#lib/types/index.ts';
	import { formatPrice } from '#lib/utils/price.ts';
	import Link from '@lucide/svelte/icons/link';
	import MessageCircle from '@lucide/svelte/icons/message-circle';
	import ShoppingBag from '@lucide/svelte/icons/shopping-bag';
	import Type from '@lucide/svelte/icons/type';
	import Wallet from '@lucide/svelte/icons/wallet';
	import type { Snippet } from 'svelte';

	type Props = {
		block: Block;
		currency: string;
		/** Clicks in the last 30 days. Left out where there is no tracking, like the landing page. */
		clicks?: number;
		selected?: boolean;
		handle: Snippet;
		onedit?: () => void;
	};

	let { block, currency, clicks, selected = false, handle, onedit }: Props = $props();

	const types = {
		product: { label: 'Product', Icon: ShoppingBag },
		link: { label: 'Link', Icon: Link },
		whatsapp: { label: 'WhatsApp', Icon: MessageCircle },
		upi_pay: { label: 'UPI', Icon: Wallet },
		text: { label: 'Text', Icon: Type }
	};
	const { label, Icon } = $derived(types[block.type]);
</script>

<div
	class={[
		'flex items-center gap-3 border-b border-l-[3px] border-b-divider bg-surface py-3 pr-4 pl-2',
		selected ? 'border-l-accent' : 'border-l-transparent'
	]}
>
	{@render handle()}
	{#if block.imageUrl}
		<img
			src={block.imageUrl}
			alt=""
			width="44"
			height="44"
			class="size-11 shrink-0 rounded-lg object-cover"
		/>
	{:else}
		<div
			class={[
				'grid size-11 shrink-0 place-items-center rounded-lg',
				block.type === 'whatsapp'
					? 'bg-whatsapp-soft text-whatsapp'
					: 'bg-panel-soft text-secondary'
			]}
		>
			<Icon class="size-4.5" aria-hidden="true" />
		</div>
	{/if}
	<div class="min-w-0 flex-1">
		<p class="truncate text-sm font-medium">{block.title}</p>
		<p class="truncate text-[13px] text-muted">
			{label}{#if block.price !== null}&nbsp;· {formatPrice(
					block.price,
					currency
				)}{/if}{#if clicks !== undefined}&nbsp;· {clicks}
				{clicks === 1 ? 'click' : 'clicks'}{/if}
		</p>
	</div>
	<Pill variant={block.isActive ? 'green' : 'neutral'}>{block.isActive ? 'Live' : 'Hidden'}</Pill>
	{#if onedit}
		<button
			type="button"
			aria-label="Edit {block.title}"
			aria-pressed={selected}
			onclick={onedit}
			class="min-h-11 rounded-full px-3 text-sm font-medium text-accent hover:bg-accent-soft"
		>
			Edit
		</button>
	{/if}
</div>
