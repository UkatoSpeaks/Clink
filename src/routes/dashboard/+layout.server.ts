import { findProfileByUserId, requireUserId } from '#lib/server/auth.ts';
import { db } from '#lib/server/db/index.ts';
import { orders } from '#lib/server/db/schema.ts';
import { redirect } from '@sveltejs/kit';
import { and, count, eq } from 'drizzle-orm';
import type { LayoutServerLoad } from './$types';

// Guards page rendering only: form actions and API routes must check auth themselves.
export const load: LayoutServerLoad = async ({ locals }) => {
	const userId = await requireUserId(locals);
	const profile = await findProfileByUserId(userId);
	if (!profile) redirect(303, '/onboarding');
	const [{ pendingOrders }] = await db
		.select({ pendingOrders: count() })
		.from(orders)
		.where(and(eq(orders.profileId, profile.id), eq(orders.status, 'pending')));
	return { profile, pendingOrders };
};
