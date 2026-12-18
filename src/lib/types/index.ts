import type { blocks, events, profiles } from '#lib/server/db/schema.ts';

export type Profile = typeof profiles.$inferSelect;
export type Block = typeof blocks.$inferSelect;
export type Event = typeof events.$inferSelect;
