<script lang="ts">
	import { applyAction, deserialize, enhance } from '$app/forms';
	import { invalidateAll } from '$app/navigation';
	import { resolve } from '$app/paths';
	import BioPage from '#lib/components/bio/BioPage.svelte';
	import BlockEditor from '#lib/components/editor/BlockEditor.svelte';
	import BlockRow from '#lib/components/editor/BlockRow.svelte';
	import Sidebar from '#lib/components/editor/Sidebar.svelte';
	import StatStrip from '#lib/components/editor/StatStrip.svelte';
	import PhoneFrame from '#lib/components/marketing/PhoneFrame.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import type { Block } from '#lib/types/index.ts';
	import { formatPrice } from '#lib/utils/price.ts';
	import Check from '@lucide/svelte/icons/check';
	import Copy from '@lucide/svelte/icons/copy';
	import GripVertical from '@lucide/svelte/icons/grip-vertical';
	import Plus from '@lucide/svelte/icons/plus';
	import { dragHandle, dragHandleZone, type DndEvent } from 'svelte-dnd-action';
	import { flip } from 'svelte/animate';
	import { prefersReducedMotion } from 'svelte/motion';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	const count = new Intl.NumberFormat('en-US');
	const stats = $derived([
		{
			label: 'Paid orders, 30 days',
			value: formatPrice(data.stats.revenue, data.profile.currency)
		},
		{ label: 'Page views, 30 days', value: count.format(data.stats.views) },
		{ label: 'Clicks, 30 days', value: count.format(data.stats.clicks) },
		{
			label: 'Click rate',
			value: data.stats.views ? `${Math.round((data.stats.clicks / data.stats.views) * 100)}%` : '—'
		}
	]);

	const name = $derived(data.profile.displayName ?? data.profile.username);
	// The server's presets in the dashboard actions set each new block's type and starting text.
	const newBlocks = [
		{ preset: 'product', label: 'Product' },
		{ preset: 'booking', label: 'Booking' },
		{ preset: 'whatsapp', label: 'WhatsApp' },
		{ preset: 'link', label: 'Link' }
	];

	const pageLink = $derived(`clink.to/${data.profile.username}`);

	// Follows the saved blocks, and is overwritten while a block is being dragged.
	let blocks = $derived(data.blocks);
	// svelte-ignore state_referenced_locally
	let selectedId = $state(data.blocks[0]?.id);
	const selected = $derived(blocks.find((block) => block.id === selectedId));
	let copied = $state(false);

	const flipDurationMs = $derived(prefersReducedMotion.current ? 0 : 180);

	function reorder(event: CustomEvent<DndEvent<Block>>) {
		blocks = event.detail.items;
	}

	async function saveOrder(event: CustomEvent<DndEvent<Block>>) {
		blocks = event.detail.items;
		const body = new FormData();
		for (const block of blocks) body.append('id', block.id);
		const response = await fetch('?/reorder', {
			method: 'POST',
			body,
			headers: { 'x-sveltekit-action': 'true' }
		});
		const result = deserialize(await response.text());
		// On failure this reloads the saved order, putting the dragged block back.
		await invalidateAll();
		await applyAction(result);
	}

	async function copyLink() {
		await navigator.clipboard.writeText(`https://${pageLink}`);
		copied = true;
		setTimeout(() => (copied = false), 2000);
	}

	async function share() {
		if (!('share' in navigator)) return copyLink();
		try {
			await navigator.share({ url: `https://${pageLink}` });
		} catch (error) {
			// Closing the share sheet rejects with AbortError.
			if (!(error instanceof DOMException && error.name === 'AbortError')) throw error;
		}
	}
</script>

<svelte:head>
	<title>Your page | Clink</title>
</svelte:head>

