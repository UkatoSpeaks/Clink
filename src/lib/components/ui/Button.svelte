<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';

	type Props = {
		variant?: 'primary' | 'outline' | 'light';
		/** Renders a link instead of a button. Pass internal paths through `resolve()`. */
		href?: string | null;
		rel?: HTMLAnchorAttributes['rel'];
		class?: string;
		children: Snippet;
	} & Omit<HTMLButtonAttributes, 'class' | 'children'>;

	let {
		variant = 'primary',
		href,
		rel,
		type = 'button',
		class: className = '',
		children,
		...rest
	}: Props = $props();

	const variants = {
		primary: 'border-ink bg-ink text-canvas hover:bg-secondary',
		outline: 'border-line bg-surface text-ink hover:border-muted',
		light: 'border-surface bg-surface text-ink hover:bg-panel'
	};

	const classes = $derived(
		`inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-5 text-[15px] font-medium whitespace-nowrap transition-[background-color,border-color,transform] duration-150 motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] ${variants[variant]} ${className}`
	);
</script>

{#if href}
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- callers resolve internal paths -->
	<a {href} {rel} class={classes}>{@render children()}</a>
{:else}
	<button {type} class={classes} {...rest}>{@render children()}</button>
{/if}
