<script lang="ts">
	import { resolve } from '$app/paths';
	import AnalyticsVisual from '#lib/components/marketing/AnalyticsVisual.svelte';
	import CheckoutVisual from '#lib/components/marketing/CheckoutVisual.svelte';
	import ClaimForm from '#lib/components/marketing/ClaimForm.svelte';
	import Faq from '#lib/components/marketing/Faq.svelte';
	import OrdersVisual from '#lib/components/marketing/OrdersVisual.svelte';
	import SiteFooter from '#lib/components/marketing/SiteFooter.svelte';
	import SiteHeader from '#lib/components/marketing/SiteHeader.svelte';
	import Check from '@lucide/svelte/icons/check';
	import { onMount } from 'svelte';

	let root: HTMLElement;

	onMount(() => {
		let cleanup: (() => void) | undefined;
		let destroyed = false;
		// Loaded after first paint so GSAP never blocks the page.
		void import('#lib/animations/landing.ts').then(({ animateLanding }) => {
			if (!destroyed) cleanup = animateLanding(root);
		});
		return () => {
			destroyed = true;
			cleanup?.();
		};
	});

	const navLinks = [
		{ label: 'How it works', hash: '#how' },
		{ label: 'Selling', hash: '#selling' },
		{ label: 'Pricing', hash: '#pricing' },
		{ label: 'Questions', hash: '#faq' }
	] as const;

	const receiptItems = [
		{ name: 'Lightroom preset pack', price: '18.00' },
		{ name: 'Photo critique call', price: '40.00' }
	];

	const steps = [
		{
			word: 'Post',
			text: 'Share the reel, the thread or the video. clink.to/you sits in your bio.'
		},
		{ word: 'Tap', text: 'A follower opens your page and taps a product. No account, no app.' },
		{ word: 'Paid', text: 'Card, PayPal or UPI. Or WhatsApp opens with the order already written.' }
	];

	const features = [
		{
			id: 'checkout',
			title: 'Checkout in their currency',
			text: 'USD, EUR, GBP or INR, paid with Apple Pay, a card, PayPal or UPI. You connect the accounts you get paid into.'
		},
		{
			id: 'orders',
			title: 'Orders arrive already written',
			text: 'One tap opens WhatsApp with the item, the price and your name filled in. You reply, agree the details and close the sale.'
		},
		{
			id: 'analytics',
			title: 'See which post made the sale',
			text: 'Orders and revenue sit next to the post that brought them in, so you know what to make more of.'
		}
	] as const;

	const plans = [
		{
			name: 'Free',
			total: '0.00',
			items: [
				'Page at clink.to/you',
				'Product, link, WhatsApp',
				'Card, PayPal and UPI',
				'Page views and orders'
			],
			cta: 'Start for free'
		},
		{
			name: 'Pro',
			total: '6.00',
			items: ['Everything in Free', 'Revenue by post', 'Your own domain', 'No Clink badge'],
			cta: 'Start with Pro'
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
			question: 'What can I sell?',
			answer:
				'Digital files like presets and guides, physical things you ship, and calls or sessions people book. Each one is a product block with a price.'
		},
		{
			question: 'Can I move over from Linktree?',
			answer:
				'Yes. Add your existing links as link blocks, put your products above them, then swap the link in your bio.'
		}
	];
</script>

<svelte:head>
	<title>Clink: sell from your bio link</title>
	<meta
		name="description"
		content="Clink turns your bio link into a shop. Followers pay by card, PayPal or UPI, or order on WhatsApp, two taps from your post. Free to start."
	/>
	<meta property="og:title" content="Clink: sell from your bio link" />
	<meta
		property="og:description"
		content="Followers pay by card, PayPal or UPI, or order on WhatsApp, two taps from your post. Free to start."
	/>
	<meta name="theme-color" content="#e8e2d4" />
</svelte:head>

