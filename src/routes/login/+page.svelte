<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Button from '#lib/components/ui/Button.svelte';
	import Logo from '#lib/components/ui/Logo.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	let sending = $state(false);
	// Keeps ?username= from the home page on the action URL, so the server can read it.
	const action = (name: string) => `${page.url.search ? `${page.url.search}&` : '?'}/${name}`;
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
		<form method="post" action={action('google')} class="mt-8">
			<Button type="submit" variant="outline" class="min-h-13 w-full">
				<svg viewBox="0 0 48 48" class="size-5" aria-hidden="true">
					<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
					<path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
					<path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
					<path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
				</svg>
				Continue with Google
			</Button>
		</form>
		<p class="mt-6 text-center text-sm text-muted">or</p>
		<form
			method="post"
			action={action('email')}
			class="mt-2 flex flex-col gap-3"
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
