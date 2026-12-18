import { findProfileByUserId, requireUserId } from '#lib/server/auth.ts';
import { textField } from '#lib/server/form.ts';
import { db } from '#lib/server/db/index.ts';
import { profiles } from '#lib/server/db/schema.ts';
import { usernameSchema } from '#lib/utils/username.ts';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, cookies }) => {
	const userId = await requireUserId(locals);
	if (await findProfileByUserId(userId)) redirect(303, '/dashboard');
	return { suggested: cookies.get('claim_username') ?? '' };
};

export const actions: Actions = {
	default: async ({ request, locals, cookies }) => {
		const userId = await requireUserId(locals);
		const form = await request.formData();
		const raw = textField(form, 'username');
		const displayName = textField(form, 'displayName').slice(0, 60) || null;

		const username = usernameSchema.safeParse(raw);
		if (!username.success) {
			return fail(400, { username: raw, displayName, error: username.error.issues[0].message });
		}

		try {
			await db.insert(profiles).values({ userId, username: username.data, displayName });
		} catch (error) {
			const cause = (error as { cause?: { code?: string; constraint_name?: string } }).cause;
			if (cause?.code !== '23505') throw error;
			// A second submit after the first one already worked.
			if (cause.constraint_name === 'profiles_user_id_unique') redirect(303, '/dashboard');
			return fail(400, { username: raw, displayName, error: 'That name is taken. Try another.' });
		}

		cookies.delete('claim_username', { path: '/' });
		redirect(303, '/dashboard');
	}
};
