<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<p class="text-[13px] font-semibold text-accent uppercase">{@render children()}</p>
