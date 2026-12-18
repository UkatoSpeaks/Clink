import { findProfileByUserId, requireUserId } from '#lib/server/auth.ts';
import { db } from '#lib/server/db/index.ts';
import { orders } from '#lib/server/db/schema.ts';
import { textField } from '#lib/server/form.ts';
import { error, fail } from '@sveltejs/kit';
import { and, desc, eq } from 'drizzle-orm';
import { z } from 'zod';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent }) => {
	const { profile } = await parent();
	return {
		// shortcut: shows the latest 200 only, add paging when creators get more orders than that.
		orders: await db.query.orders.findMany({
			where: eq(orders.profileId, profile.id),
			orderBy: desc(orders.createdAt),
			limit: 200
		})
	};
};

export const actions: Actions = {
	status: async ({ request, locals }) => {
		// The layout's auth check doesn't run for form actions.
		const profile = await findProfileByUserId(await requireUserId(locals));
		if (!profile) error(403, 'Claim your link first');

		const form = await request.formData();
		const id = z.uuid().safeParse(textField(form, 'id')).data;
		const status = z
			.enum(['pending', 'paid', 'cancelled'])
			.safeParse(textField(form, 'status')).data;
		if (!id || !status) return fail(400, { error: 'Could not update that order.' });

		await db
			.update(orders)
			.set({ status, paidAt: status === 'paid' ? new Date() : null })
			.where(and(eq(orders.id, id), eq(orders.profileId, profile.id)));
	}
};
