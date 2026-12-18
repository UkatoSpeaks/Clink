import { z } from 'zod';

export const optionalText = (max: number) =>
	z
		.string()
		.trim()
		.max(max, `Keep it under ${max} characters.`)
		.transform((value) => value || null);

export const optionalUrl = z
	.string()
	.trim()
	.transform((value) => value || null)
	.pipe(
		z.url({ protocol: /^https?$/, error: 'Use a full link starting with https://' }).nullable()
	);

/** The editable fields of a block, as typed into the dashboard form. */
export const blockFieldsSchema = z.object({
	title: z.string().trim().min(1, 'Add a title.').max(100, 'Keep the title under 100 characters.'),
	description: optionalText(500),
	url: optionalUrl,
	imageUrl: optionalUrl,
	// Typed in major units (499.50), stored in minor units (49950) like `blocks.price`.
	price: z
		.string()
		.trim()
		.transform((value, ctx) => {
			const amount = value.replaceAll(',', '');
			if (!amount) return null;
			if (!/^\d{1,7}(\.\d{1,2})?$/.test(amount) || Number(amount) === 0) {
				ctx.addIssue({ code: 'custom', message: 'Enter a price like 499 or 499.50.' });
				return z.NEVER;
			}
			return Math.round(Number(amount) * 100);
		})
});
