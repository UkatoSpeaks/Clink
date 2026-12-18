<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '#lib/components/ui/Button.svelte';
	import Logo from '#lib/components/ui/Logo.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	let saving = $state(false);
</script>

<svelte:head>
	<title>Claim your link | Clink</title>
</svelte:head>

<main class="mx-auto flex min-h-dvh max-w-[420px] flex-col justify-center px-5 py-12">
	<Logo />
	<h1 class="mt-10 headline text-4xl">Claim your link.</h1>
	<p class="mt-4 leading-relaxed text-secondary">This is the link you'll put in your bio.</p>

	<form
		method="post"
		class="mt-8 flex flex-col gap-3"
		use:enhance={() => {
			saving = true;
			return async ({ update }) => {
				await update();
				saving = false;
			};
		}}
	>
		<label for="username" class="text-sm font-medium">Your link</label>
		<div
			class="flex min-h-13 items-center rounded-full border border-line bg-surface px-5 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent"
		>
			<span aria-hidden="true">clink.to/</span>
			<input
				id="username"
				name="username"
				required
				value={form?.username ?? data.suggested}
				autocomplete="off"
				autocapitalize="none"
				spellcheck="false"
				aria-invalid={form?.error ? true : undefined}
				aria-describedby="username-hint"
				class="min-w-0 flex-1 bg-transparent outline-none"
			/>
		</div>
		<p id="username-hint" class={['text-sm', form?.error ? 'text-[#B42318]' : 'text-muted']}>
			{form?.error ?? 'Letters, numbers and underscores. You can change it later.'}
		</p>

		<label for="displayName" class="mt-4 text-sm font-medium">Your name</label>
		<input
			id="displayName"
			name="displayName"
			value={form?.displayName ?? ''}
			autocomplete="name"
			maxlength="60"
			class="min-h-13 rounded-full border border-line bg-surface px-5 outline-accent focus-visible:outline-2 focus-visible:outline-offset-2"
		/>

		<Button type="submit" class="mt-4 min-h-13" disabled={saving}>
			{saving ? 'Saving…' : 'Continue'}
		</Button>
	</form>
</main>
