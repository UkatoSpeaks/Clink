import { db } from '#lib/server/db/index.ts';
import { blocks, profiles } from '#lib/server/db/schema.ts';
import { isBot, recordEvent } from '#lib/server/events.ts';
import { allow, visitorKey } from '#lib/server/rate-limit.ts';
import { canCheckout } from '#lib/utils/checkout.ts';
import { buildWhatsAppLink } from '#lib/utils/whatsapp.ts';
import { error } from '@sveltejs/kit';
import { and, eq } from 'drizzle-orm';
import { z } from 'zod';
import type { RequestHandler } from './$types';

// The public page ships no JavaScript, so its buttons link here: count the click, then redirect.
export const GET: RequestHandler = async ({ params, request, getClientAddress }) => {
	const blockId = z.uuid().safeParse(params.blockId).data;
	const [row] = blockId
		? await db
				.select({ block: blocks, profile: profiles })
				.from(blocks)
				.innerJoin(profiles, eq(profiles.id, blocks.profileId))
				.where(and(eq(blocks.id, blockId), eq(blocks.isActive, true)))
		: [];
	if (!row) error(404, 'This link does not exist');

	const { block, profile } = row;
	// The destination comes from the database, never the request, so this can't be an open redirect.
	const target = canCheckout(profile, block)
		? `/${profile.username}/buy/${block.id}`
		: block.type === 'whatsapp'
			? profile.whatsappNumber && buildWhatsAppLink(profile.whatsappNumber, block.description ?? '')
			: block.url;
	if (!target) error(404, 'This link does not exist');

	if (!isBot(request) && (await allow(visitorKey('click', getClientAddress()), 60, 60 * 60))) {
		await recordEvent({ profileId: block.profileId, blockId: block.id, type: 'click' });
	}
	return new Response(null, {
		status: 302,
		headers: { location: target, 'cache-control': 'no-store' }
	});
};
