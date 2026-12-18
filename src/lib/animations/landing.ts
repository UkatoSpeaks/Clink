import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Landing page motion. Everything starts visible in the markup; these tweens only
 * animate *from* an offset, so the page reads fine before JS or with reduced motion.
 * Returns a cleanup function.
 */
export function animateLanding(root: HTMLElement) {
	gsap.registerPlugin(ScrollTrigger);
	const mm = gsap.matchMedia(root);

	mm.add('(prefers-reduced-motion: no-preference)', () => {
		const q = gsap.utils.selector(root);
		const ease = 'expo.out';

		// Hero: copy rises in, the receipt prints line by line, then the stamp thumps down.
		gsap
			.timeline({ defaults: { ease } })
			.from(q('[data-m="hero-copy"] > *'), { y: 36, opacity: 0, duration: 1, stagger: 0.09 })
			.fromTo(
				q('.receipt > div'),
				{ clipPath: 'inset(0 0 100% 0)' },
				{ clipPath: 'inset(0 0 0% 0)', duration: 1.4, ease: 'steps(16)' },
				0.25
			)
			.from(q('.receipt'), { y: -24, duration: 1.4, ease: 'power2.out' }, 0.25)
			.fromTo(
				q('.stamp'),
				{ opacity: 0, scale: 1.9, rotation: -16 },
				{ opacity: 1, scale: 1, rotation: -9, duration: 0.4, ease: 'back.out(2.2)' },
				'>-0.05'
			)
			// The thump: the receipt jolts once under the stamp.
			.to(
				q('.receipt'),
				{ y: 4, duration: 0.08, yoyo: true, repeat: 1, ease: 'power1.inOut' },
				'<0.12'
			);

		// Three steps: word slides in, the dotted leader draws across, the text follows.
		q('[data-m="step"]').forEach((step) => {
			gsap
				.timeline({ defaults: { ease }, scrollTrigger: { trigger: step, start: 'top 82%' } })
				.from(step.querySelector('.receipt-display'), { x: -48, opacity: 0, duration: 0.9 })
				.from(
					step.querySelector('.leader'),
					{ scaleX: 0, transformOrigin: 'left', duration: 0.9 },
					0.1
				)
				.from(step.querySelector('p'), { y: 16, opacity: 0, duration: 0.8 }, 0.3);
		});

		// The editor settles into place as it arrives.
		gsap.from(q('[data-m="showcase"]'), {
			y: 80,
			scale: 0.94,
			opacity: 0,
			duration: 1.2,
			ease,
			scrollTrigger: { trigger: q('[data-m="showcase"]')[0], start: 'top 88%' }
		});

		// Feature visuals slide in from their own side.
		q('[data-m="feature"]').forEach((visual, i) => {
			gsap.from(visual, {
				x: i % 2 ? -60 : 60,
				opacity: 0,
				duration: 1.1,
				ease,
				scrollTrigger: { trigger: visual, start: 'top 85%' }
			});
		});

		// Pricing slips feed out like receipts, and the totals ring up.
		const slips = q('[data-m="slip"]');
		const totals = q('[data-m="total"]');
		gsap
			.timeline({ scrollTrigger: { trigger: slips[0], start: 'top 80%' } })
			.fromTo(
				slips,
				{ clipPath: 'inset(0 0 100% 0)' },
				{ clipPath: 'inset(0 0 0% 0)', duration: 1.1, ease: 'steps(12)', stagger: 0.2 }
			)
			.from(
				totals,
				{
					textContent: 0,
					duration: 1,
					ease: 'power2.out',
					snap: { textContent: 0.01 },
					onUpdate() {
						for (const el of totals) {
							el.textContent = Number(el.textContent).toFixed(2);
						}
					}
				},
				0.5
			);

		// Close: the headline rises, line by line.
		gsap.from(q('[data-m="close"] > *'), {
			y: 48,
			opacity: 0,
			duration: 1,
			ease,
			stagger: 0.1,
			scrollTrigger: { trigger: q('[data-m="close"]')[0], start: 'top 75%' }
		});
	});

	return () => mm.revert();
}
