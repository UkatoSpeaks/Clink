// Runs the real dashboard actions against an in-memory Postgres, to prove one creator can't
// change another creator's blocks or orders. Needs --experimental-test-module-mocks.
import { PGlite } from '@electric-sql/pglite';
import { eq } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';
import assert from 'node:assert/strict';
import { mock } from 'node:test';
import { fileURLToPath } from 'node:url';
import * as schema from './db/schema.ts';

const client = new PGlite();
// Stands in for Supabase's auth schema, which the migrations reference.
await client.exec('create schema auth; create table auth.users (id uuid primary key, email text);');
const db = drizzle(client, { schema });
await migrate(db, {
	migrationsFolder: fileURLToPath(new URL('../../../drizzle', import.meta.url))
});
mock.module('#lib/server/db/index.ts', { exports: { db } });

const dashboard = await import('../../routes/dashboard/+page.server.ts');
const ordersPage = await import('../../routes/dashboard/orders/+page.server.ts');
const { allow } = await import('./rate-limit.ts');

async function creator(username: string) {
	const userId = crypto.randomUUID();
	await client.query('insert into auth.users (id) values ($1)', [userId]);
	const [profile] = await db.insert(schema.profiles).values({ userId, username }).returning();
	const [block] = await db
		.insert(schema.blocks)
		.values({ profileId: profile.id, type: 'product', title: `${username}'s tote`, position: 0 })
		.returning();
	const [order] = await db
		.insert(schema.orders)
		.values({
			profileId: profile.id,
			blockId: block.id,
			productTitle: block.title!,
			amount: 49900,
			currency: 'INR',
			buyerName: 'Ravi',
			buyerPhone: '+919876543210'
		})
		.returning();
	return { userId, profile, block, order };
}

/** Calls a form action as the given user. */
function act(
	action: (event: never) => unknown,
	userId: string,
	fields: Record<string, string | string[]>
) {
	const body = new FormData();
	for (const [name, value] of Object.entries(fields)) {
		for (const item of [value].flat()) body.append(name, item);
	}
	const locals = {
		supabase: { auth: { getClaims: () => Promise.resolve({ data: { claims: { sub: userId } } }) } }
	};
	return action({
		request: new Request('http://localhost/dashboard', { method: 'POST', body }),
		locals
	} as never);
}

const findBlock = async (id: string) =>
	(await db.select().from(schema.blocks).where(eq(schema.blocks.id, id)))[0];
const findOrder = async (id: string) =>
	(await db.select().from(schema.orders).where(eq(schema.orders.id, id)))[0];

const asha = await creator('asha');
const ravi = await creator('ravi');
const editFields = { title: 'Hacked', description: '', url: '', imageUrl: '', price: '1' };

// Asha can edit her own block: proves the calls below reach the database.
await act(dashboard.actions.update, asha.userId, { id: asha.block.id, ...editFields });
assert.equal((await findBlock(asha.block.id)).title, 'Hacked');

// …but nothing she sends changes Ravi's block.
const result = await act(dashboard.actions.update, asha.userId, {
	id: ravi.block.id,
	...editFields
});
assert.equal((result as { status: number }).status, 404);
await act(dashboard.actions.toggle, asha.userId, { id: ravi.block.id });
await act(dashboard.actions.reorder, asha.userId, { id: [asha.block.id, ravi.block.id] });
await act(dashboard.actions.delete, asha.userId, { id: ravi.block.id });
assert.deepEqual(await findBlock(ravi.block.id), ravi.block);

// Orders: she can mark her own paid, not his.
await act(ordersPage.actions.status, asha.userId, { id: asha.order.id, status: 'paid' });
assert.equal((await findOrder(asha.order.id)).status, 'paid');
await act(ordersPage.actions.status, asha.userId, { id: ravi.order.id, status: 'paid' });
assert.deepEqual(await findOrder(ravi.order.id), ravi.order);

// Rate limit: 3 hits allowed per window, the 4th refused, other keys unaffected.
const hits = [];
for (let i = 0; i < 4; i++) hits.push(await allow('test:a', 3, 60));
assert.deepEqual(hits, [true, true, true, false]);
assert.equal(await allow('test:b', 3, 60), true);
