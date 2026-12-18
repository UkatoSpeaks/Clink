<script lang="ts">
	type Stat = { label: string; value: string; change?: string };

	let { stats }: { stats: Stat[] } = $props();
</script>

<!-- The 1px gaps show the container colour through as dividers, in both the 2 and 4 column layouts. -->
<dl
	class="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-4"
>
	{#each stats as { label, value, change } (label)}
		<div class="bg-surface p-4 sm:p-5">
			<dt class="text-[13px] text-muted">{label}</dt>
			<dd class="mt-1 flex flex-wrap items-baseline gap-x-2">
				<span class="font-display text-2xl font-semibold tracking-tight tabular-nums">{value}</span>
				{#if change}<span class="text-[13px] font-medium text-whatsapp">{change}</span>{/if}
			</dd>
		</div>
	{/each}
</dl>
