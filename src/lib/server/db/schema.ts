import { sql } from 'drizzle-orm';
import {
	boolean,
	check,
	index,
	integer,
	jsonb,
	pgEnum,
	pgTable,
	text,
	timestamp,
	uuid
} from 'drizzle-orm/pg-core';
import { authUsers } from 'drizzle-orm/supabase';

// RLS is enabled with no policies on every table: the public anon key gets no access through
// Supabase's Data API, while Drizzle connects as the table owner and is unaffected.

export const blockType = pgEnum('block_type', ['link', 'product', 'upi_pay', 'whatsapp', 'text']);
export const eventType = pgEnum('event_type', ['view', 'click']);
export const orderStatus = pgEnum('order_status', ['pending', 'paid', 'cancelled']);

export const profiles = pgTable(
	'profiles',
	{
		id: uuid('id').primaryKey().defaultRandom(),
		userId: uuid('user_id')
			.notNull()
			.unique()
			.references(() => authUsers.id, { onDelete: 'cascade' }),
		// The unique constraint is also the index used for username lookups.
		username: text('username').notNull().unique(),
		displayName: text('display_name'),
		bio: text('bio'),
		avatarUrl: text('avatar_url'),
		theme: text('theme').notNull().default('default'),
		upiId: text('upi_id'),
		whatsappNumber: text('whatsapp_number'),
		/** ISO 4217 code for every price on the page. */
		currency: text('currency').notNull().default('INR'),
		socials: jsonb('socials')
			.$type<{ platform: 'instagram' | 'tiktok' | 'youtube'; url: string }[]>()
			.notNull()
			.default([]),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
		updatedAt: timestamp('updated_at', { withTimezone: true })
			.notNull()
			.defaultNow()
			.$onUpdate(() => new Date())
	},
	(t) => [check('profiles_username_lowercase', sql`${t.username} = lower(${t.username})`)]
).enableRLS();

export const blocks = pgTable(
	'blocks',
	{
		id: uuid('id').primaryKey().defaultRandom(),
		profileId: uuid('profile_id')
			.notNull()
			.references(() => profiles.id, { onDelete: 'cascade' }),
		type: blockType('type').notNull(),
		title: text('title'),
		url: text('url'),
		description: text('description'),
		/** In the minor unit of `profiles.currency`, such as paise or cents. */
		price: integer('price'),
		imageUrl: text('image_url'),
		position: integer('position').notNull(),
		isActive: boolean('is_active').notNull().default(true),
		isBestseller: boolean('is_bestseller').notNull().default(false),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
	},
	(t) => [index('blocks_profile_id_position_idx').on(t.profileId, t.position)]
).enableRLS();

export const events = pgTable(
	'events',
	{
		id: uuid('id').primaryKey().defaultRandom(),
		profileId: uuid('profile_id')
			.notNull()
			.references(() => profiles.id, { onDelete: 'cascade' }),
		// Deleting a block keeps its past events, so analytics totals don't change.
		blockId: uuid('block_id').references(() => blocks.id, { onDelete: 'set null' }),
		type: eventType('type').notNull(),
		referrer: text('referrer'),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
	},
	(t) => [index('events_profile_id_created_at_idx').on(t.profileId, t.createdAt)]
).enableRLS();

// Buyers pay the creator's UPI ID directly, so Clink can't see the payment: an order stays
// pending until the creator checks their bank app and marks it paid.
export const orders = pgTable(
	'orders',
	{
		id: uuid('id').primaryKey().defaultRandom(),
		profileId: uuid('profile_id')
			.notNull()
			.references(() => profiles.id, { onDelete: 'cascade' }),
		// Deleting a product keeps its orders; the title and amount below are copied at checkout.
		blockId: uuid('block_id').references(() => blocks.id, { onDelete: 'set null' }),
		productTitle: text('product_title').notNull(),
		/** In the minor unit of `currency`, such as paise. */
		amount: integer('amount').notNull(),
		currency: text('currency').notNull(),
		buyerName: text('buyer_name').notNull(),
		/** Normalised as +91XXXXXXXXXX. */
		buyerPhone: text('buyer_phone').notNull(),
		note: text('note'),
		status: orderStatus('status').notNull().default('pending'),
		paidAt: timestamp('paid_at', { withTimezone: true }),
		createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow()
	},
	(t) => [index('orders_profile_id_created_at_idx').on(t.profileId, t.createdAt)]
).enableRLS();

/** Fixed-window counters for public endpoints. Keys hold a hash of the visitor's IP, never the IP. */
export const rateLimits = pgTable('rate_limits', {
	key: text('key').primaryKey(),
	hits: integer('hits').notNull(),
	resetAt: timestamp('reset_at', { withTimezone: true }).notNull()
}).enableRLS();
