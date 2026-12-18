import type { EmailOtpType } from '@supabase/supabase-js';
import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

const otpTypes: EmailOtpType[] = ['email', 'magiclink', 'signup'];

/** The link in the login email lands here. */
export const GET: RequestHandler = async ({ url, locals }) => {
	const code = url.searchParams.get('code');
	const tokenHash = url.searchParams.get('token_hash');
	const type = url.searchParams.get('type');

	// Supabase's default email: only works in the browser that asked for the link.
	if (code) {
		const { error } = await locals.supabase.auth.exchangeCodeForSession(code);
		if (!error) redirect(303, '/dashboard');
	}
	// A custom template linking here with {{ .TokenHash }} works in any browser, but needs custom SMTP.
	if (tokenHash && type && otpTypes.includes(type)) {
		const { error } = await locals.supabase.auth.verifyOtp({ token_hash: tokenHash, type });
		if (!error) redirect(303, '/dashboard');
	}
	redirect(303, '/login?error=link');
};
