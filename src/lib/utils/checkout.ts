import type { Block, Profile } from '#lib/types/index.ts';
import { z } from 'zod';
import { optionalText } from './block-fields.ts';
import { indianMobile } from './whatsapp.ts';

/** Whether a product's Buy button opens Clink's UPI checkout, rather than the product's own link. */
export function canCheckout(
	profile: Pick<Profile, 'upiId' | 'currency'>,
	block: Pick<Block, 'type' | 'price'>
): boolean {
	// UPI only moves rupees.
	return block.type === 'product' && !!block.price && !!profile.upiId && profile.currency === 'INR';
}

/** The short code buyers put in the UPI note and creators look for in their bank app. */
export const orderCode = (orderId: string) => orderId.slice(0, 8).toUpperCase();

/** What the buyer types at checkout. */
export const orderFieldsSchema = z.object({
	buyerName: z
		.string()
		.trim()
		.min(1, 'Add your name.')
		.max(60, 'Keep your name under 60 characters.'),
	buyerPhone: z
		.string()
		.trim()
		.transform((value, ctx) => {
			const mobile = indianMobile(value);
			if (mobile) return `+91${mobile}`;
			ctx.addIssue({ code: 'custom', message: 'Enter a 10-digit Indian mobile number.' });
			return z.NEVER;
		}),
	note: optionalText(200)
});
