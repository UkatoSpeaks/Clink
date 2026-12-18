<script lang="ts">
	import type { Snippet } from 'svelte';

	let { url, children }: { url: string; children: Snippet } = $props();
</script>

<div class="overflow-hidden rounded-2xl bg-surface">
	<div class="flex items-center gap-4 border-b border-divider px-4 py-3">
		<div class="flex gap-1.5" aria-hidden="true">
			{#each { length: 3 }, i (i)}<span class="size-2.5 rounded-full bg-line"></span>{/each}
		</div>
		<p class="min-w-0 flex-1 truncate rounded-full bg-canvas px-3 py-1 text-xs text-muted">{url}</p>
	</div>
	{@render children()}
</div>
