<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<!-- Passes the name on to the login page, which will use it once sign-up exists. -->
<form action={resolve('/login')} class="flex w-full flex-col gap-2 sm:flex-row">
	<label
		class="flex min-h-14 min-w-0 flex-1 items-center border-2 border-thermal bg-paper px-4 font-mono text-[15px] text-thermal focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-stamp"
	>
		<span class="sr-only">Your Clink username</span>
		<span aria-hidden="true" class="text-faded">clink.to/</span>
		<input
			name="username"
			required
			placeholder="yourname"
			autocomplete="off"
			autocapitalize="none"
			spellcheck="false"
			class="min-w-0 flex-1 bg-transparent caret-stamp outline-none placeholder:text-faded"
		/>
	</label>
	<button
		type="submit"
		class="min-h-14 bg-stamp px-6 font-grotesk text-[15px] font-bold tracking-wide text-paper uppercase transition-[background-color,transform] duration-150 hover:bg-stamp-deep active:scale-[0.98]"
	>
		Claim your link
	</button>
</form>
