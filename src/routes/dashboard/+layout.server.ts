import { findProfileByUserId, requireUserId } from '#lib/server/auth.ts';
import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

// Guards page rendering only: form actions and API routes must check auth themselves.
export const load: LayoutServerLoad = async ({ locals }) => {
	const userId = await requireUserId(locals);
	const profile = await findProfileByUserId(userId);
	if (!profile) redirect(303, '/onboarding');
	return { profile };
};
