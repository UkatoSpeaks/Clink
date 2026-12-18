<script lang="ts">
	import { buildWhatsAppLink } from '#lib/utils/whatsapp.ts';
	import SocialIcon from './SocialIcon.svelte';

	type Props = { number: string; message: string; label: string };

	let { number, message, label }: Props = $props();
</script>

<a
	href={buildWhatsAppLink(number, message)}
	rel="external"
	class="flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp px-5 text-[15px] font-medium text-surface transition-colors hover:bg-[#116633]"
>
	<SocialIcon name="whatsapp" />
	{label}
</a>
