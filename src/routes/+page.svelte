<script lang="ts">
	import { resolve } from '$app/paths';
	import AnalyticsVisual from '#lib/components/marketing/AnalyticsVisual.svelte';
	import CheckoutVisual from '#lib/components/marketing/CheckoutVisual.svelte';
	import ClaimForm from '#lib/components/marketing/ClaimForm.svelte';
	import Faq from '#lib/components/marketing/Faq.svelte';
	import FeatureRow from '#lib/components/marketing/FeatureRow.svelte';
	import OrdersVisual from '#lib/components/marketing/OrdersVisual.svelte';
	import PricingCard from '#lib/components/marketing/PricingCard.svelte';
	import Showcase from '#lib/components/marketing/Showcase.svelte';
	import SiteFooter from '#lib/components/marketing/SiteFooter.svelte';
	import SiteHeader from '#lib/components/marketing/SiteHeader.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Pill from '#lib/components/ui/Pill.svelte';
	import { onMount } from 'svelte';

	const navLinks = [
		{ label: 'Product', hash: '#product' },
		{ label: 'Payments', hash: '#payments' },
		{ label: 'Analytics', hash: '#analytics' },
		{ label: 'Pricing', hash: '#pricing' }
	] as const;

	const integrations = ['Instagram', 'TikTok', 'YouTube', 'WhatsApp', 'Stripe', 'PayPal', 'UPI'];

	const reasons = [
		{
			title: 'Set up in minutes',
			text: 'Pick a name, add a product, paste the link in your bio. There is no theme to configure first.'
		},
		{
			title: 'Fast on every phone',
			text: 'Your page is light, so it opens quickly on an old phone and a slow connection.'
		},
		{
			title: 'Local where it matters',
			text: 'Followers pay the way they already do: card, PayPal or UPI, or they order in a WhatsApp chat.'
		}
	];

	const faqs = [
		{
			question: 'Do I need a website to use Clink?',
			answer:
				'No. Your Clink page is the storefront. Put clink.to/yourname in your bio and followers can browse, pay or message you from there.'
		},
		{
			question: 'Which payment methods can my followers use?',
			answer:
				'Cards and Apple Pay through Stripe, PayPal, and UPI in India. You connect the accounts you want to be paid into.'
		},
		{
			question: 'How does WhatsApp ordering work?',
			answer:
				'A follower taps the green button and WhatsApp opens with a message to you already written. They press send, and you confirm the order in the chat.'
		},
		{
			question: 'Can I move over from Linktree?',
			answer:
				'Yes. Add your existing links as link blocks, put your products above them, then swap the link in your bio.'
		}
	];

	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		let cleanup: (() => void) | undefined;
		let destroyed = false;
		void import('#lib/animations/reveal-on-scroll.ts').then(({ revealOnScroll }) => {
			if (!destroyed) cleanup = revealOnScroll();
		});
		return () => {
			destroyed = true;
			cleanup?.();
		};
	});
</script>

<svelte:head>
	<title>Clink: turn your bio link into a storefront</title>
	<meta
		name="description"
		content="Clink turns one link into a storefront. Followers browse, pay, or message you to order, in two taps. Works with Stripe, PayPal, UPI and WhatsApp."
	/>
</svelte:head>

<SiteHeader links={[...navLinks]} />

