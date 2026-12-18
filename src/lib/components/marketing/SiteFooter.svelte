<script lang="ts">
	import { resolve } from '$app/paths';
	import Logo from '#lib/components/ui/Logo.svelte';

	let { links }: { links: { label: string; hash: `#${string}` }[] } = $props();
</script>

<footer class="border-t border-line">
	<div
		class="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between"
	>
		<a href={resolve('/')} aria-label="Clink home"><Logo /></a>
		<nav aria-label="Footer" class="flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-secondary">
			{#each links as { label, hash } (hash)}
				<a href={resolve(`/${hash}`)} class="py-1 hover:text-ink">{label}</a>
			{/each}
			<a href={resolve('/login')} class="py-1 hover:text-ink">Log in</a>
		</nav>
		<p class="text-sm text-muted">© 2026 Clink</p>
	</div>
</footer>
