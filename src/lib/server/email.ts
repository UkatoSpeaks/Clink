import { ORDER_EMAIL_FROM, RESEND_API_KEY } from '$app/env/private';

/**
 * Sends a plain-text email through Resend. Without RESEND_API_KEY it does nothing, so local
 * development and fresh deploys work without an email account. A failure is logged, never thrown.
 */
export async function sendEmail(email: { to: string; subject: string; text: string }) {
	if (!RESEND_API_KEY) return;
	try {
		const response = await fetch('https://api.resend.com/emails', {
			method: 'POST',
			headers: { authorization: `Bearer ${RESEND_API_KEY}`, 'content-type': 'application/json' },
			// Resend's test sender, which can only email the Resend account's own address.
			body: JSON.stringify({ from: ORDER_EMAIL_FROM ?? 'Clink <onboarding@resend.dev>', ...email }),
			signal: AbortSignal.timeout(5000)
		});
		if (!response.ok) console.error('Email failed', response.status, await response.text());
	} catch (error) {
		console.error('Email failed', error);
	}
}
