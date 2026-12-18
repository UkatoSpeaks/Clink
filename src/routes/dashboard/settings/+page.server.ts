import { findProfileByUserId, requireUserId } from '#lib/server/auth.ts';
import { db } from '#lib/server/db/index.ts';
import { profiles } from '#lib/server/db/schema.ts';
import { textField } from '#lib/server/form.ts';
import { profileFieldsSchema, socialPlatforms } from '#lib/utils/profile-fields.ts';
import { error, fail } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, locals }) => {
		// The layout's auth check doesn't run for form actions.
		const profile = await findProfileByUserId(await requireUserId(locals));
		if (!profile) error(403, 'Claim your link first');

		const form = await request.formData();
		const fields = profileFieldsSchema.safeParse({
			displayName: textField(form, 'displayName'),
			bio: textField(form, 'bio'),
			whatsappNumber: textField(form, 'whatsappNumber'),
			upiId: textField(form, 'upiId'),
			socials: Object.fromEntries(socialPlatforms.map((name) => [name, textField(form, name)]))
		});
		if (!fields.success) {
			const issue = fields.error.issues[0];
			return fail(400, { field: String(issue.path.at(-1)), error: issue.message });
		}

		await db.update(profiles).set(fields.data).where(eq(profiles.id, profile.id));
		return { saved: true };
	}
};