<main>
	<div class="mx-auto max-w-[1200px] px-5 sm:px-8">
		<section class="pt-14 pb-12 sm:pt-20 sm:pb-16">
			<p
				class="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface py-1 pr-4 pl-1 text-sm"
			>
				<Pill variant="accent">New</Pill>
				Now with WhatsApp ordering and global checkout
			</p>
			<h1 class="mt-7 headline text-[clamp(3.25rem,8vw,6rem)]">
				Your bio link should <em>sell</em>, not just list.
			</h1>
			<div class="mt-9 grid items-end gap-8 lg:grid-cols-2 lg:gap-16">
				<p class="max-w-[52ch] text-lg leading-relaxed text-secondary">
					Clink turns one link into a storefront. Followers browse, pay, or message you to order, in
					two taps. Works with Stripe, PayPal, UPI and WhatsApp.
				</p>
				<ClaimForm />
			</div>
		</section>

		<section id="product" class="scroll-mt-24" aria-label="Product">
			<Showcase />
		</section>

		<section
			class="mt-16 flex flex-col gap-5 border-y border-line py-8 lg:flex-row lg:items-center lg:justify-between"
			data-reveal
		>
			<h2 class="text-sm text-muted">Works with the apps you already use</h2>
			<ul
				class="flex flex-wrap gap-x-8 gap-y-3 font-display text-xl font-semibold tracking-tight text-muted"
			>
				{#each integrations as integration (integration)}<li>{integration}</li>{/each}
			</ul>
		</section>

		<div class="space-y-24 py-24 lg:space-y-32 lg:py-32">
			<FeatureRow
				id="payments"
				label="01 · Checkout"
				title="Get paid without building a store."
				tint="bg-panel"
			>
				Add a product, set a price, and share the link. Followers check out in their own currency
				with the payment method they already trust.
				{#snippet visual()}<CheckoutVisual />{/snippet}
			</FeatureRow>
			<FeatureRow
				id="orders"
				label="02 · Orders"
				title="Orders arrive already written."
				tint="bg-whatsapp-soft"
				reverse
			>
				Your customer taps once and WhatsApp opens with the item, the price and your name filled in.
				You reply, agree the details, and close the sale.
				{#snippet visual()}<OrdersVisual />{/snippet}
			</FeatureRow>
			<FeatureRow
				id="analytics"
				label="03 · Analytics"
				title="Know which post made the sale."
				tint="bg-accent-soft"
			>
				See orders and revenue next to the post that brought them in, so you know what to make more
				of.
				{#snippet visual()}<AnalyticsVisual />{/snippet}
			</FeatureRow>
		</div>
	</div>

	<section class="bg-ink text-canvas" data-dark>
		<div class="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 lg:py-32">
			<h2 class="headline text-[clamp(3rem,7.4vw,5.5rem)]" data-reveal>
				Two taps from post to <em>paid.</em>
			</h2>
			<div class="mt-16 grid gap-10 md:grid-cols-3" data-reveal>
				{#each reasons as { title, text } (title)}
					<div class="border-t border-secondary pt-6">
						<h3 class="font-display text-xl font-semibold tracking-tight">{title}</h3>
						<p class="mt-3 leading-relaxed text-muted-on-dark">{text}</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<div class="mx-auto max-w-[1200px] px-5 sm:px-8">
		<section id="pricing" class="scroll-mt-16 py-24 lg:py-32">
			<h2 class="max-w-[14ch] headline text-5xl sm:text-6xl" data-reveal>
				Free to start. Fair when you grow.
			</h2>
			<div class="mt-12 grid gap-4 md:grid-cols-2" data-reveal>
				<PricingCard
					name="Free"
					price="$0"
					description="Everything you need to make the first sale."
					features={[
						'Your page at clink.to/yourname',
						'Product, link and WhatsApp blocks',
						'Stripe, PayPal and UPI checkout',
						'Page views and orders'
					]}
					cta="Start for free"
				/>
				<PricingCard
					name="Pro"
					price="$6"
					period="/month"
					description="For when selling becomes a habit."
					features={[
						'Everything in Free',
						'Revenue by post',
						'Your own domain',
						'No Clink badge on your page'
					]}
					cta="Start with Pro"
					popular
				/>
			</div>
			<p class="mt-5 text-sm text-muted">Prices adjust by country.</p>
		</section>

		<section class="grid gap-10 pb-24 lg:grid-cols-12 lg:gap-16 lg:pb-32">
			<h2 class="headline text-5xl lg:col-span-4" data-reveal>Questions, answered.</h2>
			<div class="lg:col-span-8" data-reveal><Faq items={faqs} /></div>
		</section>

		<section
			class="mb-24 rounded-panel border border-line bg-surface px-6 py-20 text-center sm:py-28"
			data-reveal
		>
			<h2 class="headline text-[clamp(2.75rem,7vw,5rem)]">
				Turn followers into <em>customers.</em>
			</h2>
			<Button href={resolve('/login')} class="mt-9 min-h-13 px-7">Start for free</Button>
		</section>
	</div>
</main>

<SiteFooter links={[...navLinks]} />
