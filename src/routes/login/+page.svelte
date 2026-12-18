<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import Button from '#lib/components/ui/Button.svelte';
	import Logo from '#lib/components/ui/Logo.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	let sending = $state(false);
</script>

<svelte:head>
	<title>Log in | Clink</title>
</svelte:head>

<main class="mx-auto flex min-h-dvh max-w-[420px] flex-col justify-center px-5 py-12">
	<a href={resolve('/')} aria-label="Clink home" class="self-start"><Logo /></a>

	{#if form?.sentTo}
		<h1 class="mt-10 headline text-4xl">Check your email.</h1>
		<p class="mt-4 leading-relaxed text-secondary" role="status">
			We sent a login link to <strong class="font-medium text-ink">{form.sentTo}</strong>. Open it
			in this browser to continue. It works once and expires in an hour.
		</p>
	{:else}
		<h1 class="mt-10 headline text-4xl">Log in or sign up.</h1>
		<p class="mt-4 leading-relaxed text-secondary">
			Enter your email and we'll send you a link. No password needed.
		</p>
		{#if data.linkExpired}
			<p class="mt-6 rounded-2xl bg-panel px-4 py-3 text-sm" role="alert">
				That link has expired or was already used. Send yourself a new one.
			</p>
		{/if}
		<form
			method="post"
			class="mt-8 flex flex-col gap-3"
			use:enhance={() => {
				sending = true;
				return async ({ update }) => {
					await update();
					sending = false;
				};
			}}
		>
			<label for="email" class="text-sm font-medium">Email</label>
			<input
				id="email"
				name="email"
				type="email"
				required
				autocomplete="email"
				aria-invalid={form?.error ? true : undefined}
				aria-describedby={form?.error ? 'email-error' : undefined}
				class="min-h-13 rounded-full border border-line bg-surface px-5 outline-accent placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2"
				placeholder="you@example.com"
			/>
			{#if form?.error}
				<p id="email-error" class="text-sm text-[#B42318]">{form.error}</p>
			{/if}
			<Button type="submit" class="mt-2 min-h-13" disabled={sending}>
				{sending ? 'Sending…' : 'Email me a link'}
			</Button>
		</form>
	{/if}
</main>
