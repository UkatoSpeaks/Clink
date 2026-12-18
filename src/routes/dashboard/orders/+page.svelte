<script lang="ts">
	import { enhance } from '$app/forms';
	import Sidebar from '#lib/components/editor/Sidebar.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Pill from '#lib/components/ui/Pill.svelte';
	import { orderCode } from '#lib/utils/checkout.ts';
	import { formatPrice } from '#lib/utils/price.ts';
	import { buildWhatsAppLink } from '#lib/utils/whatsapp.ts';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	const name = $derived(data.profile.displayName ?? data.profile.username);
	const statuses = {
		pending: { label: 'Waiting for payment', variant: 'soft' },
		paid: { label: 'Paid', variant: 'green' },
		cancelled: { label: 'Cancelled', variant: 'neutral' }
	} as const;
	const date = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
	const action =
		'min-h-11 rounded-full border border-line px-4 text-sm font-medium hover:border-muted disabled:opacity-50';
</script>

<svelte:head>
	<title>Orders | Clink</title>
</svelte:head>

<div class="min-h-dvh lg:flex">
	<Sidebar {name} plan="Free plan" pendingOrders={data.pendingOrders} />

	<main class="max-w-3xl min-w-0 flex-1 px-5 py-8 sm:px-8">
		<h1 class="font-display text-3xl font-semibold tracking-tight">Orders</h1>
		<p class="mt-2 text-secondary">
			Buyers pay your UPI ID directly. When the money shows up in your bank app (look for the order
			code in the note), mark the order paid.
		</p>
		{#if form?.error}<p role="alert" class="mt-4 text-sm text-[#B42318]">{form.error}</p>{/if}

		{#if data.orders.length === 0}
			<Card class="mt-7 px-5 py-10 text-center text-secondary">
				No orders yet. Add a price to a product and your UPI ID in Settings, and buyers can order
				from your page.
			</Card>
		{:else}
			<ul class="mt-7 flex flex-col gap-3">
				{#each data.orders as order (order.id)}
					{@const status = statuses[order.status]}
					{@const code = orderCode(order.id)}
					<li>
						<Card class="p-4 sm:p-5">
							<div class="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
								<div class="min-w-0">
									<p class="font-medium">{order.productTitle}</p>
									<p class="text-sm text-muted">
										Order {code} · {date.format(order.createdAt)}
									</p>
								</div>
								<div class="flex items-center gap-3">
									<p class="font-display text-lg font-semibold">
										{formatPrice(order.amount, order.currency)}
									</p>
									<Pill variant={status.variant}>{status.label}</Pill>
								</div>
							</div>
							<p class="mt-3 text-sm">
								{order.buyerName} ·
								<a
									href={buildWhatsAppLink(
										order.buyerPhone,
										`Hi ${order.buyerName}, about your order ${code} for ${order.productTitle}:`
									)}
									rel="external"
									class="font-medium text-accent hover:underline"
								>
									{order.buyerPhone}
								</a>
							</p>
							{#if order.note}<p class="mt-1 text-sm text-secondary">“{order.note}”</p>{/if}

							<form method="post" action="?/status" use:enhance class="mt-4 flex flex-wrap gap-2">
								<input type="hidden" name="id" value={order.id} />
								{#if order.status !== 'paid'}
									<button name="status" value="paid" class="{action} border-ink bg-ink text-canvas">
										Mark paid
									</button>
								{/if}
								{#if order.status !== 'pending'}
									<button name="status" value="pending" class={action}>Mark unpaid</button>
								{/if}
								{#if order.status === 'pending'}
									<button name="status" value="cancelled" class={action}>Cancel order</button>
								{/if}
							</form>
						</Card>
					</li>
				{/each}
			</ul>
		{/if}
	</main>
</div>