<div bind:this={root} class="landing bg-counter font-grotesk text-thermal">
	<SiteHeader links={[...navLinks]} />

	<main>
		<!-- Hero: the pitch, and a receipt printing out. -->
		<section
			class="mx-auto grid min-h-[calc(100svh-64px)] max-w-[1240px] items-center gap-14 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-10"
		>
			<div class="lg:col-span-7" data-m="hero-copy">
				<h1 class="receipt-display text-[clamp(4rem,10vw,6rem)]">
					Sell from your <span class="text-stamp">bio link.</span>
				</h1>
				<p class="mt-8 max-w-[44ch] text-lg leading-relaxed text-faded">
					Clink turns clink.to/you into a shop. Followers pay by card, PayPal or UPI, or send a
					WhatsApp order, two taps from your post.
				</p>
				<div class="mt-10 max-w-[540px]"><ClaimForm /></div>
				<p class="mt-4 font-mono text-sm text-faded">Free to start · Pro is $6 a month</p>
			</div>

			<div class="flex justify-center lg:col-span-5 lg:justify-end">
				<figure
					class="receipt relative w-full max-w-[400px]"
					aria-label="A Clink receipt: Maya Kerr sold a Lightroom preset pack for $18 and a photo critique call for $40, $58 paid by UPI."
				>
					<div class="bg-paper px-8 pt-9 pb-14 font-mono text-[14px] leading-relaxed receipt-torn">
						<p class="text-center receipt-display text-4xl normal-case">
							clink<span class="text-stamp">.</span>
						</p>
						<p class="mt-2 text-center text-faded">clink.to/maya · Maya Kerr</p>
						<div class="mt-5 flex justify-between border-y border-dashed border-thermal/40 py-2">
							<span>ORDER 0418</span><span>10:42</span>
						</div>
						<ul class="mt-4 space-y-2">
							{#each receiptItems as { name, price } (name)}
								<li class="flex items-baseline gap-2">
									<span>{name}</span><span class="leader"></span><span>{price}</span>
								</li>
							{/each}
						</ul>
						<div
							class="mt-4 flex items-baseline gap-2 border-t border-dashed border-thermal/40 pt-3"
						>
							<span>PAID BY</span><span class="leader"></span><span>UPI</span>
						</div>
						<div class="mt-2 flex items-baseline justify-between">
							<span class="font-grotesk text-sm font-bold tracking-wide">TOTAL USD</span>
							<span class="text-3xl font-semibold">$58.00</span>
						</div>
						<p class="mt-6 text-center tracking-[0.25em] text-faded">2 TAPS · 0 APPS</p>
					</div>
					<span class="stamp" aria-hidden="true">Paid</span>
				</figure>
			</div>
		</section>

		<!-- How it works: three lines on the receipt. -->
		<section id="how" class="scroll-mt-16 border-t-2 border-thermal bg-paper">
			<div class="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-32">
				<h2 class="max-w-[16ch] receipt-display text-[clamp(2.75rem,6vw,4.5rem)]">
					Post to paid in three lines.
				</h2>
				<ol class="mt-16 border-t border-dashed border-thermal/40">
					{#each steps as { word, text } (word)}
						<li
							data-m="step"
							class="flex flex-col gap-3 border-b border-dashed border-thermal/40 py-8 md:flex-row md:items-baseline md:gap-6"
						>
							<span class="receipt-display text-[clamp(3.5rem,8vw,6rem)]">
								{word}<span class="text-stamp">.</span>
							</span>
							<span class="hidden leader md:block"></span>
							<p class="max-w-[36ch] text-lg leading-relaxed text-faded">{text}</p>
						</li>
					{/each}
				</ol>
			</div>
		</section>

		<!-- The editor, at full size. -->
		<section class="bg-thermal text-paper" data-dark>
			<div class="mx-auto flex min-h-svh max-w-[1240px] flex-col justify-center px-5 py-24 sm:px-8">
				<div class="grid gap-6 lg:grid-cols-12 lg:items-end">
					<h2 class="receipt-display text-[clamp(2.75rem,6vw,4.5rem)] lg:col-span-7">
						One list is your <span class="text-stamp">whole shop.</span>
					</h2>
					<p class="max-w-[44ch] text-lg leading-relaxed text-paper/70 lg:col-span-5">
						Products, links and a WhatsApp button on one page. A follower goes from your post to paid
						in two taps, and the order lands with you.
					</p>
				</div>
				<div class="mt-14" data-m="showcase">
					<!-- 18s loop: post, tap, pay, paid. Source: scripts/demo-video (scene.html + shoot.mjs). -->
					<video
						class="w-full rounded-panel bg-ink"
						src="/demo.mp4"
						poster="/demo-poster.jpg"
						autoplay
						muted
						loop
						playsinline
						preload="metadata"
						aria-label="How Clink works: a follower sees Maya's post, opens clink.to/maya, buys a $18 preset pack with UPI, and Maya gets the order and a receipt."
					></video>
				</div>
			</div>
		</section>

		<!-- Selling: three line items, split by perforations. -->
		<section id="selling" class="scroll-mt-16">
			<div class="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-32">
				<h2 class="max-w-[18ch] receipt-display text-[clamp(2.75rem,6vw,4.5rem)]">
					Checkout, orders and the post that sold it.
				</h2>
				{#each features as { id, title, text }, i (id)}
					<article
						class="grid grid-cols-1 items-center gap-10 border-b-2 border-dashed border-thermal/40 py-16 last:border-b-0 lg:grid-cols-12 lg:gap-16"
					>
						<div class={['lg:col-span-5', i % 2 === 1 && 'lg:order-2']}>
							<h3 class="receipt-display text-[clamp(2rem,4vw,3rem)]">{title}</h3>
							<p class="mt-5 max-w-[42ch] text-lg leading-relaxed text-faded">{text}</p>
						</div>
						<div
							data-m="feature"
							class={[
								'flex min-w-0 justify-center lg:col-span-7',
								i % 2 === 1 ? 'lg:justify-start' : 'lg:justify-end'
							]}
						>
							{#if id === 'checkout'}<CheckoutVisual />
							{:else if id === 'orders'}<OrdersVisual />
							{:else}<AnalyticsVisual />{/if}
						</div>
					</article>
				{/each}
			</div>
		</section>

		<!-- Pricing: two printed slips. -->
		<section id="pricing" class="scroll-mt-16 border-t-2 border-thermal bg-paper">
			<div class="mx-auto grid max-w-[1240px] gap-14 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:py-32">
				<div class="lg:col-span-5">
					<h2 class="receipt-display text-[clamp(2.75rem,6vw,4.5rem)]">
						Free to start. <span class="text-stamp">$6</span> when you grow.
					</h2>
					<p class="mt-6 max-w-[36ch] text-lg leading-relaxed text-faded">
						Start on Free and move to Pro when you want your own domain. Prices adjust by country.
					</p>
				</div>
				<div class="grid gap-6 sm:grid-cols-2 lg:col-span-7">
					{#each plans as { name, total, items, cta } (name)}
						<div
							data-m="slip"
							class="flex flex-col bg-counter px-6 pt-7 pb-12 font-mono text-[13px] receipt-torn"
						>
							<h3 class="receipt-display text-5xl">{name}</h3>
							<ul class="mt-6 space-y-2.5 border-t border-dashed border-thermal/40 pt-5">
								{#each items as item (item)}
									<li class="flex items-baseline gap-2">
										<span>{item}</span><span class="leader"></span>
										<Check class="size-4 shrink-0 self-center text-stamp" aria-hidden="true" />
									</li>
								{/each}
							</ul>
							<div
								class="mt-auto flex items-baseline justify-between border-t border-dashed border-thermal/40 pt-5"
							>
								<span class="font-grotesk text-sm font-bold tracking-wide">TOTAL / MO</span>
								<span class="text-3xl font-semibold">$<span data-m="total">{total}</span></span>
							</div>
							<a
								href={resolve('/login')}
								class={[
									'mt-6 inline-flex min-h-12 items-center justify-center font-grotesk text-[15px] font-bold tracking-wide uppercase transition-colors',
									name === 'Pro'
										? 'bg-stamp text-paper hover:bg-stamp-deep'
										: 'border-2 border-thermal hover:bg-thermal hover:text-paper'
								]}
							>
								{cta}
							</a>
						</div>
					{/each}
				</div>
			</div>
		</section>

		<section id="faq" class="scroll-mt-16 border-t-2 border-thermal">
			<div
				class="mx-auto grid max-w-[1240px] gap-10 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:py-32"
			>
				<h2 class="receipt-display text-[clamp(2.75rem,6vw,4.5rem)] lg:col-span-4">
					Questions before you ring up.
				</h2>
				<div class="lg:col-span-8"><Faq items={faqs} /></div>
			</div>
		</section>

		<section class="bg-stamp text-paper" data-dark>
			<div
				data-m="close"
				class="mx-auto flex min-h-[70svh] max-w-[1240px] flex-col justify-center px-5 py-24 sm:px-8"
			>
				<h2 class="receipt-display text-[clamp(3.5rem,11vw,6rem)]">
					Claim clink.to/<wbr />yourname
				</h2>
				<p class="mt-6 max-w-[44ch] text-lg leading-relaxed text-paper/85">
					Pick a name, add your first product, and paste the link in your bio tonight.
				</p>
				<div class="close-form mt-10 max-w-[560px]"><ClaimForm /></div>
			</div>
		</section>
	</main>

	<SiteFooter links={[...navLinks]} />
</div>

<style>
	.landing :global(::selection) {
		background: var(--color-stamp);
		color: var(--color-paper);
	}

	.receipt {
		filter: drop-shadow(0 22px 28px rgb(28 27 25 / 0.18));
	}

	.stamp {
		position: absolute;
		right: 1.5rem;
		bottom: 1.6rem;
		padding: 0.15em 0.4em;
		border: 4px solid var(--color-stamp);
		border-radius: 6px;
		color: var(--color-stamp);
		font-family: var(--font-grotesk);
		font-stretch: 75%;
		font-weight: 1000;
		font-size: 3.25rem;
		line-height: 1;
		text-transform: uppercase;
		transform: rotate(-9deg);
		mix-blend-mode: multiply;
	}

	/* On the red close, the button turns ink so it stays visible. */
	.close-form :global(button) {
		background: var(--color-thermal);
	}

	.close-form :global(button:hover) {
		background: #000;
	}
</style>
