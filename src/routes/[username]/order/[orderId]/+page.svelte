<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Pill from '#lib/components/ui/Pill.svelte';
	import { orderCode } from '#lib/utils/checkout.ts';
	import { formatPrice } from '#lib/utils/price.ts';
	import { buildUpiLink } from '#lib/utils/upi.ts';
	import { buildWhatsAppLink } from '#lib/utils/whatsapp.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const code = $derived(orderCode(data.order.id));
	const price = $derived(formatPrice(data.order.amount, data.order.currency));
	const statuses = {
		pending: { label: 'Waiting for payment', variant: 'soft' },
		paid: { label: 'Paid', variant: 'green' },
		cancelled: { label: 'Cancelled', variant: 'neutral' }
	} as const;
	const status = $derived(statuses[data.order.status]);
</script>

<svelte:head>
	<title>Order {code} | {data.name}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main class="mx-auto max-w-[420px] px-5 py-10">
	<Pill variant={status.variant}>{status.label}</Pill>
	<h1 class="mt-4 font-display text-2xl leading-tight font-semibold tracking-tight">
		{data.order.productTitle}
	</h1>
	<p class="mt-1 text-secondary">
		{price} to {data.name} · Order <span class="font-medium text-ink">{code}</span>
	</p>

	{#if data.order.status === 'pending'}
		{#if data.upiId}
			<Button
				href={buildUpiLink(data.upiId, data.name, data.order.amount, `Clink order ${code}`)}
				class="mt-8 min-h-13 w-full"
			>
				Pay {price} with UPI
			</Button>
			<p class="mt-3 text-center text-[13px] text-muted">
				Opens GPay, PhonePe, Paytm or your bank app.
			</p>

			<div class="mt-8 rounded-card border border-line bg-surface p-4 text-sm">
				<p class="font-medium">Paying from another phone?</p>
				<p class="mt-1 text-secondary">
					Send {price} to <span class="font-medium text-ink select-all">{data.upiId}</span> and
					write <span class="font-medium text-ink">{code}</span> in the note.
				</p>
			</div>
		{/if}

		{#if data.whatsappNumber}
			<Button
				href={buildWhatsAppLink(
					data.whatsappNumber,
					`Hi, I've paid ${price} for ${data.order.productTitle}. Order ${code}.`
				)}
				rel="external"
				variant="outline"
				class="mt-6 w-full"
			>
				Paid? Tell {data.name} on WhatsApp
			</Button>
		{/if}
		<p class="mt-6 text-center text-[13px] text-muted">
			Keep this page: it shows Paid once {data.name} confirms your payment.
		</p>
	{:else if data.order.status === 'paid'}
		<p class="mt-8 text-secondary">{data.name} has received your payment. Thank you!</p>
	{:else}
		<p class="mt-8 text-secondary">
			This order was cancelled. If you already paid, contact {data.name}.
		</p>
	{/if}
</main>
