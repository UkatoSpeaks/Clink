<script lang="ts">
	import { resolve } from '$app/paths';
	import Logo from '#lib/components/ui/Logo.svelte';
	import Pill from '#lib/components/ui/Pill.svelte';
	import ChartNoAxesColumn from '@lucide/svelte/icons/chart-no-axes-column';
	import CreditCard from '@lucide/svelte/icons/credit-card';
	import LayoutList from '@lucide/svelte/icons/layout-list';
	import Package from '@lucide/svelte/icons/package';
	import Receipt from '@lucide/svelte/icons/receipt';
	import Settings from '@lucide/svelte/icons/settings';

	let { name, plan }: { name: string; plan: string } = $props();

	// Disabled until their routes exist, so nobody lands on a 404.
	const upcoming = [
		{ label: 'Products', Icon: Package },
		{ label: 'Orders', Icon: Receipt, count: 0 },
		{ label: 'Analytics', Icon: ChartNoAxesColumn },
		{ label: 'Payments', Icon: CreditCard },
		{ label: 'Settings', Icon: Settings }
	];
	const item = 'flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-[15px]';
</script>

<div
	class="flex flex-col gap-4 border-b border-line bg-surface p-4 lg:sticky lg:top-0 lg:h-dvh lg:w-60 lg:shrink-0 lg:gap-8 lg:border-r lg:border-b-0 lg:p-5"
>
	<a href={resolve('/')} aria-label="Clink home" class="self-start px-3"><Logo /></a>
	<nav aria-label="Dashboard" class="overflow-x-auto">
		<ul class="flex gap-1 lg:flex-col">
			<li>
				<a
					href={resolve('/dashboard')}
					aria-current="page"
					class="{item} bg-panel-soft font-medium -outline-offset-2"
				>
					<LayoutList class="size-4.5" aria-hidden="true" />Page
				</a>
			</li>
			{#each upcoming as { label, Icon, count } (label)}
				<li>
					<button type="button" disabled title="Coming soon" class="{item} text-secondary">
						<Icon class="size-4.5" aria-hidden="true" />{label}
						{#if count}<Pill variant="soft" class="ml-auto">{count}</Pill>{/if}
					</button>
				</li>
			{/each}
		</ul>
	</nav>
	<div class="flex items-center gap-3 px-3 lg:mt-auto">
		<span
			aria-hidden="true"
			class="grid size-10 place-items-center rounded-full bg-ink font-display text-sm font-semibold text-canvas"
		>
			{name.charAt(0)}
		</span>
		<div class="min-w-0">
			<p class="truncate text-sm font-medium">{name}</p>
			<p class="text-[13px] text-muted">{plan}</p>
		</div>
		<form method="post" action="/logout" class="ml-auto">
			<button
				type="submit"
				class="min-h-11 rounded-full px-3 text-sm text-secondary hover:bg-panel-soft hover:text-ink"
			>
				Log out
			</button>
		</form>
	</div>
</div>
