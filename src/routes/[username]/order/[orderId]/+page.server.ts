import { db } from '#lib/server/db/index.ts';
import { orders, profiles } from '#lib/server/db/schema.ts';
import { error } from '@sveltejs/kit';
import { and, eq } from 'drizzle-orm';
import { z } from 'zod';
import type { PageServerLoad } from './$types';

export const csr = false;

// The order id is a random uuid, so only the buyer who placed the order has this link.
export const load: PageServerLoad = async ({ params }) => {
	const id = z.uuid().safeParse(params.orderId).data;
	const [row] = id
		? await db
				.select({
					order: orders,
					username: profiles.username,
					displayName: profiles.displayName,
					upiId: profiles.upiId,
					whatsappNumber: profiles.whatsappNumber
				})
				.from(orders)
				.innerJoin(profiles, eq(profiles.id, orders.profileId))
				.where(and(eq(orders.id, id), eq(profiles.username, params.username.toLowerCase())))
		: [];
	if (!row) error(404, 'This order does not exist');

	const { order, username, displayName, upiId, whatsappNumber } = row;
	return { order, name: displayName ?? username, upiId, whatsappNumber };
};
