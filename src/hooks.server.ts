import { createSupabaseServerClient } from '#lib/server/supabase.ts';
import type { Handle } from '@sveltejs/kit/hooks';

// The session is only read (and refreshed) when a route calls `locals.supabase.auth`,
// so public profile pages never wait on auth.
export const handle: Handle = ({ event, resolve }) => {
	event.locals.supabase = createSupabaseServerClient(event);
	return resolve(event);
};
