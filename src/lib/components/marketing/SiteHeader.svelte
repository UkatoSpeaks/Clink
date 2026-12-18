<script lang="ts">
	import { resolve } from '$app/paths';
	import Button from '#lib/components/ui/Button.svelte';
	import Logo from '#lib/components/ui/Logo.svelte';

	let { links }: { links: { label: string; hash: `#${string}` }[] } = $props();
</script>

<header class="sticky top-0 z-10 border-b border-line bg-canvas/90">
	<div class="mx-auto flex h-17 max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
		<a href={resolve('/')} aria-label="Clink home"><Logo /></a>
		<nav aria-label="Main" class="hidden gap-7 text-[15px] text-secondary md:flex">
			{#each links as { label, hash } (hash)}
				<a href={resolve(`/${hash}`)} class="hover:text-ink">{label}</a>
			{/each}
		</nav>
		<div class="flex items-center gap-1 sm:gap-3">
			<a
				href={resolve('/login')}
				class="inline-flex min-h-11 items-center px-3 text-[15px] font-medium whitespace-nowrap"
			>
				Log in
			</a>
			<Button href={resolve('/login')} class="px-4 sm:px-5">Start for free</Button>
		</div>
	</div>
</header>
