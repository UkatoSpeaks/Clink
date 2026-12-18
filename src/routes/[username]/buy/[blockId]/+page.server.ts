import { db } from '#lib/server/db/index.ts';
import { blocks, orders, profiles } from '#lib/server/db/schema.ts';
import { textField } from '#lib/server/form.ts';
import { canCheckout, orderFieldsSchema } from '#lib/utils/checkout.ts';
import { error, fail, redirect } from '@sveltejs/kit';
import { and, eq } from 'drizzle-orm';
import { z } from 'zod';
import type { Actions, PageServerLoad } from './$types';

// Plain HTML forms, so checkout works on cheap phones and without JavaScript.
export const csr = false;

async function findProduct(username: string, blockId: string) {
	const id = z.uuid().safeParse(blockId).data;
	const [row] = id
		? await db
				.select({ profile: profiles, product: blocks })
				.from(blocks)
				.innerJoin(profiles, eq(profiles.id, blocks.profileId))
				.where(
					and(
						eq(blocks.id, id),
						eq(blocks.isActive, true),
						eq(profiles.username, username.toLowerCase())
					)
				)
		: [];
	if (!row || !canCheckout(row.profile, row.product)) error(404, 'This product is not for sale');
	return row;
}

export const load: PageServerLoad = async ({ params }) => {
	const { profile, product } = await findProduct(params.username, params.blockId);
	return {
		name: profile.displayName ?? profile.username,
		currency: profile.currency,
		product
	};
};

export const actions: Actions = {
	default: async ({ params, request }) => {
		const { profile, product } = await findProduct(params.username, params.blockId);
		const form = await request.formData();
		const fields = orderFieldsSchema.safeParse({
			buyerName: textField(form, 'buyerName'),
			buyerPhone: textField(form, 'buyerPhone'),
			note: textField(form, 'note')
		});
		if (!fields.success) {
			const issue = fields.error.issues[0];
			return fail(400, {
				field: String(issue.path[0]),
				error: issue.message,
				values: Object.fromEntries(
					['buyerName', 'buyerPhone', 'note'].map((name) => [name, textField(form, name)])
				)
			});
		}

		// shortcut: no rate limit, so a script could fill a creator's list with fake pending orders;
		// add per-IP limits if that happens.
		const [order] = await db
			.insert(orders)
			.values({
				...fields.data,
				profileId: profile.id,
				blockId: product.id,
				// Copied from the database, never the form, so buyers can't change the price.
				productTitle: product.title ?? 'Product',
				amount: product.price!,
				currency: profile.currency
			})
			.returning({ id: orders.id });
		redirect(303, `/${profile.username}/order/${order.id}`);
	}
};
