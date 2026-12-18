import { z } from 'zod';
import { optionalText, optionalUrl } from './block-fields.ts';
import { indianMobile } from './whatsapp.ts';

export const socialPlatforms = ['instagram', 'tiktok', 'youtube'] as const;

/** The editable fields of a profile, as typed into the dashboard settings form. */
export const profileFieldsSchema = z.object({
	displayName: optionalText(60),
	bio: optionalText(160),
	whatsappNumber: z
		.string()
		.trim()
		.transform((value, ctx) => {
			if (!value) return null;
			const mobile = indianMobile(value);
			if (mobile) return `+91${mobile}`;
			ctx.addIssue({ code: 'custom', message: 'Enter a 10-digit Indian mobile number.' });
			return z.NEVER;
		}),
	upiId: z
		.string()
		.trim()
		.toLowerCase()
		.transform((value) => value || null)
		.pipe(
			z
				.string()
				.regex(/^[a-z0-9._-]{2,256}@[a-z][a-z0-9]{1,63}$/, 'Enter a UPI ID like name@okaxis.')
				.nullable()
		),
	socials: z
		.object(Object.fromEntries(socialPlatforms.map((platform) => [platform, optionalUrl])))
		.transform((urls) =>
			socialPlatforms.flatMap((platform) =>
				urls[platform] ? [{ platform, url: urls[platform] }] : []
			)
		)
});
