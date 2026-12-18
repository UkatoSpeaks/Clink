import { getUserId } from '#lib/server/auth.ts';
import { textField } from '#lib/server/form.ts';
import { usernameSchema } from '#lib/utils/username.ts';
import { fail, redirect } from '@sveltejs/kit';
import { z } from 'zod';
import type { Cookies } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

// Prefills the name picked on the home page, if sign-in finishes in this browser.
function rememberUsername(url: URL, cookies: Cookies) {
	const username = usernameSchema.safeParse(url.searchParams.get('username') ?? '');
	if (username.success) {
		cookies.set('claim_username', username.data, { path: '/', maxAge: 60 * 60 });
	}
}

export const load: PageServerLoad = async ({ locals, url }) => {
	if (await getUserId(locals)) redirect(303, '/dashboard');
	return { linkExpired: url.searchParams.get('error') === 'link' };
};

export const actions: Actions = {
	email: async ({ request, locals, url, cookies }) => {
		const form = await request.formData();
		const email = z.email().safeParse(textField(form, 'email'));
		if (!email.success) return fail(400, { error: 'Enter a valid email address.' });

		const { error } = await locals.supabase.auth.signInWithOtp({
			email: email.data,
			options: { emailRedirectTo: `${url.origin}/auth/confirm` }
		});
		if (error) {
			const tooMany = error.status === 429;
			return fail(tooMany ? 429 : 500, {
				error: tooMany
					? 'Too many emails sent. Wait a few minutes and try again.'
					: 'We could not send the email. Try again in a moment.'
			});
		}

		rememberUsername(url, cookies);
		return { sentTo: email.data };
	},

	google: async ({ locals, url, cookies }) => {
		const { data, error } = await locals.supabase.auth.signInWithOAuth({
			provider: 'google',
			options: { redirectTo: `${url.origin}/auth/confirm` }
		});
		if (error) return fail(500, { error: 'Google sign-in is unavailable. Try email instead.' });
		rememberUsername(url, cookies);
		redirect(303, data.url);
	}
};
