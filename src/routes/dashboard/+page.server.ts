import { findProfileByUserId, requireUserId } from '#lib/server/auth.ts';
import { db } from '#lib/server/db/index.ts';
import { blocks } from '#lib/server/db/schema.ts';
import { textField } from '#lib/server/form.ts';
import type { Block } from '#lib/types/index.ts';
import { blockFieldsSchema } from '#lib/utils/block-fields.ts';
import { error, fail } from '@sveltejs/kit';
import { and, asc, eq, sql } from 'drizzle-orm';
import { z } from 'zod';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent }) => {
	const { profile } = await parent();
	return {
		blocks: await db.query.blocks.findMany({
			where: eq(blocks.profileId, profile.id),
			orderBy: asc(blocks.position)
		})
	};
};

const presets: Record<string, { type: Block['type']; title: string }> = {
	product: { type: 'product', title: 'New product' },
	// The schema has no booking type, so a booking is a product for now.
	booking: { type: 'product', title: 'New booking' },
	whatsapp: { type: 'whatsapp', title: 'Message me' },
	link: { type: 'link', title: 'New link' }
};

// The layout's auth check doesn't run for form actions, so each one checks again.
async function signedInProfile(locals: App.Locals) {
	const profile = await findProfileByUserId(await requireUserId(locals));
	if (!profile) error(403, 'Claim your link first');
	return profile;
}

/** The block id from the form, or null when it isn't a uuid (which Postgres would reject). */
function blockId(form: FormData) {
	return z.uuid().safeParse(textField(form, 'id')).data ?? null;
}

/** Only matches the block when it belongs to this profile. */
const ownBlock = (id: string, profileId: string) =>
	and(eq(blocks.id, id), eq(blocks.profileId, profileId));

export const actions: Actions = {
	create: async ({ request, locals }) => {
		const profile = await signedInProfile(locals);
		const preset = presets[textField(await request.formData(), 'preset')];
		if (!preset) return fail(400, { error: 'Pick a block to add.' });

		const [{ position }] = await db
			.select({ position: sql`coalesce(max(${blocks.position}), -1) + 1`.mapWith(Number) })
			.from(blocks)
			.where(eq(blocks.profileId, profile.id));
		const [created] = await db
			.insert(blocks)
			.values({
				...preset,
				profileId: profile.id,
				position,
				description:
					preset.type === 'whatsapp' ? `Hi ${profile.displayName ?? profile.username},` : null
			})
			.returning({ id: blocks.id });
		return { createdId: created.id };
	},

	update: async ({ request, locals }) => {
		const profile = await signedInProfile(locals);
		const form = await request.formData();
		const id = blockId(form);
		const block = id && (await db.query.blocks.findFirst({ where: ownBlock(id, profile.id) }));
		if (!block) return fail(404, { id, error: 'That block no longer exists.' });

		const fields = blockFieldsSchema.safeParse({
			title: textField(form, 'title'),
			description: textField(form, 'description'),
			url: textField(form, 'url'),
			imageUrl: textField(form, 'imageUrl'),
			price: textField(form, 'price')
		});
		if (!fields.success) return fail(400, { id, error: fields.error.issues[0].message });
		if (block.type === 'link' && !fields.data.url) {
			return fail(400, { id, error: 'Add the link people should go to.' });
		}

		await db
			.update(blocks)
			.set({
				...fields.data,
				isBestseller: block.type === 'product' && form.get('isBestseller') === 'on'
			})
			.where(ownBlock(block.id, profile.id));
	},

	toggle: async ({ request, locals }) => {
		const profile = await signedInProfile(locals);
		const id = blockId(await request.formData());
		if (!id) return fail(404, { id, error: 'That block no longer exists.' });
		await db
			.update(blocks)
			.set({ isActive: sql`not ${blocks.isActive}` })
			.where(ownBlock(id, profile.id));
	},

	delete: async ({ request, locals }) => {
		const profile = await signedInProfile(locals);
		const id = blockId(await request.formData());
		if (!id) return fail(404, { id, error: 'That block no longer exists.' });
		await db.delete(blocks).where(ownBlock(id, profile.id));
	},

	/** Saves the order of the submitted block ids. Ids that aren't this profile's are skipped. */
	reorder: async ({ request, locals }) => {
		const profile = await signedInProfile(locals);
		const ids = z
			.array(z.uuid())
			.max(500)
			.safeParse((await request.formData()).getAll('id'));
		if (!ids.success) return fail(400, { error: 'Could not save the new order.' });

		await db.transaction(async (tx) => {
			for (const [position, id] of ids.data.entries()) {
				await tx.update(blocks).set({ position }).where(ownBlock(id, profile.id));
			}
		});
	}
};
