<script lang="ts">
	const currencies = ['USD', 'EUR', 'GBP', 'INR'];
	const methods = ['Card', 'PayPal', 'UPI'];
</script>

<div
	role="img"
	aria-label="Checkout for a Lightroom preset pack at $18, with a choice of currency and Apple Pay, card, PayPal or UPI."
	class="w-full max-w-[380px] rounded-card bg-surface p-5 sm:p-6"
>
	<div class="flex items-center gap-3">
		<img
			src="/mock/presets.svg"
			alt=""
			width="56"
			height="56"
			loading="lazy"
			class="size-14 rounded-xl object-cover"
		/>
		<div class="min-w-0 flex-1">
			<p class="font-medium">Lightroom preset pack</p>
			<p class="text-sm text-muted">Maya Kerr</p>
		</div>
	</div>
	<div class="mt-5 flex gap-1.5">
		{#each currencies as currency, i (currency)}
			<span
				class={[
					'flex-1 rounded-full border py-1.5 text-center text-[13px] font-medium',
					i === 0 ? 'border-accent bg-accent-soft text-accent' : 'border-line text-secondary'
				]}
			>
				{currency}
			</span>
		{/each}
	</div>
	<div class="mt-5 flex items-baseline justify-between border-t border-divider pt-5">
		<span class="text-secondary">Total</span>
		<span class="font-display text-3xl font-semibold tracking-tight">$18.00</span>
	</div>
	<p class="mt-5 rounded-full bg-ink py-3.5 text-center text-[15px] font-medium text-canvas">
		Pay with Apple Pay
	</p>
	<div class="mt-2 grid grid-cols-3 gap-2">
		{#each methods as method (method)}
			<span class="rounded-full border border-line py-2.5 text-center text-sm font-medium">
				{method}
			</span>
		{/each}
	</div>
</div>
