<script lang="ts">
	import { resolve } from '$app/paths';
	import Button from '#lib/components/ui/Button.svelte';
</script>

<!-- Passes the name on to the login page, which will use it once sign-up exists. -->
<form action={resolve('/login')} class="flex w-full flex-col gap-2 sm:flex-row">
	<label
		class="flex min-h-13 min-w-0 flex-1 items-center rounded-full border border-line bg-surface px-5 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent"
	>
		<span class="sr-only">Your Clink username</span>
		<span aria-hidden="true">clink.to/</span>
		<input
			name="username"
			required
			placeholder="yourname"
			autocomplete="off"
			autocapitalize="none"
			spellcheck="false"
			class="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted"
		/>
	</label>
	<Button type="submit" class="min-h-13 px-6">Claim your link</Button>
</form>
