<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import type { Block } from '#lib/types/index.ts';

	let { block, currency, error }: { block: Block; currency: string; error?: string } = $props();

	let saving = $state(false);
	const field =
		'min-h-11 w-full rounded-2xl border border-line bg-surface px-4 py-2.5 outline-accent focus-visible:outline-2 focus-visible:outline-offset-2';
</script>

{#snippet input(name: string, label: string, value: string | null, type = 'text')}
	<label class="flex flex-col gap-1.5 text-sm font-medium">
		{label}
		<input {name} {type} value={value ?? ''} class="{field} font-normal" />
	</label>
{/snippet}

<Card class="p-5">
	<form
		method="post"
		action="?/update"
		class="flex flex-col gap-4"
		use:enhance={({ submitter, cancel }) => {
			if (
				submitter?.getAttribute('formaction') === '?/delete' &&
				!confirm(`Delete “${block.title}”?`)
			) {
				return cancel();
			}
			saving = true;
			return async ({ update }) => {
				// Keep what was typed: the saved values come back as the same text.
				await update({ reset: false });
				saving = false;
			};
		}}
	>
		<h2 class="font-display text-lg font-semibold tracking-tight">Edit block</h2>
		<input type="hidden" name="id" value={block.id} />

		{@render input('title', block.type === 'whatsapp' ? 'Button text' : 'Title', block.title)}

		{#if block.type === 'link'}
			{@render input('url', 'Link', block.url, 'url')}
		{:else}
			{#if block.type === 'product'}
				<label class="flex flex-col gap-1.5 text-sm font-medium">
					Price ({currency})
					<input
						name="price"
						inputmode="decimal"
						value={block.price === null ? '' : String(block.price / 100)}
						placeholder="Leave empty for no price"
						class="{field} font-normal"
					/>
				</label>
				{@render input('imageUrl', 'Image link', block.imageUrl, 'url')}
			{/if}
			<label class="flex flex-col gap-1.5 text-sm font-medium">
				{block.type === 'whatsapp' ? 'Message they start with' : 'Description'}
				<textarea name="description" rows="3" maxlength="500" class="{field} font-normal"
					>{block.description ?? ''}</textarea
				>
			</label>
			{#if block.type === 'product'}
				<label class="flex min-h-11 items-center gap-2.5 text-sm font-medium">
					<input
						type="checkbox"
						name="isBestseller"
						checked={block.isBestseller}
						class="size-4.5 accent-accent"
					/>
					Show a Bestseller badge
				</label>
			{/if}
		{/if}

		<p aria-live="polite" class="text-sm text-[#B42318] empty:hidden">{error ?? ''}</p>

		<div class="flex flex-wrap gap-2">
			<Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save'}</Button>
			<Button type="submit" variant="outline" formaction="?/toggle" disabled={saving}>
				{block.isActive ? 'Hide from page' : 'Show on page'}
			</Button>
			<Button
				type="submit"
				variant="outline"
				formaction="?/delete"
				disabled={saving}
				class="ml-auto text-[#B42318]"
			>
				Delete
			</Button>
		</div>
	</form>
</Card>
