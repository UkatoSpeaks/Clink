import { createHash } from 'node:crypto';
import { lt, sql } from 'drizzle-orm';
import { db } from './db/index.ts';
import { rateLimits } from './db/schema.ts';

/** A rate-limit key for this visitor. The IP is hashed so the table never stores it. */
export function visitorKey(scope: string, ip: string): string {
	return `${scope}:${createHash('sha256').update(ip).digest('base64url').slice(0, 22)}`;
}

/**
 * Counts one hit for `key` and says whether it's within `limit` per `windowSeconds`.
 * Kept in the database so the limit holds across serverless instances. Fails open: a database
 * hiccup shouldn't block a real buyer.
 */
export async function allow(key: string, limit: number, windowSeconds: number): Promise<boolean> {
	try {
		const resetAt = sql`now() + make_interval(secs => ${windowSeconds})`;
		const [{ hits }] = await db
			.insert(rateLimits)
			.values({ key, hits: 1, resetAt })
			.onConflictDoUpdate({
				target: rateLimits.key,
				set: {
					hits: sql`case when ${rateLimits.resetAt} < now() then 1 else ${rateLimits.hits} + 1 end`,
					resetAt: sql`case when ${rateLimits.resetAt} < now() then excluded.reset_at else ${rateLimits.resetAt} end`
				}
			})
			.returning({ hits: rateLimits.hits });

		// Expired rows are only reset on their next hit, so sweep them now and then.
		if (Math.random() < 0.01) await db.delete(rateLimits).where(lt(rateLimits.resetAt, sql`now()`));
		return hits <= limit;
	} catch (error) {
		console.error('Rate limit check failed', error);
		return true;
	}
}
