import { db } from '#lib/server/db/index.ts';
import { blocks, profiles } from '#lib/server/db/schema.ts';
import { isBot, recordEvent } from '#lib/server/events.ts';
import { error } from '@sveltejs/kit';
import { and, asc, eq } from 'drizzle-orm';
import type { PageServerLoad } from './$types';

// Visitors are often on cheap phones: the page is plain HTML and CSS and ships no JavaScript.
export const csr = false;

export const load: PageServerLoad = async ({ params, request, cookies }) => {
	// Usernames are stored lowercase, so /Maya and /maya are the same page.
	const profile = await db.query.profiles.findFirst({
		where: eq(profiles.username, params.username.toLowerCase())
	});
	if (!profile) error(404, 'This page does not exist');

	// shortcut: a cookie skips reloads within 30 minutes, but a script that drops cookies can still
	// inflate views; add per-IP rate limiting if that happens.
	const seen = `viewed_${profile.id}`;
	const countView = !isBot(request) && !cookies.get(seen);
	if (countView) cookies.set(seen, '1', { path: '/', maxAge: 30 * 60, httpOnly: true });

	const [activeBlocks] = await Promise.all([
		db.query.blocks.findMany({
			where: and(eq(blocks.profileId, profile.id), eq(blocks.isActive, true)),
			orderBy: asc(blocks.position)
		}),
		countView &&
			recordEvent({
				profileId: profile.id,
				type: 'view',
				referrer: request.headers.get('referer')?.slice(0, 500) || null
			})
	]);

	return { profile, blocks: activeBlocks };
};
