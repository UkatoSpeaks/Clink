<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		variant?: 'accent' | 'soft' | 'surface' | 'green' | 'neutral';
		class?: string;
		children: Snippet;
	};

	let { variant = 'surface', class: className = '', children }: Props = $props();

	const variants = {
		accent: 'bg-accent text-surface',
		soft: 'bg-accent-soft text-accent',
		surface: 'bg-surface text-ink',
		green: 'bg-whatsapp-soft text-[#116633]',
		neutral: 'bg-panel-soft text-secondary'
	};
</script>

<span
	class="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap {variants[
		variant
	]} {className}"
>
	{@render children()}
</span>
