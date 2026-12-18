import { redirect } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { db } from './db/index.ts';
import { profiles } from './db/schema.ts';

/** The signed-in user's id, verified from their session, or null. */
export async function getUserId(locals: App.Locals): Promise<string | null> {
	const { data } = await locals.supabase.auth.getClaims();
	return data?.claims.sub ?? null;
}

/** Sends visitors who are not signed in to the login page. */
export async function requireUserId(locals: App.Locals): Promise<string> {
	const userId = await getUserId(locals);
	if (!userId) redirect(303, '/login');
	return userId;
}

export async function findProfileByUserId(userId: string) {
	return db.query.profiles.findFirst({ where: eq(profiles.userId, userId) });
}
