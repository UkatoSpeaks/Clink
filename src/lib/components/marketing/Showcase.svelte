<script lang="ts">
	import BioPage from '#lib/components/bio/BioPage.svelte';
	import BlockRow from '#lib/components/editor/BlockRow.svelte';
	import { mayaBlocks, mayaProfile } from '#lib/mock/maya.ts';
	import GripVertical from '@lucide/svelte/icons/grip-vertical';
	import BrowserFrame from './BrowserFrame.svelte';
	import PhoneFrame from './PhoneFrame.svelte';

	const phoneBlocks = mayaBlocks.filter(({ id }) => ['b1', 'b2', 'b4'].includes(id));
</script>

<div
	class="rounded-panel bg-ink p-4 sm:p-10"
	role="img"
	aria-label="The Clink editor listing Maya Kerr's blocks, next to her page on a phone with a Lightroom preset pack for $18, a photo critique call for $40 and a WhatsApp button."
>
	<!-- A picture of the product: nothing inside is clickable or focusable. -->
	<div
		inert
		class="flex min-h-[480px] flex-col items-center justify-between gap-8 lg:flex-row lg:gap-10"
	>
		<div class="w-full max-w-[740px] min-w-0 lg:flex-1">
			<BrowserFrame url="clink.to/dashboard">
				<div class="flex">
					<ul class="hidden w-40 shrink-0 border-r border-divider p-3 text-sm sm:block">
						{#each ['Page', 'Products', 'Orders', 'Analytics', 'Payments'] as item, i (item)}
							<li
								class={[
									'rounded-lg px-3 py-2',
									i === 0 ? 'bg-panel-soft font-medium' : 'text-secondary'
								]}
							>
								{item}
							</li>
						{/each}
					</ul>
					<div class="min-w-0 flex-1">
						<p class="border-b border-divider px-5 py-4 font-display text-lg font-semibold">
							Your page
						</p>
						{#each mayaBlocks.slice(0, 6) as block, i (block.id)}
							<BlockRow {block} currency={mayaProfile.currency} selected={i === 0}>
								{#snippet handle()}
									<GripVertical class="size-4 shrink-0 text-muted" />
								{/snippet}
							</BlockRow>
						{/each}
					</div>
				</div>
			</BrowserFrame>
		</div>
		<PhoneFrame>
			<BioPage profile={{ ...mayaProfile, socials: [] }} blocks={phoneBlocks} />
		</PhoneFrame>
	</div>
</div>
