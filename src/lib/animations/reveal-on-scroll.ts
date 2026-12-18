import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Fades up every `[data-reveal]` element still below the fold. Returns a cleanup function. */
export function revealOnScroll(): () => void {
	gsap.registerPlugin(ScrollTrigger);

	const context = gsap.context(() => {
		for (const element of document.querySelectorAll('[data-reveal]')) {
			// Hiding something already on screen would make it flash.
			if (element.getBoundingClientRect().top < window.innerHeight) continue;
			gsap.from(element, {
				opacity: 0,
				y: 24,
				duration: 0.7,
				ease: 'power2.out',
				scrollTrigger: { trigger: element, start: 'top 88%', once: true }
			});
		}
	});
	return () => context.revert();
}
