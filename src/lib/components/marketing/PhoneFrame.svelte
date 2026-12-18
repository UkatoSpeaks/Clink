<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<div class="w-[280px] max-w-full shrink-0 rounded-[44px] bg-ink p-2 ring-1 ring-secondary">
	<div class="overflow-hidden rounded-[36px] bg-canvas">{@render children()}</div>
</div>
