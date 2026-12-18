import { defineEnvVars } from '@sveltejs/kit/env';
import { z } from 'zod';

export const variables = defineEnvVars({
	DATABASE_URL: {
		schema: z.url(),
		description: 'Supabase transaction pooler URL (port 6543)'
	},
	PUBLIC_SUPABASE_URL: { public: true, schema: z.url() },
	PUBLIC_SUPABASE_ANON_KEY: { public: true, schema: z.string().min(1) }
});
