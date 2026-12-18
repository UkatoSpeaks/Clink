<script lang="ts">
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';

	let { title, url }: { title: string | null; url: string | null } = $props();
</script>

<a
	href={url}
	rel="external"
	class="flex min-h-13 items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-4 py-3 text-[15px] font-medium transition-colors hover:border-muted"
>
	<span class="min-w-0">{title}</span>
	<ArrowUpRight class="size-4.5 shrink-0 text-muted" aria-hidden="true" />
</a>