<div class="min-h-dvh lg:flex">
	<Sidebar {name} plan="Free plan" pendingOrders={data.pendingOrders} />

	<div class="min-w-0 flex-1 xl:flex">
		<main class="min-w-0 flex-1 px-5 py-8 sm:px-8">
			<div class="flex flex-wrap items-center justify-between gap-4">
				<h1 class="font-display text-3xl font-semibold tracking-tight">Your page</h1>
				<div class="flex flex-wrap items-center gap-2">
					<div
						class="flex min-h-11 items-center rounded-full border border-line bg-surface pl-4 text-sm"
					>
						<a href={resolve('/[username]', { username: data.profile.username })}>{pageLink}</a>
						<button
							type="button"
							aria-label="Copy link"
							onclick={copyLink}
							class="grid size-11 place-items-center rounded-full text-muted hover:text-ink"
						>
							{#if copied}
								<Check class="size-4 text-whatsapp" aria-hidden="true" />
							{:else}
								<Copy class="size-4" aria-hidden="true" />
							{/if}
						</button>
						<span role="status" class="sr-only">{copied ? 'Link copied' : ''}</span>
					</div>
					<Button onclick={share}>Share</Button>
				</div>
			</div>

			<div class="mt-7"><StatStrip {stats} /></div>

			<div class="mt-10 mb-4 flex flex-wrap items-center justify-between gap-3">
				<h2 class="font-display text-xl font-semibold tracking-tight">Blocks</h2>
				<form
					method="post"
					action="?/create"
					class="flex flex-wrap gap-2"
					use:enhance={() =>
						async ({ result, update }) => {
							await update();
							if (result.type === 'success') selectedId = result.data?.createdId as string;
						}}
				>
					{#each newBlocks as { preset, label } (preset)}
						<Button
							type="submit"
							name="preset"
							value={preset}
							variant="outline"
							class="gap-1.5 px-3.5 text-sm"
							aria-label="Add {label}"
						>
							<Plus class="size-4" aria-hidden="true" />{label}
						</Button>
					{/each}
				</form>
			</div>
			{#if form?.error && !form.id}
				<p role="alert" class="mb-4 text-sm text-[#B42318]">{form.error}</p>
			{/if}

			<Card class="overflow-hidden">
				{#if blocks.length === 0}
					<p class="px-5 py-10 text-center text-secondary">
						Your page is empty. Add a product, a WhatsApp button or a link to start.
					</p>
				{/if}
				<ul
					aria-label="Blocks"
					use:dragHandleZone={{
						items: blocks,
						flipDurationMs,
						dropTargetStyle: {},
						delayTouchStart: true
					}}
					onconsider={reorder}
					onfinalize={saveOrder}
				>
					{#each blocks as block (block.id)}
						<li aria-label={block.title} animate:flip={{ duration: flipDurationMs }}>
							<BlockRow
								{block}
								clicks={data.clicks[block.id] ?? 0}
								currency={data.profile.currency}
								selected={block.id === selectedId}
								onedit={() => (selectedId = block.id)}
							>
								{#snippet handle()}
									<!-- Not a <button>: svelte-dnd-action ignores drags that start on form controls. -->
									<div
										role="button"
										tabindex="0"
										use:dragHandle
										aria-label="Reorder {block.title}"
										class="grid h-11 w-8 shrink-0 place-items-center rounded-lg text-muted hover:text-ink"
									>
										<GripVertical class="size-4.5" aria-hidden="true" />
									</div>
								{/snippet}
							</BlockRow>
						</li>
					{/each}
				</ul>
			</Card>

			{#if selected}
				<div class="mt-6">
					{#key selected.id}
						<BlockEditor
							block={selected}
							currency={data.profile.currency}
							error={form?.id === selected.id ? form.error : undefined}
						/>
					{/key}
				</div>
			{/if}
		</main>

		<aside aria-label="Preview" class="bg-panel-soft px-5 py-8 xl:w-[380px] xl:shrink-0">
			<h2 class="text-center text-sm font-medium text-secondary">Preview</h2>
			<!-- Only shows the result, so its links and buttons stay out of the tab order. -->
			<div inert class="mt-5 flex justify-center">
				<PhoneFrame>
					<BioPage profile={data.profile} blocks={blocks.filter((block) => block.isActive)} />
				</PhoneFrame>
			</div>
		</aside>
	</div>
</div>
