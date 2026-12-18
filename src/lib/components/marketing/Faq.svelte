<script lang="ts">
	import Minus from '@lucide/svelte/icons/minus';
	import Plus from '@lucide/svelte/icons/plus';

	let { items }: { items: { question: string; answer: string }[] } = $props();

	const id = $props.id();
	let openIndex = $state<number | null>(0);
</script>

<div class="border-t border-thermal/20">
	{#each items as { question, answer }, i (question)}
		{@const open = openIndex === i}
		<div class="border-b border-thermal/20">
			<h3>
				<button
					type="button"
					id="{id}-button-{i}"
					aria-expanded={open}
					aria-controls="{id}-panel-{i}"
					onclick={() => (openIndex = open ? null : i)}
					class="flex w-full items-center justify-between gap-6 py-6 text-left font-grotesk text-xl font-semibold tracking-tight"
				>
					{question}
					{#if open}
						<Minus class="size-5 shrink-0 text-stamp" aria-hidden="true" />
					{:else}
						<Plus class="size-5 shrink-0" aria-hidden="true" />
					{/if}
				</button>
			</h3>
			<div id="{id}-panel-{i}" role="region" aria-labelledby="{id}-button-{i}" hidden={!open}>
				<p class="max-w-[62ch] pb-6 leading-relaxed text-faded">{answer}</p>
			</div>
		</div>
	{/each}
</div>
