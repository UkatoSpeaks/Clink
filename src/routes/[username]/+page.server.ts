import { db } from '#lib/server/db/index.ts';
import { blocks, profiles } from '#lib/server/db/schema.ts';
import { error } from '@sveltejs/kit';
import { and, asc, eq } from 'drizzle-orm';
import type { PageServerLoad } from './$types';

// Visitors are often on cheap phones: the page is plain HTML and CSS and ships no JavaScript.
export const csr = false;

export const load: PageServerLoad = async ({ params }) => {
	// Usernames are stored lowercase, so /Maya and /maya are the same page.
	const profile = await db.query.profiles.findFirst({
		where: eq(profiles.username, params.username.toLowerCase())
	});
	if (!profile) error(404, 'This page does not exist');

	return {
		profile,
		blocks: await db.query.blocks.findMany({
			where: and(eq(blocks.profileId, profile.id), eq(blocks.isActive, true)),
			orderBy: asc(blocks.position)
		})
	};
};
