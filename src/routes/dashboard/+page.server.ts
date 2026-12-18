import { db } from '#lib/server/db/index.ts';
import { blocks } from '#lib/server/db/schema.ts';
import { asc, eq } from 'drizzle-orm';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent }) => {
	const { profile } = await parent();
	return {
		blocks: await db.query.blocks.findMany({
			where: eq(blocks.profileId, profile.id),
			orderBy: asc(blocks.position)
		})
	};
};
