<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import { formatPrice } from '#lib/utils/price.ts';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	const price = $derived(formatPrice(data.product.price!, data.currency));
	const field =
		'min-h-13 w-full rounded-2xl border border-line bg-surface px-4 py-3 font-normal outline-accent focus-visible:outline-2 focus-visible:outline-offset-2';
</script>

<svelte:head>
	<title>Buy {data.product.title} | {data.name}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

{#snippet hint(name: string, text: string)}
	<span
		id="{name}-hint"
		class={['font-normal', form?.field === name ? 'text-[#B42318]' : 'text-muted']}
	>
		{form?.field === name ? form.error : text}
	</span>
{/snippet}

<main class="mx-auto max-w-[420px] px-5 py-10">
	<p class="text-sm text-secondary">Buying from {data.name}</p>
	<div class="mt-4 flex items-center gap-4">
		{#if data.product.imageUrl}
			<img
				src={data.product.imageUrl}
				alt=""
				width="72"
				height="72"
				class="size-18 shrink-0 rounded-xl object-cover"
			/>
		{/if}
		<div class="min-w-0">
			<h1 class="font-display text-2xl leading-tight font-semibold tracking-tight">
				{data.product.title}
			</h1>
			<p class="mt-1 font-display text-lg font-semibold">{price}</p>
		</div>
	</div>

	<form method="post" class="mt-8 flex flex-col gap-4">
		<label class="flex flex-col gap-1.5 text-sm font-medium">
			Your name
			<input
				name="buyerName"
				required
				maxlength="60"
				autocomplete="name"
				value={form?.values.buyerName ?? ''}
				aria-invalid={form?.field === 'buyerName' || undefined}
				aria-describedby="buyerName-hint"
				class={field}
			/>
			{@render hint('buyerName', `So ${data.name} knows who paid.`)}
		</label>
		<label class="flex flex-col gap-1.5 text-sm font-medium">
			WhatsApp number
			<input
				name="buyerPhone"
				type="tel"
				required
				autocomplete="tel"
				placeholder="+91 98765 43210"
				value={form?.values.buyerPhone ?? ''}
				aria-invalid={form?.field === 'buyerPhone' || undefined}
				aria-describedby="buyerPhone-hint"
				class={field}
			/>
			{@render hint('buyerPhone', `${data.name} will message you here about your order.`)}
		</label>
		<label class="flex flex-col gap-1.5 text-sm font-medium">
			Note (optional)
			<textarea
				name="note"
				rows="2"
				maxlength="200"
				aria-invalid={form?.field === 'note' || undefined}
				aria-describedby="note-hint"
				class={field}>{form?.values.note ?? ''}</textarea
			>
			{@render hint('note', 'Size, colour, delivery address…')}
		</label>

		{#if form?.field === 'form'}
			<p role="alert" class="text-sm text-[#B42318]">{form.error}</p>
		{/if}
		<Button type="submit" class="mt-2 min-h-13">Continue to pay {price}</Button>
		<p class="text-center text-[13px] text-muted">
			You'll pay {data.name} directly with any UPI app.
		</p>
	</form>
</main>
