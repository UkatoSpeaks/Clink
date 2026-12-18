<script lang="ts">
	import { enhance } from '$app/forms';
	import Sidebar from '#lib/components/editor/Sidebar.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	let saving = $state(false);
	const name = $derived(data.profile.displayName ?? data.profile.username);
	const social = (platform: string) =>
		data.profile.socials.find((s) => s.platform === platform)?.url ?? '';
	const field =
		'min-h-11 w-full rounded-2xl border border-line bg-surface px-4 py-2.5 font-normal outline-accent focus-visible:outline-2 focus-visible:outline-offset-2';
</script>

<svelte:head>
	<title>Settings | Clink</title>
</svelte:head>

{#snippet input(
	name: string,
	label: string,
	value: string | null,
	hint: string,
	attrs: Record<string, string> = {}
)}
	{@const invalid = form?.field === name}
	<label class="flex flex-col gap-1.5 text-sm font-medium">
		{label}
		<input
			{name}
			value={value ?? ''}
			aria-invalid={invalid || undefined}
			aria-describedby="{name}-hint"
			class={field}
			{...attrs}
		/>
		<span id="{name}-hint" class={['font-normal', invalid ? 'text-[#B42318]' : 'text-muted']}>
			{invalid ? form?.error : hint}
		</span>
	</label>
{/snippet}

<div class="min-h-dvh lg:flex">
	<Sidebar {name} plan="Free plan" pendingOrders={data.pendingOrders} />

	<main class="max-w-2xl min-w-0 flex-1 px-5 py-8 sm:px-8">
		<h1 class="font-display text-3xl font-semibold tracking-tight">Settings</h1>

		<form
			method="post"
			class="mt-7 flex flex-col gap-6"
			use:enhance={() => {
				saving = true;
				return async ({ update }) => {
					await update({ reset: false });
					saving = false;
				};
			}}
		>
			<Card class="flex flex-col gap-4 p-5">
				<h2 class="font-display text-lg font-semibold tracking-tight">Profile</h2>
				{@render input(
					'displayName',
					'Name',
					data.profile.displayName,
					'Shown at the top of your page.',
					{
						maxlength: '60',
						autocomplete: 'name'
					}
				)}
				{@render input(
					'bio',
					'Bio',
					data.profile.bio,
					'One line about you, up to 160 characters.',
					{
						maxlength: '160'
					}
				)}
			</Card>

			<Card class="flex flex-col gap-4 p-5">
				<h2 class="font-display text-lg font-semibold tracking-tight">Getting paid and messages</h2>
				{@render input(
					'whatsappNumber',
					'WhatsApp number',
					data.profile.whatsappNumber,
					'Indian mobile number. Your WhatsApp buttons only show once this is set.',
					{ type: 'tel', autocomplete: 'tel', placeholder: '+91 98765 43210' }
				)}
				{@render input('upiId', 'UPI ID', data.profile.upiId, 'Where UPI payments go.', {
					autocapitalize: 'none',
					spellcheck: 'false',
					placeholder: 'name@okaxis'
				})}
			</Card>

			<Card class="flex flex-col gap-4 p-5">
				<h2 class="font-display text-lg font-semibold tracking-tight">Social links</h2>
				{#each [['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['youtube', 'YouTube']] as [platform, label] (platform)}
					{@render input(platform, label, social(platform), 'Full link, starting with https://', {
						type: 'url',
						placeholder: `https://www.${platform}.com/…`
					})}
				{/each}
			</Card>

			<div class="flex items-center gap-4">
				<Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save'}</Button>
				<p role="status" class="text-sm text-muted">{form?.saved && !saving ? 'Saved.' : ''}</p>
			</div>
		</form>
	</main>
</div>
