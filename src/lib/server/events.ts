import { db } from './db/index.ts';
import { events } from './db/schema.ts';

// Link-preview fetchers (WhatsApp, Telegram…), crawlers and scripts. In-app browsers don't match.
const BOT =
	/bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|discord|curl|wget|python|headless/i;

export function isBot(request: Request): boolean {
	return BOT.test(request.headers.get('user-agent') ?? '');
}

/** Records a view or click. A failure is logged, never shown to the visitor. */
export async function recordEvent(event: typeof events.$inferInsert): Promise<void> {
	try {
		await db.insert(events).values(event);
	} catch (error) {
		console.error('Could not record event', error);
	}
}
