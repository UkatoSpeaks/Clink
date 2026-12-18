<script lang="ts">
	import { resolve } from '$app/paths';
	import Logo from '#lib/components/ui/Logo.svelte';
	import type { Block, Profile } from '#lib/types/index.ts';
	import { layoutBlocks } from '#lib/utils/bio-layout.ts';
	import { canCheckout } from '#lib/utils/checkout.ts';
	import LinkRow from './LinkRow.svelte';
	import ProductCard from './ProductCard.svelte';
	import SocialIcon from './SocialIcon.svelte';
	import WhatsAppButton from './WhatsAppButton.svelte';

	type Props = {
		profile: Pick<
			Profile,
			'username' | 'displayName' | 'bio' | 'whatsappNumber' | 'upiId' | 'currency' | 'socials'
		>;
		blocks: Block[];
		/** Sends taps through the click counter. Only the real public page counts clicks. */
		trackClicks?: boolean;
	};

	let { profile, blocks, trackClicks = false }: Props = $props();

	const href = (block: Block, direct: string | null) =>
		trackClicks && direct ? resolve('/api/track/[blockId]', { blockId: block.id }) : direct;

	const name = $derived(profile.displayName ?? profile.username);
	const initials = $derived(
		name
			.split(/\s+/)
			.slice(0, 2)
			.map((word) => word.charAt(0).toUpperCase())
			.join('')
	);
	const platformNames = { instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube' };
</script>

<div class="px-5 pt-10 pb-8">
	<header class="flex flex-col items-center text-center">
		<div
			aria-hidden="true"
			class="grid size-18 place-items-center rounded-full bg-ink font-display text-2xl font-semibold text-canvas"
		>
			{initials}
		</div>
		<h1 class="mt-4 font-display text-2xl leading-tight font-semibold tracking-tight">{name}</h1>
		{#if profile.bio}<p class="mt-1 text-[15px] text-secondary">{profile.bio}</p>{/if}
		{#if profile.socials.length}
			<ul class="mt-4 flex gap-2">
				{#each profile.socials as { platform, url } (platform)}
					<li>
						<a
							href={url}
							rel="external"
							aria-label="{name} on {platformNames[platform]}"
							class="grid size-11 place-items-center rounded-full border border-line bg-surface transition-colors hover:border-muted"
						>
							<SocialIcon name={platform} class="size-4.5" />
						</a>
					</li>
				{/each}
			</ul>
		{/if}
	</header>

	<!-- shortcut: upi_pay and text blocks are not designed yet and are skipped, add them here. -->
	<div class="mt-6 grid grid-cols-2 gap-3">
		{#each layoutBlocks(blocks) as { block, layout } (block.id)}
			<div class={['min-w-0', layout !== 'grid' && 'col-span-2']}>
				{#if layout !== 'full'}
					<ProductCard
						product={block}
						currency={profile.currency}
						{layout}
						href={href(
							block,
							canCheckout(profile, block)
								? resolve('/[username]/buy/[blockId]', {
										username: profile.username,
										blockId: block.id
									})
								: block.url
						)}
						badge={block.isBestseller ? 'Bestseller' : undefined}
					/>
				{:else if block.type === 'whatsapp' && profile.whatsappNumber}
					<WhatsAppButton
						number={profile.whatsappNumber}
						message={block.description ?? ''}
						label={block.title ?? 'Ask on WhatsApp'}
						href={trackClicks ? href(block, profile.whatsappNumber) : undefined}
					/>
				{:else if block.type === 'link' && block.url}
					<LinkRow title={block.title} url={href(block, block.url)} />
				{/if}
			</div>
		{/each}
	</div>

	<footer class="mt-8 text-center">
		<a
			href={resolve('/')}
			class="inline-flex min-h-11 items-center gap-1 px-3 text-[13px] text-muted hover:text-ink"
		>
			Made with <Logo class="text-[15px] text-ink" />
		</a>
	</footer>
</div>
