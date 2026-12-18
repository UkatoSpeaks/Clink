import { defineEnvVars } from '@sveltejs/kit/env';
import { z } from 'zod';

export const variables = defineEnvVars({
	DATABASE_URL: {
		schema: z.url(),
		description: 'Supabase transaction pooler URL (port 6543)'
	},
	PUBLIC_SUPABASE_URL: { public: true, schema: z.url() },
	PUBLIC_SUPABASE_ANON_KEY: { public: true, schema: z.string().min(1) },
	RESEND_API_KEY: {
		schema: z.string().min(1).optional(),
		description: 'Resend API key for new-order emails. Leave unset to send no emails.'
	},
	ORDER_EMAIL_FROM: {
		schema: z.string().min(1).optional(),
		description:
			'Sender for new-order emails, on a domain verified in Resend, e.g. "Clink <orders@clink.to>"'
	}
});
