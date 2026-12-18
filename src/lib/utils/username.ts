import { RESERVED_USERNAMES } from '#lib/constants/reserved-usernames.ts';
import { z } from 'zod';

export const usernameSchema = z
	.string()
	.trim()
	.toLowerCase()
	.regex(/^[a-z0-9_]{3,30}$/, 'Use 3 to 30 letters, numbers or underscores.')
	.refine((name) => !RESERVED_USERNAMES.has(name), 'That name is reserved. Try another.');
