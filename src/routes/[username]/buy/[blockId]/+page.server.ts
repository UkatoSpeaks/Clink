import { db } from '#lib/server/db/index.ts';
import { blocks, orders, profiles } from '#lib/server/db/schema.ts';
import { authUsers } from 'drizzle-orm/supabase';
import { sendEmail } from '#lib/server/email.ts';
import { textField } from '#lib/server/form.ts';
import { allow, visitorKey } from '#lib/server/rate-limit.ts';
import { canCheckout, orderCode, orderFieldsSchema } from '#lib/utils/checkout.ts';
import { formatPrice } from '#lib/utils/price.ts';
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
				.select({ profile: profiles, product: blocks, email: authUsers.email })
				.from(blocks)
				.innerJoin(profiles, eq(profiles.id, blocks.profileId))
				.innerJoin(authUsers, eq(authUsers.id, profiles.userId))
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
	default: async ({ params, request, getClientAddress, url }) => {
		const { profile, product, email } = await findProduct(params.username, params.blockId);
		const form = await request.formData();
		const values = Object.fromEntries(
			['buyerName', 'buyerPhone', 'note'].map((name) => [name, textField(form, name)])
		);
		const fields = orderFieldsSchema.safeParse(values);
		if (!fields.success) {
			const issue = fields.error.issues[0];
			return fail(400, {
				field: String(issue.path[0]),
				error: issue.message,
				values
			});
		}
		// Stops scripts from filling a creator's list with fake pending orders.
		if (!(await allow(visitorKey('checkout', getClientAddress()), 5, 10 * 60))) {
			return fail(429, {
				field: 'form',
				error: 'Too many orders from this connection. Try again in a few minutes.',
				values
			});
		}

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

		if (email) {
			const code = orderCode(order.id);
			const { buyerName, buyerPhone, note } = fields.data;
			await sendEmail({
				to: email,
				subject: `New order ${code}: ${product.title} for ${formatPrice(product.price!, profile.currency)}`,
				text: [
					`${buyerName} (${buyerPhone}) ordered ${product.title}.`,
					note && `Note: ${note}`,
					'',
					`When the payment with note "Clink order ${code}" shows up in your bank app, mark it paid:`,
					`${url.origin}/dashboard/orders`
				]
					.filter((line) => line !== null)
					.join('\n')
			});
		}
		redirect(303, `/${profile.username}/order/${order.id}`);
	}
};
