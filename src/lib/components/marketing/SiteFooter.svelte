<script lang="ts">
	import { resolve } from '$app/paths';

	let { links }: { links: { label: string; hash: `#${string}` }[] } = $props();
</script>

<footer class="bg-thermal text-paper">
	<div class="mx-auto max-w-[1240px] px-5 pt-6 pb-12 font-grotesk sm:px-8">
		<p
			class="border-y border-dashed border-paper/30 py-5 text-center font-mono text-sm tracking-[0.3em] uppercase"
		>
			Thank you · come again
		</p>
		<div class="mt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
			<a href={resolve('/')} class="receipt-display text-3xl normal-case" aria-label="Clink home">
				clink<span class="text-stamp">.</span>
			</a>
			<nav
				aria-label="Footer"
				class="flex flex-wrap gap-x-7 gap-y-2 text-sm font-semibold tracking-wide uppercase"
			>
				{#each links as { label, hash } (hash)}
					<a href={resolve(`/${hash}`)} class="py-2 hover:text-stamp">{label}</a>
				{/each}
				<a href={resolve('/login')} class="py-2 hover:text-stamp">Log in</a>
			</nav>
			<p class="font-mono text-sm text-paper/60">© 2026 Clink</p>
		</div>
	</div>
</footer>
