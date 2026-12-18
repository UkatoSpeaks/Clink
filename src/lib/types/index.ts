import type { blocks, events, orders, profiles } from '#lib/server/db/schema.ts';

export type Profile = typeof profiles.$inferSelect;
export type Block = typeof blocks.$inferSelect;
export type Event = typeof events.$inferSelect;
export type Order = typeof orders.$inferSelect;
