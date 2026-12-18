import { db } from '#lib/server/db/index.ts';
import { blocks, profiles } from '#lib/server/db/schema.ts';
import { isBot, recordEvent } from '#lib/server/events.ts';
import { allow, visitorKey } from '#lib/server/rate-limit.ts';
import { error } from '@sveltejs/kit';
import { and, asc, eq } from 'drizzle-orm';
import type { PageServerLoad } from './$types';

// Visitors are often on cheap phones: the page is plain HTML and CSS and ships no JavaScript.
export const csr = false;

export const load: PageServerLoad = async ({ params, request, cookies, getClientAddress }) => {
	// Usernames are stored lowercase, so /Maya and /maya are the same page.
	const profile = await db.query.profiles.findFirst({
		where: eq(profiles.username, params.username.toLowerCase())
	});
	if (!profile) error(404, 'This page does not exist');

	// The cookie skips reloads; the per-IP limit catches scripts that drop cookies.
	const seen = `viewed_${profile.id}`;
	const countView = !isBot(request) && !cookies.get(seen);
	if (countView) cookies.set(seen, '1', { path: '/', maxAge: 30 * 60, httpOnly: true });

	const [activeBlocks] = await Promise.all([
		db.query.blocks.findMany({
			where: and(eq(blocks.profileId, profile.id), eq(blocks.isActive, true)),
			orderBy: asc(blocks.position)
		}),
		countView &&
			(async () => {
				if (!(await allow(visitorKey(`view:${profile.id}`, getClientAddress()), 20, 60 * 60)))
					return;
				await recordEvent({
					profileId: profile.id,
					type: 'view',
					referrer: request.headers.get('referer')?.slice(0, 500) || null
				});
			})()
	]);

	return { profile, blocks: activeBlocks };
};
