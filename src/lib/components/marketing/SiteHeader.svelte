<script lang="ts">
	import { resolve } from '$app/paths';

	let { links }: { links: { label: string; hash: `#${string}` }[] } = $props();
</script>

<header class="sticky top-0 z-20 border-b-2 border-thermal bg-counter/95 backdrop-blur-sm">
	<div
		class="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-6 px-5 font-grotesk sm:px-8"
	>
		<a href={resolve('/')} class="receipt-display text-[2rem] normal-case" aria-label="Clink home">
			clink<span class="text-stamp">.</span>
		</a>
		<nav
			aria-label="Main"
			class="hidden gap-8 text-sm font-semibold tracking-wide uppercase md:flex"
		>
			{#each links as { label, hash } (hash)}
				<a
					href={resolve(`/${hash}`)}
					class="decoration-stamp decoration-2 underline-offset-[6px] hover:underline"
				>
					{label}
				</a>
			{/each}
		</nav>
		<div class="flex items-center gap-2 text-sm font-semibold tracking-wide uppercase">
			<a href={resolve('/login')} class="inline-flex min-h-11 items-center px-3 hover:text-stamp">
				Log in
			</a>
			<a
				href={resolve('/login')}
				class="inline-flex min-h-11 items-center bg-thermal px-4 text-paper transition-colors hover:bg-stamp"
			>
				Start free
			</a>
		</div>
	</div>
</header>
