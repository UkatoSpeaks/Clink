<script lang="ts">
	import BioPage from '#lib/components/bio/BioPage.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const name = $derived(data.profile.displayName ?? data.profile.username);
</script>

<svelte:head>
	<title>{name} | Clink</title>
	<meta name="description" content={data.profile.bio} />
	<meta property="og:title" content={name} />
</svelte:head>

<main class="mx-auto max-w-[420px]">
	<BioPage {...data} trackClicks />
</main>
